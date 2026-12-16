import type { SiteLocale } from '@/config/routes'

export type LegalPageKey = 'privacy' | 'terms' | 'eula' | 'dataDeletion'

export interface LegalSection {
  heading: string
  paragraphs: string[]
}

export interface LegalDocument {
  title: string
  lastUpdated: string
  sections: LegalSection[]
}

export interface LegalLocaleContent {
  eyebrow: string
  tabsAriaLabel: string
  contactPrompt: string
  docs: Record<LegalPageKey, LegalDocument>
}

export const LEGAL_CONTENT: Record<SiteLocale, LegalLocaleContent> = {
  en: {
    eyebrow: 'Legal & Privacy',
    tabsAriaLabel: 'Legal documents',
    contactPrompt: 'Questions about privacy, terms, or data deletion? Contact us at:',
    docs: {
      privacy: {
        title: 'Privacy Policy',
        lastUpdated: 'Last updated: December 8, 2026',
        sections: [
          {
            heading: '1. Who We Are',
            paragraphs: [
              'Party Words is a local multiplayer charades, drawing, and miming mobile game published for Android and iOS. For any privacy questions, you can reach the developer directly at drodriguez.apps@gmail.com.',
            ],
          },
          {
            heading: '2. Data Storage',
            paragraphs: [
              'Your game settings, team names, round scores, and ad-consent preferences are stored locally on your device. If you use optional cloud or sign-in features, data may be processed through Google Firebase (Authentication and Cloud Firestore).',
            ],
          },
          {
            heading: '3. Permissions the App Requests',
            paragraphs: [
              'Party Words requests approximate/fine location permission (Android ACCESS_COARSE_LOCATION / ACCESS_FINE_LOCATION and iOS NSLocationWhenInUseUsageDescription) solely to determine whether regional privacy regulations (such as GDPR, CCPA, or LGPD) apply so we can show the appropriate consent dialog.',
            ],
          },
          {
            heading: '4. Third-Party Services',
            paragraphs: [
              'The free version of Party Words displays ads via Google Mobile Ads (AdMob) and mediation partners (Meta Audience Network and Liftoff Monetize / Vungle). Optional in-app purchases (such as removing ads) are processed by Google Play Billing and Apple App Store.',
            ],
          },
          {
            heading: '5. This Website',
            paragraphs: [
              'This promotional website uses browser localStorage strictly to remember your chosen language (English or Spanish). We do not use advertising trackers or invasive analytics cookies on this site.',
            ],
          },
          {
            heading: '6. Children',
            paragraphs: [
              'Party Words is a family-friendly game, and we do not knowingly collect personal data from children under 13 (or the applicable age in your jurisdiction). If you believe personal information was provided, contact drodriguez.apps@gmail.com so we can delete it promptly.',
            ],
          },
          {
            heading: '7. Changes to This Policy',
            paragraphs: [
              'We may update this Privacy Policy as the app evolves. Material updates will be reflected by updating the "Last updated" date at the top of this page.',
            ],
          },
        ],
      },
      terms: {
        title: 'Terms & Conditions',
        lastUpdated: 'Last updated: December 8, 2026',
        sections: [
          {
            heading: '1. License & Acceptance',
            paragraphs: [
              'By downloading or playing Party Words, you agree to these Terms & Conditions and the applicable Apple App Store or Google Play Store terms.',
            ],
          },
          {
            heading: '2. Responsible Party Play',
            paragraphs: [
              'Party Words involves drawing and physical miming in real-world rooms. Play safely, watch out for furniture and fragile objects, and do not play while driving or operating machinery.',
            ],
          },
          {
            heading: '3. Purchases & Ads',
            paragraphs: [
              'Party Words is free to play with ads. Optional in-app purchases (such as ad removal) and rewarded-ad unlocks are handled directly by Apple or Google Play, including any refund requests under their store policies.',
            ],
          },
          {
            heading: '4. Limitation of Liability',
            paragraphs: [
              'Party Words is provided "as is" without warranties of any kind, to the maximum extent permitted by applicable law.',
            ],
          },
          {
            heading: '5. Governing Law',
            paragraphs: [
              'These terms are governed by the laws of Spain, without prejudice to mandatory consumer protection rights in your country of residence.',
            ],
          },
        ],
      },
      eula: {
        title: 'End User License Agreement (EULA)',
        lastUpdated: 'Last updated: December 8, 2026',
        sections: [
          {
            heading: '1. Grant of License',
            paragraphs: [
              'You are granted a personal, non-exclusive, non-transferable, revocable license to install and use Party Words on compatible iOS or Android devices for personal, non-commercial entertainment.',
            ],
          },
          {
            heading: '2. Restrictions',
            paragraphs: [
              'You may not reverse engineer, decompile, redistribute, or commercially resell Party Words or its word decks, illustrations, or audio assets.',
            ],
          },
          {
            heading: '3. Intellectual Property',
            paragraphs: [
              'All app code, mascots, word sets, and trademarks belong to the Party Words developer. Third-party trademarks referenced in themed categories remain the property of their respective owners.',
            ],
          },
          {
            heading: '4. Termination',
            paragraphs: [
              'This license remains effective until terminated by you (by uninstalling the app) or by the developer if these terms are breached.',
            ],
          },
        ],
      },
      dataDeletion: {
        title: 'Data Deletion Instructions',
        lastUpdated: 'Last updated: December 8, 2026',
        sections: [
          {
            heading: '1. Local Device Data',
            paragraphs: [
              'Most Party Words data (settings, custom teams, scores, and consent state) lives locally on your phone. Uninstalling Party Words or clearing app storage from your device settings immediately deletes all local data.',
            ],
          },
          {
            heading: '2. Cloud / Account Data Requests',
            paragraphs: [
              'If you used any optional cloud or Firebase-backed feature and want your associated data deleted, email drodriguez.apps@gmail.com with the subject "Party Words Data Deletion" and include your account identifier or approximate usage details.',
            ],
          },
          {
            heading: '3. Response Time',
            paragraphs: [
              'We process verified deletion requests promptly and confirm once your data has been removed from our systems.',
            ],
          },
        ],
      },
    },
  },
  es: {
    eyebrow: 'Información Legal y Privacidad',
    tabsAriaLabel: 'Documentos legales',
    contactPrompt: '¿Dudas sobre privacidad, términos o borrado de datos? Escríbenos a:',
    docs: {
      privacy: {
        title: 'Política de Privacidad',
        lastUpdated: 'Última actualización: 8 de diciembre de 2026',
        sections: [
          {
            heading: '1. Quiénes somos',
            paragraphs: [
              'Party Words es un juego móvil gratuito de mímica, dibujo y charadas para Android e iOS. Para cualquier consulta sobre privacidad, puedes escribir a drodriguez.apps@gmail.com.',
            ],
          },
          {
            heading: '2. Almacenamiento de datos',
            paragraphs: [
              'Los ajustes del juego, nombres de equipos, puntuaciones y preferencias de consentimiento se guardan localmente en tu dispositivo. Si utilizas funciones opcionales en la nube, los datos pueden procesarse mediante Google Firebase (Authentication y Cloud Firestore).',
            ],
          },
          {
            heading: '3. Permisos que solicita la app',
            paragraphs: [
              'Party Words solicita permiso de ubicación aproximada o precisa (ACCESS_COARSE_LOCATION / ACCESS_FINE_LOCATION en Android y NSLocationWhenInUseUsageDescription en iOS) únicamente para determinar si aplican normativas regionales de privacidad (RGPD, CCPA o LGPD) y mostrar el diálogo de consentimiento adecuado.',
            ],
          },
          {
            heading: '4. Servicios de terceros',
            paragraphs: [
              'La versión gratuita muestra anuncios mediante Google Mobile Ads (AdMob) y socios de mediación (Meta Audience Network y Liftoff Monetize / Vungle). Las compras opcionales dentro de la app (como eliminar anuncios) se gestionan mediante Google Play Billing y Apple App Store.',
            ],
          },
          {
            heading: '5. Este sitio web',
            paragraphs: [
              'Esta web promocional solo utiliza localStorage del navegador para recordar el idioma elegido (español o inglés). No usamos cookies publicitarias ni rastreadores invasivos.',
            ],
          },
          {
            heading: '6. Menores',
            paragraphs: [
              'Party Words es un juego apto para familias y no recopilamos de forma consciente datos personales de menores de 13 años (o la edad aplicable según la ley). Si crees que se ha enviado información personal, escríbenos a drodriguez.apps@gmail.com para eliminarla.',
            ],
          },
          {
            heading: '7. Cambios en esta política',
            paragraphs: [
              'Podemos actualizar esta Política de Privacidad conforme evolucione la app, reflejando cualquier cambio en la fecha de actualización.',
            ],
          },
        ],
      },
      terms: {
        title: 'Términos y Condiciones',
        lastUpdated: 'Última actualización: 8 de diciembre de 2026',
        sections: [
          {
            heading: '1. Licencia y aceptación',
            paragraphs: [
              'Al descargar o jugar a Party Words aceptas estos Términos y Condiciones, así como las condiciones aplicables de Apple App Store o Google Play Store.',
            ],
          },
          {
            heading: '2. Juego responsable',
            paragraphs: [
              'Party Words implica dibujar y hacer mímica en grupo. Juega con cuidado para evitar golpes con muebles u objetos y nunca juegues mientras conduces.',
            ],
          },
          {
            heading: '3. Compras y anuncios',
            paragraphs: [
              'Party Words es gratuito con anuncios. Las compras opcionales (como eliminar publicidad) y los desbloqueos por anuncios recompensados se gestionan directamente a través de Apple o Google Play.',
            ],
          },
          {
            heading: '4. Limitación de responsabilidad',
            paragraphs: [
              'La aplicación se ofrece "tal cual", sin garantías adicionales, en la máxima medida permitida por la legislación vigente.',
            ],
          },
          {
            heading: '5. Ley aplicable',
            paragraphs: [
              'Estos términos se rigen por la legislación de España, sin perjuicio de los derechos imperativos de las personas consumidoras en su país de residencia.',
            ],
          },
        ],
      },
      eula: {
        title: 'Acuerdo de Licencia de Usuario Final (EULA)',
        lastUpdated: 'Última actualización: 8 de diciembre de 2026',
        sections: [
          {
            heading: '1. Concesión de licencia',
            paragraphs: [
              'Se te concede una licencia personal, no exclusiva, intransferible y revocable para instalar y usar Party Words en dispositivos iOS o Android compatibles con fines de entretenimiento personal.',
            ],
          },
          {
            heading: '2. Restricciones',
            paragraphs: [
              'No está permitido descompilar, realizar ingeniería inversa, redistribuir ni revender comercialmente Party Words ni sus listas de palabras o ilustraciones.',
            ],
          },
          {
            heading: '3. Propiedad intelectual',
            paragraphs: [
              'El código, las mascotas, los sets de palabras y las marcas de la app pertenecen al desarrollador de Party Words.',
            ],
          },
          {
            heading: '4. Terminación',
            paragraphs: [
              'Esta licencia sigue vigente hasta que la desinstales o hasta su resolución en caso de incumplimiento.',
            ],
          },
        ],
      },
      dataDeletion: {
        title: 'Instrucciones de Eliminación de Datos',
        lastUpdated: 'Última actualización: 8 de diciembre de 2026',
        sections: [
          {
            heading: '1. Datos locales en el dispositivo',
            paragraphs: [
              'La mayor parte de los datos de Party Words (ajustes, equipos, puntuaciones y consentimiento) se almacenan localmente en tu móvil. Desinstalar la app o borrar su almacenamiento desde los ajustes del sistema elimina todos los datos locales al instante.',
            ],
          },
          {
            heading: '2. Solicitud de borrado de datos en la nube',
            paragraphs: [
              'Si utilizaste funciones opcionales vinculadas a Firebase y deseas eliminar tus datos asociados, envía un correo a drodriguez.apps@gmail.com con el asunto "Eliminación de datos Party Words" indicando tu identificador o detalles de uso.',
            ],
          },
          {
            heading: '3. Plazo de respuesta',
            paragraphs: [
              'Atenderemos las solicitudes verificadas con la mayor brevedad y te confirmaremos cuando tus datos hayan sido eliminados.',
            ],
          },
        ],
      },
    },
  },
}
