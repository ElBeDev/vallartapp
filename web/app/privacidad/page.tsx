import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { APP_NAME, CONTACT_EMAIL, PANEL_URL, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Aviso de privacidad',
  description: `Qué datos trata ${SITE_NAME}, qué pasa con los enlaces de reserva y afiliados, y cómo ejercer tus derechos.`,
  alternates: { canonical: '/privacidad' },
};

// Lo pide el contrato de CJ (Booking, Suntransfers) antes del primer enlace de afiliado: decir qué
// cookies ponen las redes al salir del sitio. Texto basado en el que se revisó para Tequis Mágico
// (tequisMagico/docs/negocio/afiliados/cj.md). Al sumar una red de afiliados, nombrarla aquí.
// Pendiente: revisión legal, igual que en Tequis.
const UPDATED = '6 de diciembre de 2026';

export default function PrivacyPage() {
  return (
    <>
      <PageHero photoKey="rio-cuale" kicker="Legal" title="Aviso de privacidad" lead={`Última actualización: ${UPDATED}.`} crumbs={[{ label: 'Aviso de privacidad', href: '/privacidad' }]} />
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
