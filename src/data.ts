export const GITHUB_REPO = 'https://github.com/Hasinjato/mieux_connaitre_jesus';
export const DOWNLOAD_URL = 'https://github.com/Hasinjato/mieux_connaitre_jesus/releases/download/1.0.0/app-debug.apk';
export const ISSUES_URL = `${GITHUB_REPO}/issues`;
export const APP_ICON_URL =
  'https://raw.githubusercontent.com/Hasinjato/mieux_connaitre_jesus/main/connaitreJesus.jpg';
export const CONTACT_EMAIL = 'hasinarak3@gmail.com';
export const BOOK_SOURCE = '« Ouvrez le trésor » — Ellen G. White (That I May Know Him)';
export const BOOK_PDF_URL = 'https://media4.egwwritings.org/pdf/fr_PMC(TMK).pdf';
export const BOOK_COVER_URL = 'https://media4.egwwritings.org/covers/12473_r.jpg';

export const SCREENSHOTS = [
  {
    src: '/screenshots/Screenshot_20261201_120745.jpg',
    label: 'Widget et méditation du jour',
    alt: 'Widget Android et écran de méditation du jour de l\'application',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_120824.jpg',
    label: 'Lecture d\'une méditation',
    alt: 'Écran de lecture détaillée d\'une méditation biblique',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_120845.jpg',
    label: 'Accueil de l\'application',
    alt: 'Écran d\'accueil réel de Mieux Connaître Jésus',
    width: 260,
    height: 520,
  },
  {
    src: '/screenshots/Screenshot_20261201_120855.jpg',
    label: 'Table des lectures',
    alt: 'Liste des méditations quotidiennes dans l\'application',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_120904.jpg',
    label: 'Calendrier spirituel',
    alt: 'Calendrier de progression annuelle et mensuelle',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_120912.jpg',
    label: 'Méditations favorites',
    alt: 'Écran des méditations favorites avec recherche',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_120923.jpg',
    label: 'Rappel quotidien',
    alt: 'Paramètres du thème et du rappel quotidien',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_120940.jpg',
    label: 'Réglages avancés',
    alt: 'Options de notification, année bissextile et réglages avancés',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_120949.jpg',
    label: 'Widgets Android',
    alt: 'Explication des formats de widgets Android',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_120959.jpg',
    label: 'Votre cheminement',
    alt: 'Accueil montrant la progression des lectures et des favoris',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_121021.jpg',
    label: 'Marque-page avec note',
    alt: 'Fenêtre pour ajouter une note personnelle à un marque-page',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_121033.jpg',
    label: 'Taille du texte et lecture',
    alt: 'Réglages de taille du texte et d\'espacement pendant la lecture',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_121046.jpg',
    label: 'Lecture en plein écran',
    alt: 'Lecture longue d\'une méditation avec bouton Lu',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_123535.jpg',
    label: 'Notification du jour',
    alt: 'Notification Android affichant la méditation du jour',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_123456.jpg',
    label: 'Marque-pages et notes',
    alt: 'Liste réelle des marque-pages et notes de l\'application',
    width: 290,
    height: 580,
  },
  {
    src: '/screenshots/Screenshot_20261201_123413.jpg',
    label: 'Recherche dans le livre',
    alt: 'Recherche réelle dans les méditations du livre',
    width: 290,
    height: 580,
  },
];

export const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Captures', href: '#captures' },
  { label: 'Installation', href: '#installation' },
  { label: 'Questions', href: '#questions' },
  { label: 'Contact', href: '#contact' },
];

export type Feature = {
  icon: string;
  title: string;
  description: string;
};

export const FEATURES: Feature[] = [
  {
    icon: 'BookOpen',
    title: '365 méditations quotidiennes',
    description:
      'Une réflexion spirituelle pour chaque jour de l\'année, tirée du livre « Ouvrez le trésor », avec son titre, son verset biblique et son texte complet.',
  },
  {
    icon: 'Bell',
    title: 'Rappel quotidien personnalisable',
    description:
      'Choisissez l\'heure de votre rappel — 6 h 00, 7 h 30, 20 h 00… — et recevez une notification qui vous invite à lire la méditation du jour.',
  },
  {
    icon: 'CalendarDays',
    title: 'Widget sur votre écran d\'accueil',
    description:
      'Le verset et le titre de la méditation du jour s\'affichent directement sur le bureau de votre téléphone, même sans ouvrir l\'application.',
  },
  {
    icon: 'CalendarDays',
    title: 'Calendrier et suivi spirituel',
    description:
      'Visualisez vos lectures, distinguez les jours lus des jours à venir, et suivez votre progression sur les 365 lectures — simplement, sans culpabiliser.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Favoris, marque-pages et notes',
    description:
      'Retenez les méditations qui vous touchent, enregistrez plusieurs marque-pages et ajoutez des notes personnelles. Tout reste sur votre appareil.',
  },
  {
    icon: 'WifiOff',
    title: '100 % hors ligne et privé',
    description:
      'Aucun compte, aucune collecte de données. Une fois installée, l\'application fonctionne entièrement sans connexion internet.',
  },
];

export const STEPS = [
  {
    number: '01',
    title: 'Téléchargez l\'APK',
    description:
      'Cliquez sur le bouton de téléchargement pour récupérer directement le fichier APK de la dernière version.',
  },
  {
    number: '02',
    title: 'Autorisez l\'installation',
    description:
      'Ouvrez le fichier téléchargé et acceptez l\'installation depuis votre navigateur. Aucune permission sensible n\'est demandée.',
  },
  {
    number: '03',
    title: 'Commencez à lire',
    description:
      'Ouvrez l\'application, choisissez l\'heure de votre rappel quotidien et laissez la méditation du jour vous attendre chaque matin.',
  },
];

export const FAQ = [
  {
    question: 'L\'application est-elle gratuite ?',
    answer:
      'Oui, « Mieux Connaître Jésus » est entièrement gratuite.',
  },
  {
    question: 'D\'où vient le contenu des méditations ?',
    answer:
      'Les 365 lectures proviennent du livre « Ouvrez le trésor » (titre anglais : « That I May Know Him ») d\'Ellen G. White. Chaque lecture comprend un titre, un verset biblique et le texte complet de la méditation.',
  },
  {
    question: 'Sur quels appareils fonctionne-t-elle ?',
    answer:
      'L\'application est développée en Kotlin natif (Jetpack Compose, Material 3) et fonctionne sur les téléphones Android. Installez-la via le fichier APK disponible sur le site.',
  },
  {
    question: 'Fonctionne-t-elle sans internet ?',
    answer:
      'Oui. Après l\'installation, toutes les lectures, les favoris, les marque-pages et le widget fonctionnent entièrement hors ligne.',
  },
  {
    question: 'Mes données personnelles sont-elles collectées ?',
    answer:
      'Non. Aucun compte n\'est requis et aucune donnée n\'est envoyée sur un serveur : votre progression, vos notes et vos préférences restent uniquement sur votre appareil.',
  },
  {
    question: 'Comment installer un fichier APK en toute sécurité ?',
    answer:
      'Téléchargez l\'APK uniquement depuis ce site officiel (bouton Télécharger), puis autorisez l\'installation depuis votre navigateur le temps de l\'installation. C\'est une procédure standard pour les applications distribuées hors boutique.',
  },
];