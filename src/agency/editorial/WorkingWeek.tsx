import { conversationCopy } from "../conversation-copy";

const en = {
  title: "A week of planning, from brief to approval",
  lead: "This example shows how an adult creator might work with the team. Only Agency operates Onlytop Agency. Ask who will handle your account and what hours they cover before agreeing to any work.",
  steps: [
    [
      "Monday · You set the limits",
      "Choose a goal, a topic and the time you can give it. List what must stay private. Agree a language and a review window with your contact.",
    ],
    [
      "Wednesday · We prepare a draft",
      "The planner returns a one-page brief, two caption options and a draft calendar. You can revise or reject each item. Nothing goes live without approval.",
    ],
    [
      "Friday · You decide what to publish",
      "Review what worked and export the schedule. Filming, editing, posting and managing messages each require a separate written agreement.",
    ],
  ],
  terms:
    "Before work starts, confirm the fee, calculation base, approved expenses and payment dates. Agree on notice, the final invoice, handover of files and revocation of access. Ownership and final approval stay with you.",
  fees: "Compare fees",
  exit: "Review contract and exit terms",
  link: "See how a week works",
};
const copies: Record<string, typeof en> = {
  "united-kingdom": en,
  argentina: {
    title: "Una semana de trabajo desde Argentina",
    lead: "Ejemplo para creadores mayores de edad. Only Agency opera Onlytop Agency. Antes de empezar, confirmá quién te atiende, en qué idioma y en qué horario de Argentina. La franja del ejemplo se acuerda entre las partes.",
    steps: [
      [
        "Lunes · Definís el objetivo",
        "Elegís un tema, dos momentos para grabar y qué queda fuera de cámara. Proponés una revisión para el miércoles a las 16 h de Buenos Aires.",
      ],
      [
        "Miércoles · Recibís un borrador",
        "El equipo prepara una hoja con el objetivo, dos textos sugeridos y un calendario. Podés pedir cambios o rechazar cada pieza. Vos aprobás la versión final.",
      ],
      [
        "Viernes · Revisás el plan",
        "Acordás qué publicar y te llevás una copia del calendario. La producción, la edición, la publicación y la gestión de mensajes requieren un acuerdo aparte.",
      ],
    ],
    terms:
      "Definí por escrito el monto, la moneda, los gastos y las fechas de pago. Si hay conversión de dólares a pesos, acordá la fuente y el día del cambio. Dejá claros el preaviso, el cierre de la factura, la entrega de archivos y el retiro de accesos.",
    fees: "Comparar honorarios",
    exit: "Revisar el contrato y la salida",
    link: "Ver cómo sería una semana de trabajo",
  },
  poland: {
    title: "Jak wygląda tydzień współpracy w Polsce?",
    lead: "Przykład dla pełnoletniej osoby. Usługę Onlytop Agency prowadzi Only Agency. Ustal, kto sprawdzi materiały, w jakim języku i w jakich godzinach czasu polskiego możecie rozmawiać.",
    steps: [
      [
        "Poniedziałek · Ustalasz granice",
        "Wybierasz temat i czas na przygotowanie materiałów. Zaznaczasz, czego nie wolno pokazać. Ustalacie termin przeglądu.",
      ],
      [
        "Środa · Otrzymujesz projekt",
        "Osoba prowadząca przygotowuje plan nagrania, dwa warianty opisu i kalendarz. Każdy materiał możesz zmienić lub odrzucić.",
      ],
      [
        "Piątek · Zatwierdzasz plan",
        "Zachowujesz kopię kalendarza i pełną kontrolę nad kontem. Nagrywanie, montaż, publikacja oraz obsługa wiadomości wymagają osobnych ustaleń.",
      ],
    ],
    terms:
      "Przykład przed podatkami. Przy wypłacie 4 000 zł, opłacie 450 zł i uzgodnionym wydatku 80 zł zostaje 3 470 zł. To przykład obliczeń. Ustalcie w umowie stawkę, podstawę, termin zapłaty, wypowiedzenie, rozliczenie końcowe, przekazanie plików i cofnięcie dostępu.",
    fees: "Porównaj opłaty",
    exit: "Sprawdź umowę i zasady zakończenia",
    link: "Zobacz przykładowy tydzień współpracy",
  },
  greece: {
    title: "Παράδειγμα εβδομάδας για δημιουργούς στην Ελλάδα",
    lead: "Η Only Agency διαχειρίζεται την υπηρεσία Onlytop Agency για ενήλικες. Ζήτησε πρώτα να επιβεβαιωθούν ο υπεύθυνος, η γλώσσα της συνομιλίας και οι ώρες επικοινωνίας σε ώρα Ελλάδας.",
    steps: [
      [
        "Δευτέρα · Ορίζεις τα όρια",
        "Επιλέγεις έναν στόχο, τις διαθέσιμες ώρες και όσα θέλεις να παραμείνουν ιδιωτικά.",
      ],
      [
        "Τετάρτη · Ελέγχεις το προσχέδιο",
        "Ο υπεύθυνος σχεδιασμού προτείνει ένα πλάνο λήψης, δύο λεζάντες και ένα ημερολόγιο. Μπορείς να αλλάξεις ή να απορρίψεις κάθε πρόταση.",
      ],
      [
        "Παρασκευή · Δίνεις την τελική έγκριση",
        "Το ημερολόγιο μένει σε εσένα. Η λήψη, το μοντάζ, η δημοσίευση και η διαχείριση μηνυμάτων απαιτούν ξεχωριστή συμφωνία.",
      ],
    ],
    terms:
      "Ορίστε γραπτώς το ποσό ή τη βάση της προμήθειας, τα εγκεκριμένα έξοδα, τον χρόνο πληρωμής, την προειδοποίηση λήξης, την τελική εξόφληση, την παράδοση αρχείων και την ανάκληση πρόσβασης.",
    fees: "Σύγκριση αμοιβών",
    exit: "Όροι σύμβασης και αποχώρησης",
    link: "Δες ένα εβδομαδιαίο πλάνο",
  },
  ukraine: {
    title: "Приклад тижневого плану для авторів в Україні",
    lead: "Only Agency керує сервісом Onlytop Agency для повнолітніх. Спочатку погодьте відповідальну особу, мову й час зв’язку за Києвом.",
    steps: [
      [
        "Понеділок · Ви визначаєте межі",
        "Оберіть мету, тему та час для запису. Зазначте, що має залишатися приватним.",
      ],
      [
        "Середа · Команда готує проєкт",
        "Ви отримуєте план зйомки, два підписи та календар. Кожну пропозицію можна змінити чи відхилити.",
      ],
      [
        "П’ятниця · Ви затверджуєте план",
        "Копія календаря та контроль над обліковим записом залишаються у вас. Зйомка, монтаж, публікація й робота з повідомленнями потребують окремої домовленості.",
      ],
    ],
    terms:
      "Узгодьте письмово фіксовану оплату чи відсоток до або після вирахувань. Визначте витрати, строки оплати, умови припинення співпраці, остаточний розрахунок, передачу файлів і відкликання доступу.",
    fees: "Порівняти оплату",
    exit: "Умови договору та виходу",
    link: "Переглянути приклад тижня",
  },
  romania: {
    title: "O săptămână de planificare în România",
    lead: "Un exemplu pentru adulți. Only Agency operează Onlytop Agency. Înainte de colaborare, confirmă persoana de contact, limba și orele de discuție în fusul orar al Bucureștiului.",
    steps: [
      [
        "Luni · Stabilești limitele",
        "Alege un obiectiv și timpul disponibil. Precizează ce vrei să rămână privat.",
      ],
      [
        "Miercuri · Verifici propunerea",
        "Echipa propune un plan de filmare, două texte și un calendar. Poți modifica sau refuza fiecare propunere.",
      ],
      [
        "Vineri · Aprobi planul",
        "Păstrezi calendarul și controlul contului. Filmarea, editarea, publicarea și mesajele necesită acorduri separate.",
      ],
    ],
    terms:
      "Stabiliți în scris suma sau baza comisionului, costurile aprobate, termenele, preavizul, plata finală, predarea fișierelor și retragerea accesului.",
    fees: "Compară costurile",
    exit: "Consultă termenii contractului",
    link: "Vezi exemplul săptămânal",
  },
};
type Props = { market: string; fees: string; exit: string; global?: boolean };
export function WorkingWeek({ market, fees, exit, global = false }: Props) {
  const c = copies[market];
  if (!c) return null;
  const apply = global ? "/apply" : "/apply?market=" + market;
  return (
    <section
      className="card-base p-5 sm:p-8 mb-8 scroll-mt-24"
      id="sample-week"
      aria-labelledby="sample-week-title"
    >
      <h2 className="h2" id="sample-week-title">
        {c.title}
      </h2>
      <p className="copy mt-3 max-w-3xl">{c.lead}</p>
      <ol className="grid gap-5 md:grid-cols-3 my-6">
        {c.steps.map(([day, action]) => (
          <li key={day} className="border-t-2 border-primary pt-4 min-w-0">
            <h3 className="font-semibold">{day}</h3>
            <p className="copy mt-2">{action}</p>
          </li>
        ))}
      </ol>
      <p className="copy max-w-3xl">{c.terms}</p>
      <div className="flex flex-wrap gap-y-1 gap-x-5 items-center mt-5">
        <a className="btn btn-primary" href={apply + "#conversation"}>
          {conversationCopy(market).title}
        </a>
        <a
          className="inline-flex items-center min-h-11 text-sm font-medium underline"
          href={fees}
        >
          {c.fees}
        </a>
        <a
          className="inline-flex items-center min-h-11 text-sm font-medium underline"
          href={exit}
        >
          {c.exit}
        </a>
      </div>
    </section>
  );
}
export function GuideDecision({
  market,
  id,
  services,
  exit,
  fees,
}: {
  market: string;
  id: string;
  services: string;
  exit: string;
  fees: string;
}) {
  const c = copies[market];
  if (!c) return null;
  const polish =
    market === "poland" && ["content-pricing", "paid-vs-free"].includes(id);
  if (!polish && id !== "choose-agency" && id !== "fees") return null;
  return (
    <section className="agency-editorial-body-section border-t border-border pt-5">
      {polish && (
        <>
          <h2 className="h3">Przykładowy test w złotych</h2>
          <p className="copy mt-3">
            {id === "paid-vs-free"
              ? "Załóżmy, że z 80 osób na bezpłatnym koncie 6 wybiera dodatkowy materiał po 30 zł. To 180 zł. Dziesięć subskrypcji po 18 zł daje tyle samo przed potrąceniami. Porównaj liczbę godzin obsługi, odnowienia i zwroty, zanim zdecydujesz."
              : "Przygotowanie materiału zajmuje 3 godziny. Jeśli zakładasz 50 zł za godzinę i 30 zł kosztów, potrzebujesz 180 zł przed innymi potrąceniami. Przy 12 sprzedażach to 15 zł za sztukę, przy 6 już 30 zł. Sprawdź scenariusz z niższą sprzedażą i uwzględnij opłaty platformy."}
          </p>
        </>
      )}
      {market === "united-kingdom" && id === "choose-agency" && (
        <>
          <h2 className="h3">Five questions for any agency</h2>
          <ol className="list-decimal pl-5 space-y-2 mt-3 copy">
            <li>Who owns the account and can revoke access?</li>
            <li>Who prepares, approves and publishes each item?</li>
            <li>Which deductions come before the fee?</li>
            <li>Which figures appear in my report, and how often?</li>
            <li>How do I leave and recover my files?</li>
          </ol>
          <p className="copy mt-3">
            Only Agency operates Onlytop Agency. Ask for the name and role of
            your proposed planner and a sample handover before committing.
          </p>
        </>
      )}
      <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2">
        <a
          className="inline-flex items-center min-h-11 underline"
          href={services + "#sample-week"}
        >
          {c.link}
        </a>
        <a className="inline-flex items-center min-h-11 underline" href={exit}>
          {c.exit}
        </a>
        {id !== "fees" && (
          <a
            className="inline-flex items-center min-h-11 underline"
            href={fees}
          >
            {c.fees}
          </a>
        )}
      </div>
    </section>
  );
}
