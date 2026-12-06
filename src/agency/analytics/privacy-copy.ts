const privacy: Record<string, { title: string; text: string }> = {
  "united-kingdom": {
    title: "Website analytics",
    text: "We count public page views, agency country context and broad referral sources such as search engines or social networks. We keep daily totals for up to 12 months. We do not use analytics cookies, browser identifiers or fingerprints, and do not record full URLs, search terms, form entries, private admin activity or portfolio photos in analytics. We honour Do Not Track and Global Privacy Control where available. Hosting services also process requests to deliver and protect the website.",
  },
  argentina: {
    title: "Estadísticas del sitio",
    text: "Contamos las visitas a páginas públicas, el país de la agencia y el origen general de las visitas, como buscadores o redes sociales. Guardamos los totales diarios durante un máximo de 12 meses. Las estadísticas no usan cookies, identificadores del navegador ni huellas digitales, y no registran URL completas, búsquedas, datos del formulario, actividad del panel privado ni fotos del portfolio. Respetamos Do Not Track y Global Privacy Control cuando están disponibles. Los servicios de alojamiento también procesan solicitudes para entregar y proteger el sitio.",
  },
  spain: {
    title: "Estadísticas del sitio web",
    text: "Contamos las visitas a páginas públicas, el país de la agencia y el origen general de las visitas, como buscadores o redes sociales. Conservamos los totales diarios durante un máximo de 12 meses. Las estadísticas no usan cookies, identificadores del navegador ni huellas digitales, y no registran URL completas, búsquedas, datos del formulario, actividad del panel privado ni fotos del portfolio. Respetamos Do Not Track y Global Privacy Control cuando están disponibles. Los servicios de alojamiento también procesan solicitudes para mostrar y proteger el sitio.",
  },
  portugal: {
    title: "Estatísticas do site",
    text: "Contamos as visualizações de páginas públicas, o país da agência e a origem geral das visitas, como motores de pesquisa ou redes sociais. Guardamos os totais diários durante um máximo de 12 meses. As estatísticas não usam cookies, identificadores do navegador ou impressões digitais, nem registam URL completos, pesquisas, dados do formulário, atividade da área privada ou fotografias do portefólio. Respeitamos Do Not Track e Global Privacy Control quando disponíveis. Os serviços de alojamento também processam pedidos para apresentar e proteger o site.",
  },
  romania: {
    title: "Statisticile site-ului",
    text: "Numărăm vizualizările paginilor publice, țara agenției și sursa generală a vizitelor, precum motoarele de căutare sau rețelele sociale. Păstrăm totalurile zilnice cel mult 12 luni. Statisticile nu folosesc cookie-uri, identificatori ai browserului sau amprente digitale și nu înregistrează URL-uri complete, căutări, date din formular, activitatea din panoul privat sau fotografii de portofoliu. Respectăm Do Not Track și Global Privacy Control când sunt disponibile. Serviciile de găzduire procesează, de asemenea, cereri pentru a afișa și proteja site-ul.",
  },
  poland: {
    title: "Statystyki strony",
    text: "Liczymy wyświetlenia publicznych stron, kraj agencji i ogólne źródło wizyty, na przykład wyszukiwarkę lub serwis społecznościowy. Dzienne sumy przechowujemy przez maksymalnie 12 miesięcy. Statystyki nie używają plików cookie, identyfikatorów przeglądarki ani jej odcisków cyfrowych i nie zapisują pełnych adresów URL, wyszukiwanych haseł, danych z formularza, działań w prywatnym panelu ani zdjęć portfolio. Respektujemy Do Not Track i Global Privacy Control, jeśli są dostępne. Dostawcy hostingu również przetwarzają żądania, aby wyświetlać i chronić stronę.",
  },
  greece: {
    title: "Στατιστικά ιστοτόπου",
    text: "Μετράμε τις προβολές δημόσιων σελίδων, τη χώρα της υπηρεσίας και τη γενική προέλευση των επισκέψεων, όπως μηχανές αναζήτησης ή κοινωνικά δίκτυα. Διατηρούμε τα ημερήσια σύνολα έως 12 μήνες. Τα στατιστικά δεν χρησιμοποιούν cookies, αναγνωριστικά προγράμματος περιήγησης ή ψηφιακά αποτυπώματα και δεν καταγράφουν πλήρεις διευθύνσεις URL, αναζητήσεις, στοιχεία φόρμας, δραστηριότητα στον ιδιωτικό πίνακα ή φωτογραφίες portfolio. Σεβόμαστε τις ρυθμίσεις Do Not Track και Global Privacy Control όπου είναι διαθέσιμες. Οι υπηρεσίες φιλοξενίας επεξεργάζονται επίσης αιτήματα για την προβολή και προστασία του ιστοτόπου.",
  },
  ukraine: {
    title: "Статистика сайту",
    text: "Ми підраховуємо перегляди публічних сторінок, країну агенції та загальне джерело переходу, наприклад пошукову систему чи соціальну мережу. Зберігаємо щоденні підсумки не довше 12 місяців. Статистика не використовує cookies, ідентифікатори браузера чи цифрові відбитки та не записує повні URL, пошукові запити, дані форми, дії у приватній панелі чи фото портфоліо. Ми враховуємо Do Not Track і Global Privacy Control, якщо вони доступні. Сервіси хостингу також обробляють запити для показу й захисту сайту.",
  },
};
export const getAnalyticsPrivacyCopy = (market?: string) =>
  privacy[market ?? "united-kingdom"] ?? privacy["united-kingdom"];
