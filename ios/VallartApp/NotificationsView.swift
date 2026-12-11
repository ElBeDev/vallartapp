import SwiftUI

// MARK: - NotificationsView
// Tab 3 replacement for Events, or reached from the Profile bell icon.
// Shows: permission banner (if not granted) + inbox of AppNotifications.
struct NotificationsView: View {
    @EnvironmentObject private var push: PushNotificationService
    @EnvironmentObject private var auth: AuthService
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            ZStack {
                AppTheme.Colors.arena.ignoresSafeArea()

                if !auth.isLoggedIn {
                    guestPrompt
                } else {
                    notificationList
                }
            }
            .navigationTitle(tr("Avisos", "Notifications"))
            .navTitleMode(.large)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button(tr("Cerrar", "Close")) { dismiss() }
                        .foregroundStyle(AppTheme.Colors.noche)
                }
                if !push.notifications.isEmpty && push.unreadCount > 0 {
                    ToolbarItem(placement: .topBarTrailing) {
                        Button(tr("Marcar como leídos", "Mark all read")) {
                            Task { await push.markAllRead() }
                        }
                        .font(AppTheme.Font.caption())
                        .foregroundStyle(AppTheme.Colors.selva)
                    }
                }
            }
            .task {
                if auth.isLoggedIn { await push.loadNotifications() }
            }
        }
    }

    // MARK: - Permission Banner
    @ViewBuilder
    private var permissionBanner: some View {
        if push.permissionStatus == .denied || push.permissionStatus == .notDetermined {
            HStack(spacing: AppTheme.Spacing.sm) {
                Image(systemName: "bell.slash.fill")
                    .font(.system(size: 18))
                    .foregroundStyle(AppTheme.Colors.mango2)
                VStack(alignment: .leading, spacing: 2) {
                    Text(tr("Activa los avisos", "Turn on notifications"))
                        .font(AppTheme.Font.label())
                        .foregroundStyle(AppTheme.Colors.noche)
                    Text(tr("Te avisamos de eventos nuevos y lo que pasa esta semana", "Get alerts about new events and what’s on this week"))
                        .font(AppTheme.Font.caption(12))
                        .foregroundStyle(AppTheme.Colors.tinta)
                }
                Spacer()
                if push.permissionStatus == .notDetermined {
                    Button(tr("Permitir", "Allow")) {
                        Task { await push.requestPermissionAndRegister() }
                    }
                    .font(AppTheme.Font.label(13))
                    .foregroundStyle(.white)
                    .padding(.horizontal, AppTheme.Spacing.sm)
                    .padding(.vertical, 6)
                    .background(AppTheme.Colors.selva)
                    .clipShape(Capsule())
                } else {
                    Button(tr("Ajustes", "Settings")) {
                        if let url = URL(string: UIApplication.openSettingsURLString) {
                            UIApplication.shared.open(url)
                        }
                    }
                    .font(AppTheme.Font.label(13))
                    .foregroundStyle(AppTheme.Colors.selva)
                }
            }
            .padding(AppTheme.Spacing.md)
            .background(.white)
            .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.lg))
            .shadow(color: .black.opacity(0.06), radius: 8, y: 2)
            .padding(.horizontal, AppTheme.Spacing.md)
        }
    }

    // MARK: - Notification List
    private var notificationList: some View {
        List {
            if push.permissionStatus == .denied || push.permissionStatus == .notDetermined {
                Section {
                    permissionBanner
                        .listRowInsets(EdgeInsets(top: AppTheme.Spacing.md, leading: 0, bottom: 0, trailing: 0))
                        .listRowBackground(Color.clear)
                        .listRowSeparator(.hidden)
                }
            }

            if push.notifications.isEmpty {
                Section {
                    emptyState
                        .listRowBackground(Color.clear)
                        .listRowSeparator(.hidden)
                }
            } else {
                ForEach(push.notifications) { notif in
                    NotificationRow(notification: notif)
                        .listRowInsets(EdgeInsets())
                        .listRowBackground(notif.isRead ? Color.clear : AppTheme.Colors.selva.opacity(0.04))
                        .listRowSeparator(.hidden)
                        .contentShape(Rectangle())
                        .onTapGesture {
                            if !notif.isRead {
                                Task { await push.markRead(notif.id) }
                            }
                            // Navigate to linked content
                            if let idStr = notif.listingId, let id = UUID(uuidString: idStr) {
                                push.pendingDeepLink = .listing(id)
                            } else if let idStr = notif.eventId, let id = UUID(uuidString: idStr) {
                                push.pendingDeepLink = .event(id)
                            }
                        }
                        .swipeActions(edge: .leading, allowsFullSwipe: true) {
                            if !notif.isRead {
                                Button {
                                    Task { await push.markRead(notif.id) }
                                } label: {
                                    Label(tr("Leído", "Read"), systemImage: "checkmark")
                                }
                                .tint(AppTheme.Colors.selva)
                            }
                        }
                        .swipeActions(edge: .trailing, allowsFullSwipe: true) {
                            Button(role: .destructive) {
                                push.deleteNotification(notif.id)
                            } label: {
                                Label(tr("Borrar", "Delete"), systemImage: "trash")
                            }
                        }
                }
            }
        }
        .listStyle(.plain)
        .background(AppTheme.Colors.arena)
        .scrollContentBackground(.hidden)
        .refreshable {
            if auth.isLoggedIn { await push.loadNotifications() }
        }
    }

    // MARK: - Empty state
    private var emptyState: some View {
        VStack(spacing: AppTheme.Spacing.md) {
            Spacer(minLength: 60)
            ZStack {
                Circle()
                    .fill(AppTheme.Colors.selva.opacity(0.1))
                    .frame(width: 80, height: 80)
                Image(systemName: "bell.fill")
                    .font(.system(size: 32))
                    .foregroundStyle(AppTheme.Colors.selva.opacity(0.5))
            }
            Text(tr("Todavía no hay avisos", "No notifications yet"))
                .font(AppTheme.Font.headline())
                .foregroundStyle(AppTheme.Colors.noche)
            Text(tr("Te avisaremos de eventos nuevos\ny lo que pasa en la bahía.", "We’ll let you know about new events\nand what’s happening around the bay."))
                .font(AppTheme.Font.body())
                .foregroundStyle(AppTheme.Colors.tinta)
                .multilineTextAlignment(.center)
        }
        .padding(AppTheme.Spacing.xl)
    }

    // MARK: - Guest prompt
    private var guestPrompt: some View {
        VStack(spacing: AppTheme.Spacing.md) {
            Spacer()
            ZStack {
                Circle()
                    .fill(AppTheme.Colors.selva.opacity(0.1))
                    .frame(width: 80, height: 80)
                Image(systemName: "bell.badge.fill")
                    .font(.system(size: 32))
                    .foregroundStyle(AppTheme.Colors.selva)
            }
            Text(tr("Inicia sesión para recibir avisos", "Sign in for notifications"))
                .font(AppTheme.Font.headline())
                .foregroundStyle(AppTheme.Colors.noche)
            Text(tr("Avisos de eventos nuevos\ny de tus lugares favoritos.", "Alerts about new events\nand your favorite places."))
                .font(AppTheme.Font.body())
                .foregroundStyle(AppTheme.Colors.tinta)
                .multilineTextAlignment(.center)
            Spacer()
        }
        .padding(AppTheme.Spacing.xl)
    }
}

// MARK: - NotificationRow
struct NotificationRow: View {
    let notification: AppNotification

    private var timeAgo: String {
        guard let date = ISO8601DateFormatter().date(from: notification.createdAt) else { return "" }
        let diff = Date().timeIntervalSince(date)
        switch diff {
        case ..<60:          return "Just now"
        case ..<3600:        return "\(Int(diff/60))m ago"
        case ..<86400:       return "\(Int(diff/3600))h ago"
        default:             return "\(Int(diff/86400))d ago"
        }
    }

    private var iconColor: Color {
        switch notification.type {
        case "new_event":  return AppTheme.Colors.selva
        case "promo":      return AppTheme.Colors.mango
        case "review":     return AppTheme.Colors.mango
        default:           return AppTheme.Colors.bugambilia
        }
    }

    var body: some View {
        HStack(alignment: .top, spacing: AppTheme.Spacing.sm) {
            // Icon
            ZStack {
                Circle()
                    .fill(iconColor.opacity(0.12))
                    .frame(width: 44, height: 44)
                Image(systemName: notification.typeIcon)
                    .font(.system(size: 18, weight: .semibold))
                    .foregroundStyle(iconColor)
            }

            // Content
            VStack(alignment: .leading, spacing: 4) {
                HStack {
                    Text(notification.title)
                        .font(AppTheme.Font.label())
                        .foregroundStyle(AppTheme.Colors.noche)
                        .lineLimit(1)
                    Spacer()
                    if !notification.isRead {
                        Circle()
                            .fill(AppTheme.Colors.selva)
                            .frame(width: 8, height: 8)
                    }
                }
                Text(notification.body)
                    .font(AppTheme.Font.body())
                    .foregroundStyle(AppTheme.Colors.tinta)
                    .lineLimit(2)
                Text(timeAgo)
                    .font(AppTheme.Font.caption(11))
                    .foregroundStyle(AppTheme.Colors.tinta)
            }
        }
        .padding(.horizontal, AppTheme.Spacing.md)
        .padding(.vertical, AppTheme.Spacing.sm + 4)
        .background(notification.isRead ? Color.clear : AppTheme.Colors.selva.opacity(0.04))
    }
}
