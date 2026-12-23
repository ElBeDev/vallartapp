import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { alternates, langOf } from '@/lib/i18n';
import { APP_NAME, CONTACT_EMAIL, PANEL_URL, SITE_NAME } from '@/lib/site';

export async function generateMetadata({ params }: PageProps<'/[lang]/privacidad'>): Promise<Metadata> {
  const lang = langOf(await params);
  return {
    title: lang === 'en' ? 'Privacy notice' : 'Aviso de privacidad',
    description:
      lang === 'en'
        ? `What data ${SITE_NAME} handles, how booking and affiliate links work, and how to exercise your rights.`
        : `Qué datos trata ${SITE_NAME}, qué pasa con los enlaces de reserva y afiliados, y cómo ejercer tus derechos.`,
    alternates: alternates(lang, '/privacidad'),
  };
}

// Lo pide el contrato de CJ (Booking, Suntransfers) antes del primer enlace de afiliado: decir qué
// cookies ponen las redes al salir del sitio. Texto basado en el que se revisó para Tequis Mágico
// (tequisMagico/docs/negocio/afiliados/cj.md). Al sumar una red de afiliados, nombrarla aquí.
// Pendiente: revisión legal, igual que en Tequis.
const UPDATED = { es: '23 de diciembre de 2026', en: 'December 23, 2026' };

export default async function PrivacyPage({ params }: PageProps<'/[lang]/privacidad'>) {
  const lang = langOf(await params);
  const title = lang === 'en' ? 'Privacy notice' : 'Aviso de privacidad';
  return (
    <>
      <PageHero
        lang={lang}
        photoKey="rio-cuale"
        kicker="Legal"
        title={title}
        lead={lang === 'en' ? `Last updated: ${UPDATED.en}.` : `Última actualización: ${UPDATED.es}.`}
        crumbs={[{ label: title, href: '/privacidad' }]}
      />
      {lang === 'en' ? <PrivacyEn /> : <PrivacyEs />}
    </>
  );
}

/** Traducción del aviso en español. Si hay diferencia, vale el texto en español (es el que se revisó). */
function PrivacyEn() {
  const mail = (
    <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
      {CONTACT_EMAIL}
    </a>
  );
  return (
    <article className="wrap prose-vm max-w-3xl py-16">
      <p>
        <em>This is a translation of our Spanish privacy notice. If the two differ, the Spanish version prevails.</em>
      </p>
      <h2>Who we are</h2>
      <p>
        {SITE_NAME} is a travel guide to Puerto Vallarta and the Riviera Nayarit, made by the same team as the {APP_NAME} app. For any question about your data, write to {mail}.
      </p>

      <h2>What data we handle</h2>
      <p>You don’t need an account to read this guide, and you don’t give us any personal data. This site doesn’t use its own advertising or tracking cookies.</p>
      <p>To know which pages are read, we count visits with Umami, an open-source tool installed on our own server: it uses no cookies, doesn’t store your IP address and doesn’t share anything with third parties. It only keeps the page, the referring site, and the approximate country, browser and device type. If your browser sends “Do Not Track”, your visit isn’t counted.</p>
      <p>
        If you write to us by email, or message a business on WhatsApp from one of its listings, we handle only what you send and only to reply. A WhatsApp message goes straight to the business you chose, not to us.
      </p>
      <p>
        The {APP_NAME} app has its own notice, because it does have user accounts:{' '}
        <a href={`${PANEL_URL}/privacy`} className="underline">
          app privacy notice
        </a>
        .
      </p>

      <h2 id="afiliados">Booking and affiliate links</h2>
      <p>
        Some booking buttons are affiliate links: if you book, we may earn a commission at no extra cost to you. We work, or plan to work, with Booking.com and Suntransfers (through the CJ network, part of Publicis Groupe), the Expedia Group affiliate program (Expedia, Hotels.com and Vrbo), Civitatis, GetYourGuide, Viator and Discover Cars.
      </p>
      <p>
        When you tap one of those buttons you leave this site and pass through the affiliate network and then the booking platform. They, not we, store cookies in your browser (in CJ’s case, for up to 13 months) to know the booking came from here. They may record your IP address, browser, the time of the click and the page you came from, and keep that pseudonymized data for years, on servers outside Mexico. This is governed by their own privacy policies; you can see or delete what CJ stores about your browser at{' '}
        <a href="https://www.cj.com/dsr" className="underline" rel="noopener">
          cj.com/dsr
        </a>
        .
      </p>
      <p>
        VC Escudo Vallarta is our own transportation service. Its buttons open a Messenger chat: what you write there is received by VC Escudo Vallarta and handled by Meta under its own privacy policy.
      </p>
      <p>On our side, at most we record which button was clicked and from which page, with no cookies, no IP address and no personal data.</p>

      <h2>Maps and photos</h2>
      <p>
        The map uses OpenFreeMap tiles (OpenStreetMap data): when you view it, your browser requests them from their servers. Place photos load from the app’s storage; editorial photos come from Wikimedia Commons and are served from this site.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask us for access, correction, deletion or objection (ARCO rights) regarding any of your data we hold by writing to {mail}. We reply within 20 business days, as required by Mexico’s Federal Law on the Protection of Personal Data Held by Private Parties.
      </p>
    </article>
  );
}

function PrivacyEs() {
  return (
    <>
      <article className="wrap prose-vm max-w-3xl py-16">
        <h2>Quiénes somos</h2>
        <p>
          {SITE_NAME} es una guía de viaje en español de Puerto Vallarta y la Riviera Nayarit, del mismo equipo que la app {APP_NAME}. Para cualquier duda sobre tus datos escríbenos a{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>

        <h2>Qué datos tratamos</h2>
        <p>Para leer esta guía no necesitas cuenta ni nos das datos personales. Este sitio no usa cookies de publicidad ni de seguimiento propias.</p>
        <p>Para saber qué páginas se leen, contamos las visitas con Umami, una herramienta de código abierto instalada en nuestro propio servidor: no usa cookies, no guarda tu IP y no comparte nada con terceros. Solo registra la página, el sitio de donde llegaste y el país, el navegador y el tipo de dispositivo aproximados. Si tu navegador manda “No rastrear”, tu visita no se cuenta.</p>
        <p>
          Si nos escribes por correo o por WhatsApp desde una ficha, tratamos solo lo que tú nos mandes y solo para contestarte. El mensaje de WhatsApp lo recibe directamente el negocio que elegiste, no nosotros.
        </p>
        <p>
          La app {APP_NAME} tiene su propio aviso, porque ahí sí hay cuentas de usuario:{' '}
          <a href={`${PANEL_URL}/privacy`} className="underline">
            aviso de privacidad de la app
          </a>
          .
        </p>

        <h2 id="afiliados">Enlaces de reserva y afiliados</h2>
        <p>
          Algunos botones de reserva son enlaces de afiliado: si reservas, podemos recibir una comisión, sin costo extra para ti. Hoy trabajamos o planeamos trabajar con Booking.com y Suntransfers (por la red CJ, de Publicis Groupe), el programa de afiliados de Expedia Group (Expedia, Hoteles.com y Vrbo), Civitatis, GetYourGuide, Viator y Discover Cars.
        </p>
        <p>
          Al pulsar uno de esos botones sales de este sitio y pasas por la red de afiliados y luego por la plataforma de reservas. Ellas, no nosotros, guardan cookies en tu navegador (en el caso de CJ, hasta por 13 meses) para saber que la reserva llegó desde aquí. Pueden registrar tu IP, tu navegador, la hora del clic y la página de origen, y conservar esos datos seudonimizados durante años, con servidores fuera de México. Eso se rige por sus propias políticas de privacidad; puedes ver o borrar lo que CJ guarda de tu navegador en{' '}
          <a href="https://www.cj.com/dsr" className="underline" rel="noopener">
            cj.com/dsr
          </a>
          .
        </p>
        <p>
          VC Escudo Vallarta es nuestro propio servicio de transporte. Sus botones abren un chat de Messenger: lo que escribas ahí lo recibe VC Escudo Vallarta y lo trata Meta según su propia política de privacidad.
        </p>
        <p>Por nuestra parte, a lo mucho registramos en qué botón se hizo clic y desde qué página, sin cookies, sin IP y sin datos personales.</p>

        <h2>Mapas y fotos</h2>
        <p>
          El mapa usa teselas de OpenFreeMap (datos de OpenStreetMap): al verlo, tu navegador las pide a sus servidores. Las fotos de los lugares se cargan desde el almacenamiento de la app; las fotos editoriales vienen de Wikimedia Commons y se sirven desde este sitio.
        </p>

        <h2>Tus derechos</h2>
        <p>
          Puedes pedirnos acceso, rectificación, cancelación u oposición (derechos ARCO) sobre cualquier dato tuyo que tengamos escribiendo a{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
          . Te contestamos en un máximo de 20 días hábiles, como marca la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.
        </p>
      </article>
    </>
  );
}
