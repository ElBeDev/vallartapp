import Foundation
import Supabase

// MARK: - SupabaseService
// Single shared Supabase client for the entire app.
// Since Dec 7, 2026 the backend runs on our own VPS (docs/infra/backend-vps.md): the same open-source
// pieces Supabase uses (Postgres, GoTrue, PostgREST, Storage) behind api.puertovallartamagico.com.
// The key is the public "anon" JWT (safe to ship in the app; RLS protects the data).

enum SupabaseConfig {
    static let projectURL     = "https://api.puertovallartamagico.com"
    static let publishableKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk2NzAxMTc3LCJleHAiOjIxMTIwNjExNzd9.niMPF2E5jj5oOCLvGBbLbGVpV2I7pVSdqhNubfCeuOU"
}

// Global singleton — use `supabase` anywhere in the app
let supabase = SupabaseClient(
    supabaseURL: URL(string: SupabaseConfig.projectURL)!,
    supabaseKey: SupabaseConfig.publishableKey,
    options: SupabaseClientOptions(
        auth: SupabaseClientOptions.AuthOptions(
            emitLocalSessionAsInitialSession: true
        )
    )
)
