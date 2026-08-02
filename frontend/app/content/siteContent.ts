import type { SiteLocale } from '~/composables/useSiteLocale'

type LinkItem = {
  label: Record<SiteLocale, string>
  to: string
}

type HomeSection = {
  title: Record<SiteLocale, string>
  body: Record<SiteLocale, string>
  cta?: {
    label: Record<SiteLocale, string>
    to: string
  }
}

type NewsItem = {
  title: string
  to: string
  date: string
  tag: 'news' | 'highlights' | 'about'
}

export const siteContent = {
  brand: {
    name: 'Associazione Sibillini Europa E.T.S.',
    tagline: {
      it: 'SIBILLINI: A GEM OF AN INCLUSIVE EUROPE',
      en: 'SIBILLINI: A GEM OF AN INCLUSIVE EUROPE'
    }
  },
  menu: [
    { label: { it: 'Home', en: 'Home' }, to: '/' },
    { label: { it: 'The Association', en: 'The Association' }, to: '/about-us' },
    { label: { it: 'Summer School', en: 'Summer School' }, to: '/summer-school' },
    { label: { it: 'Itinerant School', en: 'Itinerant School' }, to: '/itinerant-school' },
    { label: { it: 'Gallery', en: 'Gallery' }, to: '/gallery' },
    { label: { it: 'News', en: 'News' }, to: '/news' },
    { label: { it: 'About Us', en: 'About Us' }, to: '/about-us' },
    { label: { it: 'Join Us', en: 'Join Us' }, to: '/join-us' },
    { label: { it: 'Contatti', en: 'Contacts' }, to: '/contatti' }
  ] as LinkItem[],
  hero: {
    kicker: {
      it: 'Associazione Sibillini Europa',
      en: 'Sibillini Europa Association'
    },
    title: {
      it: 'SIBILLINI: A GEM OF AN INCLUSIVE EUROPE',
      en: 'SIBILLINI: A GEM OF AN INCLUSIVE EUROPE'
    },
    subtitle: {
      it: 'L\'edizione 2026 pensa a tutti: scopri gli eventi pubblici organizzati per la comunita.',
      en: 'The 2026 edition is for everyone: discover the public events organized for the community.'
    },
    primaryCta: {
      label: {
        it: 'Scopri gli eventi',
        en: 'Discover events'
      },
      to: '/news'
    },
    secondaryCta: {
      label: {
        it: 'Scopri chi siamo',
        en: 'Discover us'
      },
      to: '/about-us'
    }
  },
  homeSections: [
    {
      title: { it: 'Academic Partners', en: 'Academic Partners' },
      body: {
        it: 'Collaborazioni con universita e centri di ricerca nazionali e internazionali per costruire percorsi formativi di alto profilo.',
        en: 'Partnerships with universities and research centers to build high-profile educational paths.'
      }
    },
    {
      title: { it: 'Summer School', en: 'Summer School' },
      body: {
        it: 'Programma, comitato scientifico, FAQ e archivio delle edizioni passate della Sibillini Europa Summer School.',
        en: 'Programme, scientific committee, FAQ, and archive of previous Sibillini Europa Summer School editions.'
      },
      cta: {
        label: { it: 'Vai alla Summer School', en: 'Go to Summer School' },
        to: '/summer-school'
      }
    },
    {
      title: { it: 'Itinerant School', en: 'Itinerant School' },
      body: {
        it: 'Overview, programma e modalita di iscrizione delle edizioni itineranti e virtuali.',
        en: 'Overview, programme and subscription details for itinerant and virtual editions.'
      },
      cta: {
        label: { it: 'Vai alla Itinerant School', en: 'Go to Itinerant School' },
        to: '/itinerant-school'
      }
    },
    {
      title: { it: 'Gallery', en: 'Gallery' },
      body: {
        it: 'Raccolta fotografica divisa per edizione: 2023, 2024, 2025, 2026.',
        en: 'Photo archive by edition: 2023, 2024, 2025, 2026.'
      },
      cta: {
        label: { it: 'Apri la gallery', en: 'Open gallery' },
        to: '/gallery'
      }
    }
  ] as HomeSection[],
  about: {
    heading: {
      it: 'Associazione Sibillini Europa',
      en: 'Sibillini Europa Association'
    },
    lead: {
      it: 'L\'idea dell\'Associazione Sibillini Europa E.T.S. nasce dall\'iniziativa di un gruppo di Amandolesi formati nelle scienze sociali, alcuni dei quali oggi vivono all\'estero.',
      en: 'The idea behind Sibillini Europa E.T.S. was born from a group of people from Amandola educated in social sciences, some of whom now live abroad.'
    },
    body: {
      it: 'L\'obiettivo e promuovere un dibattito inclusivo e costruttivo sulle opportunita e le sfide dell\'integrazione europea, con attenzione alle aree del Parco Nazionale dei Monti Sibillini. L\'associazione si rivolge a ragazze e ragazzi legati al territorio e desiderosi di contribuire al suo rilancio economico e sociale, anche alla luce del terremoto del 2016.',
      en: 'The goal is to foster an inclusive and constructive debate on the opportunities and challenges of European integration, with a focus on the Sibillini Mountains National Park area. The association addresses young people connected to the territory and willing to contribute to its social and economic revival, also in light of the 2016 earthquake.'
    }
  },
  summerSchool: {
    blocks: [
      { title: { it: '#SESS New Edition', en: '#SESS New Edition' }, to: '/news' },
      { title: { it: 'Programme', en: 'Programme' }, to: '/news' },
      { title: { it: 'Comitato Scientifico', en: 'Scientific Committee' }, to: '/news' },
      { title: { it: 'Previous Editions', en: 'Previous Editions' }, to: '/gallery' },
      { title: { it: 'Info e FAQ', en: 'Info and FAQ' }, to: '/contatti' }
    ]
  },
  itinerantSchool: {
    blocks: [
      { title: { it: 'Overview', en: 'Overview' }, to: '/news' },
      { title: { it: 'Previous Editions', en: 'Previous Editions' }, to: '/gallery' },
      { title: { it: 'Programme', en: 'Programme' }, to: '/news' },
      { title: { it: 'How to subscribe?', en: 'How to subscribe?' }, to: '/contatti' }
    ]
  },
  gallery: {
    editions: ['2023', '2024', '2025', '2026']
  },
  contacts: {
    heading: {
      it: 'Contattaci per trasformare le tue idee in realta',
      en: 'Contact us to turn your ideas into reality'
    },
    email: 'associazione@sibillinieuropa.eu',
    social: [
      { label: 'Instagram', to: 'https://www.instagram.com/sibillinieuropa/' },
      { label: 'LinkedIn', to: 'https://www.linkedin.com/in/sibillini-europa/' }
    ],
    formNote: {
      it: 'Compila il modulo di contatto: un membro del Team ti ricontattera nel piu breve tempo possibile.',
      en: 'Fill out the contact form: a member of our Team will contact you as soon as possible.'
    },
    privacyNote: {
      it: 'Inviando il modulo dichiari di aver preso visione e accettato Termini e Condizioni. I tuoi dati saranno trattati secondo la Privacy Policy.',
      en: 'By submitting the form, you confirm that you accepted Terms and Conditions. Personal data is handled according to the Privacy Policy.'
    }
  },
  legal: {
    privacy: {
      title: {
        it: 'Privacy Policy',
        en: 'Privacy Policy'
      },
      paragraphs: [
        {
          it: 'La presente privacy policy descrive le modalita con cui sono trattati i dati personali degli utenti che accedono al sito e utilizzano i servizi messi a disposizione da Associazione Sibillini Europa E.T.S.',
          en: 'This privacy policy describes how personal data is processed for users accessing the website and services provided by Associazione Sibillini Europa E.T.S.'
        },
        {
          it: 'Titolare del trattamento: Associazione Sibillini Europa E.T.S., Piazza Risorgimento 9, 63857 Amandola (FM), Italia. P.IVA/CF 02516120447. Email titolare: sibillini.europa@gmail.com. PEC: sibillini.europa@pec.it.',
          en: 'Data controller: Associazione Sibillini Europa E.T.S., Piazza Risorgimento 9, 63857 Amandola (FM), Italy. VAT/Tax Code 02516120447. Email: sibillini.europa@gmail.com. PEC: sibillini.europa@pec.it.'
        },
        {
          it: 'I dati possono includere cookie e dati di utilizzo, raccolti per finalita di erogazione del servizio, statistica, interazione con piattaforme social e adempimenti di legge.',
          en: 'Data may include cookies and usage data, collected for service delivery, analytics, social platform interactions, and legal compliance.'
        },
        {
          it: 'Gli interessati possono richiedere accesso, rettifica, cancellazione o limitazione del trattamento contattando il Titolare.',
          en: 'Data subjects can request access, correction, deletion, or restriction of processing by contacting the controller.'
        }
      ]
    },
    cookie: {
      title: {
        it: 'Cookie Policy',
        en: 'Cookie Policy'
      },
      paragraphs: [
        {
          it: 'I cookie sono porzioni di codice installate nel browser che assistono il Titolare nell\'erogazione del servizio. Alcune finalita potrebbero richiedere il consenso dell\'utente.',
          en: 'Cookies are code portions installed in the browser that help the controller provide the service. Some purposes may require user consent.'
        },
        {
          it: 'Il sito utilizza cookie tecnici e di statistica aggregata per funzionamento, preferenze e analisi del traffico.',
          en: 'The website uses technical and aggregated analytics cookies for operation, preferences, and traffic analysis.'
        },
        {
          it: 'L\'utente puo gestire o disabilitare i cookie dalle impostazioni del browser. La disabilitazione totale potrebbe compromettere il funzionamento di alcune funzionalita.',
          en: 'Users can manage or disable cookies from browser settings. Full deactivation may impact some website features.'
        },
        {
          it: 'Per ulteriori dettagli sui servizi terzi, consultare le rispettive privacy policy.',
          en: 'For details on third-party services, consult their respective privacy policies.'
        }
      ]
    },
    terms: {
      title: {
        it: 'Termini e Condizioni',
        en: 'Terms and Conditions'
      },
      paragraphs: [
        {
          it: 'L\'utilizzo del sito implica l\'accettazione delle condizioni d\'uso e delle informative sulla protezione dei dati personali.',
          en: 'Using this website implies acceptance of the terms of use and personal data protection notices.'
        },
        {
          it: 'L\'utente e responsabile della correttezza dei dati inviati tramite i moduli presenti nel sito.',
          en: 'Users are responsible for the accuracy of data submitted through forms on this website.'
        },
        {
          it: 'Il contenuto pubblicato ha finalita informative e puo essere aggiornato senza preavviso.',
          en: 'Published content has informational purposes and may be updated without prior notice.'
        },
        {
          it: 'Per richieste legali o amministrative e possibile contattare l\'associazione attraverso i recapiti ufficiali.',
          en: 'For legal or administrative requests, the association can be contacted through official channels.'
        }
      ]
    }
  },
  footer: {
    socialTitle: {
      it: 'Seguici',
      en: 'Follow us'
    },
    legalLinks: [
      { label: { it: 'Termini e Condizioni', en: 'Terms and Conditions' }, to: '/termini-e-condizioni' },
      { label: { it: 'Privacy Policy', en: 'Privacy Policy' }, to: '/privacy-policy' },
      { label: { it: 'Cookie Policy', en: 'Cookie Policy' }, to: '/cookie-policy' }
    ] as LinkItem[]
  },
  news: [
    {
      title: 'NON PERDERTI GLI EVENTI PUBBLICI ORGANIZZATI PER TUTTA LA COMUNITA!',
      to: 'https://www.sibillinieuropa.eu/2026/08/02/non-perderti-gli-eventi-pubblici-organizzati-per-tutta-la-comunita/',
      date: '2026-08-02',
      tag: 'highlights'
    },
    {
      title: 'ROAD TO BRUSSELS',
      to: 'https://www.sibillinieuropa.eu/2026/06/16/road-to-brussels/',
      date: '2026-06-16',
      tag: 'news'
    },
    {
      title: '# SESS - SIBILLINI EUROPA SUMMER SCHOOL WILL BE BACK FROM 26 TO 30 AUGUST 2026',
      to: 'https://www.sibillinieuropa.eu/2026/05/29/sess-sibillini-europa-summer-school-will-be-back-on-26-al-30-agosto2026/',
      date: '2026-05-29',
      tag: 'news'
    },
    {
      title: 'SEIS - 2026 SIBILLINI-EUROPA ITINERANT SCHOOL TURKIYE EDITION 2026',
      to: 'https://www.sibillinieuropa.eu/2026/03/13/seis-2026-sibillini-europa-itinerant-school-turkiye-edition-2026/',
      date: '2026-03-13',
      tag: 'news'
    },
    {
      title: 'VIRTUAL SCHOOL GEORGIA EDITION',
      to: 'https://www.sibillinieuropa.eu/2025/06/30/virtual-school-georgia-edition/',
      date: '2025-06-30',
      tag: 'news'
    }
  ] as NewsItem[]
}
