const en = {
  privacyLead: "How Only Agency handles your application and portfolio photos.",
  operatorTitle: "Who handles your application",
  operator: "Only Agency operates this Onlytop Agency application service.",
  reviewTitle: "Private application review",
  review:
    "We use your details and portfolio photos to review your application and consider a possible collaboration. Access is limited to authorised internal reviewers. Your application and photos are not published as a profile, testimonial or marketing material.",
  retentionTitle: "How long we keep it",
  retention:
    "We keep applications and attached photos for 30 days from submission, then remove them through scheduled cleanup. You can withdraw your application and request deletion sooner using the form below.",
  withdrawalTitle: "Withdraw an application",
  withdrawal:
    "Use your application reference and the same email address you used to apply. A matching application and its attached photos will be permanently deleted. No login is required.",
  withdrawalNav: "Withdraw an application",
  termsInformation:
    "Only Agency operates this application service. The privacy notice explains private review, required portfolio photos, the 30-day retention period and how to withdraw an application online.",
  withdrawTitle: "Withdraw your application",
  withdrawLead:
    "Enter the reference from your confirmation and the email address used to apply. This permanently deletes a matching application and its attached photos.",
  referenceLabel: "Application reference",
  referenceHelp:
    "Your reference starts with OA- and appears on your confirmation.",
  emailLabel: "Email used for the application",
  confirm:
    "I want to permanently delete this application and any attached photos.",
  submit: "Withdraw and delete application",
  pending: "Processing request…",
  successTitle: "Request processed",
  successText:
    "If the details match an application, it and its attached photos have been deleted. We do not reveal whether an application exists.",
  errorReference:
    "Enter the complete application reference from your confirmation.",
  errorEmail: "Enter the email address used for the application.",
  errorConfirm:
    "Confirm that you want to permanently delete the application and its photos.",
  errorFields: "Check the highlighted details.",
  errorGeneral: "The request could not be completed. Please try again.",
  applicationLinks: "Application links",
  returnToApplication: "Back to applications",
};

export type PrivacyPolicyCopy = { [K in keyof typeof en]: string };

const copies: Record<string, PrivacyPolicyCopy> = {
  "united-kingdom": en,
  argentina: {
    privacyLead:
      "Cómo trata Only Agency tu solicitud y las fotos de tu portfolio.",
    operatorTitle: "Quién gestiona tu solicitud",
    operator:
      "Only Agency opera este servicio de solicitudes de Onlytop Agency.",
    reviewTitle: "Revisión privada de solicitudes",
    review:
      "Usamos tus datos y las fotos de portfolio para revisar tu solicitud y considerar una posible colaboración. Solo pueden acceder las personas autorizadas para la revisión interna. Tu solicitud y tus fotos no se publican como perfil, testimonio ni material promocional.",
    retentionTitle: "Cuánto tiempo conservamos los datos",
    retention:
      "Conservamos las solicitudes y las fotos adjuntas durante 30 días desde el envío y después las eliminamos mediante una limpieza programada. Podés retirar tu solicitud y pedir que se elimine antes con el formulario de abajo.",
    withdrawalTitle: "Retirar una solicitud",
    withdrawal:
      "Usá la referencia de tu solicitud y el mismo correo con el que la enviaste. La solicitud que coincida y sus fotos se eliminarán de forma permanente. No necesitás iniciar sesión.",
    withdrawalNav: "Retirar una solicitud",
    termsInformation:
      "Only Agency opera este servicio de solicitudes. El aviso de privacidad explica la revisión interna, las fotos de portfolio, la conservación durante 30 días y cómo retirar una solicitud en línea.",
    withdrawTitle: "Retirá tu solicitud",
    withdrawLead:
      "Ingresá la referencia de tu confirmación y el correo que usaste al enviar la solicitud. Esto elimina de forma permanente la solicitud que coincida y sus fotos adjuntas.",
    referenceLabel: "Referencia de la solicitud",
    referenceHelp: "La referencia empieza con OA- y figura en tu confirmación.",
    emailLabel: "Correo usado en la solicitud",
    confirm:
      "Quiero eliminar de forma permanente esta solicitud y sus fotos adjuntas.",
    submit: "Retirar y eliminar la solicitud",
    pending: "Procesando la solicitud…",
    successTitle: "Pedido procesado",
    successText:
      "Si los datos coinciden con una solicitud, esa solicitud y sus fotos adjuntas se eliminaron. No revelamos si existe una solicitud.",
    errorReference:
      "Ingresá la referencia completa que figura en tu confirmación.",
    errorEmail: "Ingresá el correo que usaste en la solicitud.",
    errorConfirm:
      "Confirmá que querés eliminar la solicitud y sus fotos de forma permanente.",
    errorFields: "Revisá los datos señalados.",
    errorGeneral: "No se pudo completar el pedido. Volvé a intentarlo.",
    applicationLinks: "Enlaces de la solicitud",
    returnToApplication: "Volver a las solicitudes",
  },
  spain: {
    privacyLead:
      "Cómo trata Only Agency tu solicitud y las fotos de tu portfolio.",
    operatorTitle: "Quién gestiona tu solicitud",
    operator:
      "Only Agency opera este servicio de solicitudes de Onlytop Agency.",
    reviewTitle: "Revisión privada de solicitudes",
    review:
      "Usamos tus datos y las fotos de portfolio para revisar tu solicitud y valorar una posible colaboración. Solo pueden acceder las personas autorizadas para la revisión interna. Tu solicitud y tus fotos no se publican como perfil, testimonio ni material promocional.",
    retentionTitle: "Cuánto tiempo conservamos los datos",
    retention:
      "Conservamos las solicitudes y las fotos adjuntas durante 30 días desde el envío y después las eliminamos mediante una limpieza programada. Puedes retirar tu solicitud y pedir que se elimine antes con el formulario de abajo.",
    withdrawalTitle: "Retirar una solicitud",
    withdrawal:
      "Usa la referencia de tu solicitud y el mismo correo con el que la enviaste. La solicitud que coincida y sus fotos se eliminarán de forma permanente. No necesitas iniciar sesión.",
    withdrawalNav: "Retirar una solicitud",
    termsInformation:
      "Only Agency opera este servicio de solicitudes. El aviso de privacidad explica la revisión interna, las fotos de portfolio, la conservación durante 30 días y cómo retirar una solicitud en línea.",
    withdrawTitle: "Retira tu solicitud",
    withdrawLead:
      "Introduce la referencia de tu confirmación y el correo que usaste al enviar la solicitud. Esto elimina de forma permanente la solicitud que coincida y sus fotos adjuntas.",
    referenceLabel: "Referencia de la solicitud",
    referenceHelp: "La referencia empieza con OA- y figura en tu confirmación.",
    emailLabel: "Correo usado en la solicitud",
    confirm:
      "Quiero eliminar de forma permanente esta solicitud y sus fotos adjuntas.",
    submit: "Retirar y eliminar la solicitud",
    pending: "Procesando la solicitud…",
    successTitle: "Petición procesada",
    successText:
      "Si los datos coinciden con una solicitud, esa solicitud y sus fotos adjuntas se han eliminado. No revelamos si existe una solicitud.",
    errorReference:
      "Introduce la referencia completa que figura en tu confirmación.",
    errorEmail: "Introduce el correo que usaste en la solicitud.",
    errorConfirm:
      "Confirma que quieres eliminar la solicitud y sus fotos de forma permanente.",
    errorFields: "Revisa los datos señalados.",
    errorGeneral: "No se ha podido completar la petición. Vuelve a intentarlo.",
    applicationLinks: "Enlaces de la solicitud",
    returnToApplication: "Volver a las solicitudes",
  },
  portugal: {
    privacyLead:
      "Como a Only Agency trata a tua candidatura e as fotografias de portefólio.",
    operatorTitle: "Quem gere a tua candidatura",
    operator:
      "A Only Agency é responsável por este serviço de candidaturas da Onlytop Agency.",
    reviewTitle: "Análise privada de candidaturas",
    review:
      "Usamos os teus dados e as fotografias de portefólio para analisar a candidatura e considerar uma possível colaboração. O acesso está limitado às pessoas autorizadas para a análise interna. A candidatura e as fotografias não são publicadas como perfil, testemunho ou material promocional.",
    retentionTitle: "Durante quanto tempo guardamos os dados",
    retention:
      "Guardamos as candidaturas e as fotografias anexadas durante 30 dias a partir do envio e depois eliminamo-las através de uma limpeza programada. Podes retirar a candidatura e pedir a eliminação antecipada através do formulário abaixo.",
    withdrawalTitle: "Retirar uma candidatura",
    withdrawal:
      "Usa a referência da candidatura e o mesmo endereço de email com que a enviaste. A candidatura correspondente e as fotografias serão eliminadas permanentemente. Não precisas de iniciar sessão.",
    withdrawalNav: "Retirar uma candidatura",
    termsInformation:
      "A Only Agency é responsável por este serviço de candidaturas. O aviso de privacidade explica a análise interna, as fotografias de portefólio, o prazo de conservação de 30 dias e como retirar uma candidatura online.",
    withdrawTitle: "Retira a tua candidatura",
    withdrawLead:
      "Introduz a referência da confirmação e o email usado na candidatura. Esta ação elimina permanentemente a candidatura correspondente e as fotografias anexadas.",
    referenceLabel: "Referência da candidatura",
    referenceHelp: "A referência começa por OA- e aparece na tua confirmação.",
    emailLabel: "Email usado na candidatura",
    confirm:
      "Quero eliminar permanentemente esta candidatura e as fotografias anexadas.",
    submit: "Retirar e eliminar candidatura",
    pending: "A processar o pedido…",
    successTitle: "Pedido processado",
    successText:
      "Se os dados corresponderem a uma candidatura, essa candidatura e as fotografias anexadas foram eliminadas. Não revelamos se existe uma candidatura.",
    errorReference:
      "Introduz a referência completa que aparece na tua confirmação.",
    errorEmail: "Introduz o email usado na candidatura.",
    errorConfirm:
      "Confirma que queres eliminar permanentemente a candidatura e as fotografias.",
    errorFields: "Revê os dados assinalados.",
    errorGeneral: "Não foi possível concluir o pedido. Tenta novamente.",
    applicationLinks: "Ligações da candidatura",
    returnToApplication: "Voltar às candidaturas",
  },
  romania: {
    privacyLead:
      "Cum gestionează Only Agency cererea ta și fotografiile din portofoliu.",
    operatorTitle: "Cine gestionează cererea",
    operator:
      "Only Agency operează acest serviciu de cereri al Onlytop Agency.",
    reviewTitle: "Evaluarea privată a cererilor",
    review:
      "Folosim datele tale și fotografiile de portofoliu pentru a evalua cererea și o posibilă colaborare. Accesul este limitat la persoanele autorizate pentru evaluarea internă. Cererea și fotografiile nu sunt publicate ca profil, recomandare sau material de promovare.",
    retentionTitle: "Cât timp păstrăm datele",
    retention:
      "Păstrăm cererile și fotografiile atașate timp de 30 de zile de la trimitere, apoi le ștergem printr-o curățare programată. Poți retrage cererea și solicita ștergerea mai devreme prin formularul de mai jos.",
    withdrawalTitle: "Retragerea unei cereri",
    withdrawal:
      "Folosește referința cererii și aceeași adresă de email cu care ai trimis-o. Cererea corespunzătoare și fotografiile vor fi șterse definitiv. Nu trebuie să te autentifici.",
    withdrawalNav: "Retrage o cerere",
    termsInformation:
      "Only Agency operează acest serviciu de cereri. Informarea privind confidențialitatea explică evaluarea internă, fotografiile de portofoliu, păstrarea timp de 30 de zile și retragerea unei cereri online.",
    withdrawTitle: "Retrage cererea ta",
    withdrawLead:
      "Introdu referința din confirmare și adresa de email folosită în cerere. Acest pas șterge definitiv cererea corespunzătoare și fotografiile atașate.",
    referenceLabel: "Referința cererii",
    referenceHelp: "Referința începe cu OA- și apare în confirmare.",
    emailLabel: "Emailul folosit în cerere",
    confirm: "Vreau să șterg definitiv această cerere și fotografiile atașate.",
    submit: "Retrage și șterge cererea",
    pending: "Se procesează solicitarea…",
    successTitle: "Solicitare procesată",
    successText:
      "Dacă datele corespund unei cereri, cererea și fotografiile atașate au fost șterse. Nu dezvăluim dacă există o cerere.",
    errorReference: "Introdu referința completă din confirmare.",
    errorEmail: "Introdu adresa de email folosită în cerere.",
    errorConfirm:
      "Confirmă că vrei să ștergi definitiv cererea și fotografiile.",
    errorFields: "Verifică datele marcate.",
    errorGeneral: "Solicitarea nu a putut fi finalizată. Încearcă din nou.",
    applicationLinks: "Linkuri pentru cerere",
    returnToApplication: "Înapoi la cereri",
  },
  poland: {
    privacyLead:
      "Jak Only Agency przetwarza twoje zgłoszenie i zdjęcia z portfolio.",
    operatorTitle: "Kto obsługuje zgłoszenie",
    operator: "Only Agency prowadzi ten serwis zgłoszeniowy Onlytop Agency.",
    reviewTitle: "Prywatna ocena zgłoszeń",
    review:
      "Używamy twoich danych i zdjęć portfolio do oceny zgłoszenia i możliwej współpracy. Dostęp mają wyłącznie osoby upoważnione do wewnętrznej oceny. Zgłoszenie i zdjęcia nie są publikowane jako profil, opinia ani materiał promocyjny.",
    retentionTitle: "Jak długo przechowujemy dane",
    retention:
      "Przechowujemy zgłoszenia i załączone zdjęcia przez 30 dni od wysłania, a następnie usuwamy je podczas zaplanowanego czyszczenia. Możesz wycofać zgłoszenie i poprosić o wcześniejsze usunięcie za pomocą poniższego formularza.",
    withdrawalTitle: "Wycofanie zgłoszenia",
    withdrawal:
      "Użyj numeru zgłoszenia i tego samego adresu email, z którym je wysłano. Pasujące zgłoszenie i zdjęcia zostaną trwale usunięte. Logowanie nie jest potrzebne.",
    withdrawalNav: "Wycofaj zgłoszenie",
    termsInformation:
      "Only Agency prowadzi ten serwis zgłoszeniowy. Informacja o prywatności wyjaśnia wewnętrzną ocenę, zdjęcia portfolio, 30-dniowy okres przechowywania i sposób wycofania zgłoszenia online.",
    withdrawTitle: "Wycofaj swoje zgłoszenie",
    withdrawLead:
      "Wpisz numer z potwierdzenia i adres email użyty w zgłoszeniu. Spowoduje to trwałe usunięcie pasującego zgłoszenia i załączonych zdjęć.",
    referenceLabel: "Numer zgłoszenia",
    referenceHelp: "Numer zaczyna się od OA- i znajduje się na potwierdzeniu.",
    emailLabel: "Email użyty w zgłoszeniu",
    confirm: "Chcę trwale usunąć to zgłoszenie i załączone zdjęcia.",
    submit: "Wycofaj i usuń zgłoszenie",
    pending: "Przetwarzanie prośby…",
    successTitle: "Prośba przetworzona",
    successText:
      "Jeśli dane pasują do zgłoszenia, zgłoszenie i załączone zdjęcia zostały usunięte. Nie ujawniamy, czy zgłoszenie istnieje.",
    errorReference: "Wpisz pełny numer zgłoszenia z potwierdzenia.",
    errorEmail: "Wpisz adres email użyty w zgłoszeniu.",
    errorConfirm: "Potwierdź, że chcesz trwale usunąć zgłoszenie i zdjęcia.",
    errorFields: "Sprawdź zaznaczone dane.",
    errorGeneral: "Nie udało się zrealizować prośby. Spróbuj ponownie.",
    applicationLinks: "Linki dotyczące zgłoszenia",
    returnToApplication: "Powrót do zgłoszeń",
  },
  greece: {
    privacyLead:
      "Πώς χειρίζεται η Only Agency την αίτησή σου και τις φωτογραφίες του portfolio σου.",
    operatorTitle: "Ποιος διαχειρίζεται την αίτηση",
    operator:
      "Η Only Agency διαχειρίζεται αυτή την υπηρεσία αιτήσεων της Onlytop Agency.",
    reviewTitle: "Ιδιωτική αξιολόγηση αιτήσεων",
    review:
      "Χρησιμοποιούμε τα στοιχεία σου και τις φωτογραφίες portfolio για να αξιολογήσουμε την αίτηση και μια πιθανή συνεργασία. Πρόσβαση έχουν μόνο εξουσιοδοτημένα άτομα για εσωτερική αξιολόγηση. Η αίτηση και οι φωτογραφίες δεν δημοσιεύονται ως προφίλ, μαρτυρία ή διαφημιστικό υλικό.",
    retentionTitle: "Πόσο καιρό διατηρούμε τα στοιχεία",
    retention:
      "Διατηρούμε τις αιτήσεις και τις συνημμένες φωτογραφίες για 30 ημέρες από την υποβολή και έπειτα τις αφαιρούμε με προγραμματισμένη διαγραφή. Μπορείς να αποσύρεις την αίτηση και να ζητήσεις νωρίτερα τη διαγραφή μέσω της παρακάτω φόρμας.",
    withdrawalTitle: "Απόσυρση αίτησης",
    withdrawal:
      "Χρησιμοποίησε τον κωδικό της αίτησης και το ίδιο email με το οποίο την υπέβαλες. Η αίτηση που αντιστοιχεί στα στοιχεία και οι φωτογραφίες της θα διαγραφούν οριστικά. Δεν απαιτείται σύνδεση.",
    withdrawalNav: "Απόσυρση αίτησης",
    termsInformation:
      "Η Only Agency διαχειρίζεται αυτή την υπηρεσία αιτήσεων. Η ενημέρωση απορρήτου εξηγεί την εσωτερική αξιολόγηση, τις φωτογραφίες portfolio, τη διατήρηση για 30 ημέρες και την απόσυρση αίτησης online.",
    withdrawTitle: "Απόσυρε την αίτησή σου",
    withdrawLead:
      "Συμπλήρωσε τον κωδικό της επιβεβαίωσης και το email που χρησιμοποίησες στην αίτηση. Αυτή η ενέργεια διαγράφει οριστικά την αντίστοιχη αίτηση και τις συνημμένες φωτογραφίες.",
    referenceLabel: "Κωδικός αίτησης",
    referenceHelp:
      "Ο κωδικός αρχίζει με OA- και εμφανίζεται στην επιβεβαίωσή σου.",
    emailLabel: "Email της αίτησης",
    confirm:
      "Θέλω να διαγράψω οριστικά αυτή την αίτηση και τις συνημμένες φωτογραφίες.",
    submit: "Απόσυρση και διαγραφή αίτησης",
    pending: "Επεξεργασία αιτήματος…",
    successTitle: "Το αίτημα υποβλήθηκε σε επεξεργασία",
    successText:
      "Εάν τα στοιχεία αντιστοιχούν σε αίτηση, η αίτηση και οι συνημμένες φωτογραφίες έχουν διαγραφεί. Δεν αποκαλύπτουμε εάν υπάρχει αίτηση.",
    errorReference: "Συμπλήρωσε ολόκληρο τον κωδικό από την επιβεβαίωση.",
    errorEmail: "Συμπλήρωσε το email που χρησιμοποίησες στην αίτηση.",
    errorConfirm:
      "Επιβεβαίωσε ότι θέλεις να διαγράψεις οριστικά την αίτηση και τις φωτογραφίες.",
    errorFields: "Έλεγξε τα επισημασμένα στοιχεία.",
    errorGeneral: "Το αίτημα δεν μπόρεσε να ολοκληρωθεί. Δοκίμασε ξανά.",
    applicationLinks: "Σύνδεσμοι αίτησης",
    returnToApplication: "Επιστροφή στις αιτήσεις",
  },
  ukraine: {
    privacyLead: "Як Only Agency обробляє вашу заявку та фотографії портфоліо.",
    operatorTitle: "Хто обробляє заявку",
    operator: "Only Agency керує цим сервісом заявок Onlytop Agency.",
    reviewTitle: "Приватний розгляд заявок",
    review:
      "Ми використовуємо ваші дані та фотографії портфоліо для розгляду заявки й можливої співпраці. Доступ мають лише уповноважені внутрішні рецензенти. Заявка та фотографії не публікуються як профіль, відгук чи рекламні матеріали.",
    retentionTitle: "Скільки часу ми зберігаємо дані",
    retention:
      "Ми зберігаємо заявки та додані фотографії протягом 30 днів із моменту подання, а потім видаляємо їх під час запланованого очищення. Ви можете відкликати заявку й попросити видалити її раніше через форму нижче.",
    withdrawalTitle: "Відкликання заявки",
    withdrawal:
      "Використайте номер заявки й ту саму електронну адресу, з якої її подавали. Відповідну заявку та фотографії буде видалено назавжди. Вхід до облікового запису не потрібен.",
    withdrawalNav: "Відкликати заявку",
    termsInformation:
      "Only Agency керує цим сервісом заявок. Повідомлення про конфіденційність пояснює внутрішній розгляд, фотографії портфоліо, 30-денне зберігання та відкликання заявки онлайн.",
    withdrawTitle: "Відкличте свою заявку",
    withdrawLead:
      "Введіть номер із підтвердження та електронну адресу, використану в заявці. Ця дія назавжди видаляє відповідну заявку й додані фотографії.",
    referenceLabel: "Номер заявки",
    referenceHelp: "Номер починається з OA- і вказаний у підтвердженні.",
    emailLabel: "Електронна адреса із заявки",
    confirm: "Я хочу назавжди видалити цю заявку й додані фотографії.",
    submit: "Відкликати й видалити заявку",
    pending: "Обробка запиту…",
    successTitle: "Запит оброблено",
    successText:
      "Якщо дані відповідають заявці, заявку й додані фотографії видалено. Ми не повідомляємо, чи існує заявка.",
    errorReference: "Введіть повний номер заявки з підтвердження.",
    errorEmail: "Введіть електронну адресу, використану в заявці.",
    errorConfirm:
      "Підтвердьте, що хочете назавжди видалити заявку й фотографії.",
    errorFields: "Перевірте позначені дані.",
    errorGeneral: "Не вдалося завершити запит. Спробуйте ще раз.",
    applicationLinks: "Посилання щодо заявки",
    returnToApplication: "Назад до заявок",
  },
};

export function getPrivacyPolicyCopy(marketId?: string): PrivacyPolicyCopy {
  return copies[marketId ?? "united-kingdom"] ?? en;
}
