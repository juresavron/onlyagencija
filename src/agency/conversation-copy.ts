const en = {
  title: "Request a private conversation",
  terms:
    "For an initial conversation, Only Agency stores your email, page market, confirmation and request reference privately for 30 days. No photos or profile required. Use the reference and email to delete it earlier.",
  full: "A full application below requires 1–3 private portfolio photos. The same retention and withdrawal options apply.",
  adult: "I am at least 18 years old.",
  consent: "Only Agency may contact me by email about this request.",
  send: "Request an email",
  saved: "Request saved. Keep your reference.",
  remove: "Withdraw and delete",
  failed:
    "We could not confirm your request. Check your email address and try again later.",
};
const es = {
  title: "Pedir una conversación privada",
  terms:
    "Para un primer contacto, Only Agency guarda de forma privada tu correo, mercado de origen de la página, confirmación y referencia durante 30 días. No se requieren fotos ni perfil. Con la referencia y el correo se puede eliminar antes.",
  full: "La solicitud completa requiere de 1 a 3 fotos privadas del portafolio. Rigen los mismos plazos y opciones de eliminación.",
  adult: "Tengo al menos 18 años.",
  consent: "Acepto que Only Agency me contacte por correo sobre esta consulta.",
  send: "Solicitar contacto por correo",
  saved: "Consulta guardada. Conservá la referencia.",
  remove: "Retirar y eliminar",
  failed:
    "No se pudo confirmar la consulta. Revisá tu correo e intentá más tarde.",
};
const copies: Record<string, typeof en> = {
  argentina: es,
  spain: {
    ...es,
    saved: "Consulta guardada. Conserva la referencia.",
    failed:
      "No se pudo confirmar la consulta. Revisa tu correo e inténtalo más tarde.",
  },
  poland: {
    title: "Poproś o prywatną rozmowę",
    terms:
      "Only Agency przechowuje prywatnie Twój e-mail, rynek strony, potwierdzenie i numer sprawy przez 30 dni. Zdjęcia i profil nie są potrzebne. Użyj numeru i adresu e-mail, aby wcześniej usunąć prośbę.",
    full: "Pełne zgłoszenie poniżej wymaga 1–3 prywatnych zdjęć do portfolio. Obowiązuje ten sam okres przechowywania i sposób wycofania.",
    adult: "Mam ukończone 18 lat.",
    consent: "Zgadzam się na kontakt e-mailowy od Only Agency w tej sprawie.",
    send: "Poproś o kontakt e-mailowy",
    saved: "Prośba zapisana. Zachowaj numer sprawy.",
    remove: "Wycofaj i usuń",
    failed:
      "Nie udało się potwierdzić prośby. Sprawdź adres e-mail i spróbuj później.",
  },
  ukraine: {
    title: "Запросити приватну розмову",
    terms:
      "Для першої розмови Only Agency зберігає вашу електронну адресу, ринок сторінки, згоду й номер запиту приватно протягом 30 днів. Фото та профіль не потрібні. Запит можна видалити раніше за його номером та адресою.",
    full: "Повна заявка нижче потребує 1–3 приватних фото з портфоліо. Діють ті самі умови зберігання та видалення.",
    adult: "Мені вже є 18 років.",
    consent:
      "Погоджуюся отримати відповідь від Only Agency електронною поштою.",
    send: "Запросити лист",
    saved: "Запит збережено. Збережіть його номер.",
    remove: "Відкликати й видалити",
    failed:
      "Не вдалося підтвердити запит. Перевірте адресу й повторіть пізніше.",
  },
  romania: {
    title: "Solicită o discuție privată",
    terms:
      "Pentru primul contact, Only Agency păstrează confidențial adresa ta de e-mail, piața paginii, confirmarea și numărul cererii timp de 30 de zile. Nu sunt necesare fotografii sau un profil. Poți șterge cererea mai devreme folosind numărul și adresa de e-mail.",
    full: "Cererea completă de mai jos necesită 1–3 fotografii private din portofoliu. Se aplică aceleași condiții de păstrare și retragere.",
    adult: "Am cel puțin 18 ani.",
    consent:
      "Sunt de acord să primesc răspunsul de la Only Agency prin e-mail.",
    send: "Solicită contact prin e-mail",
    saved: "Cererea a fost salvată. Păstrează numărul.",
    remove: "Retrage și șterge",
    failed:
      "Nu am putut confirma cererea. Verifică adresa și încearcă mai târziu.",
  },
  greece: {
    title: "Ζήτησε ιδιωτική συζήτηση",
    terms:
      "Για την πρώτη επικοινωνία, η Only Agency διατηρεί ιδιωτικά το email, την αγορά της σελίδας, τη συγκατάθεση και τον κωδικό αιτήματος για 30 ημέρες. Δεν απαιτούνται φωτογραφίες ή προφίλ. Με τον κωδικό και το email μπορείς να διαγράψεις το αίτημα νωρίτερα.",
    full: "Η πλήρης αίτηση παρακάτω απαιτεί 1–3 ιδιωτικές φωτογραφίες. Ισχύει η ίδια διάρκεια αποθήκευσης και δυνατότητα διαγραφής.",
    adult: "Είμαι τουλάχιστον 18 ετών.",
    consent:
      "Συναινώ να επικοινωνήσει η Only Agency μαζί μου με email για αυτό το αίτημα.",
    send: "Ζήτησε επικοινωνία με email",
    saved: "Το αίτημα καταχωρίστηκε. Κράτησε τον κωδικό.",
    remove: "Ανάκληση και διαγραφή",
    failed:
      "Δεν επιβεβαιώθηκε το αίτημα. Έλεγξε το email και δοκίμασε αργότερα.",
  },
  portugal: {
    title: "Pede uma conversa privada",
    terms:
      "No primeiro contacto, a Only Agency guarda em privado o teu email, o mercado da página, a confirmação e a referência durante 30 dias. Não precisas de fotos nem de perfil. Usa a referência e o email para eliminar o pedido mais cedo.",
    full: "A candidatura completa abaixo requer 1 a 3 fotos privadas do portefólio. Aplicam-se os mesmos prazos e opções de eliminação.",
    adult: "Tenho pelo menos 18 anos.",
    consent:
      "Aceito que a Only Agency me contacte por email sobre este pedido.",
    send: "Pedir contacto por email",
    saved: "Pedido guardado. Conserva a referência.",
    remove: "Retirar e eliminar",
    failed:
      "Não foi possível confirmar o pedido. Verifica o endereço e tenta mais tarde.",
  },
};
export function conversationCopy(id?: string) {
  return id && Object.hasOwn(copies, id) ? copies[id] : en;
}
