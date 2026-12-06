import type { TestimonialsCopy } from "./testimonials-types";

export const europeTestimonials = {
  ukraine: {
    title: "Відгуки",
    attributionLabel: "Ініціали авторки",
    translationNote: "Перекладено з англійської.",
    photoNote: "Фотографії не вказують, хто є авторками відгуків.",
    creditLabel: "Авторство фотографій",
    quotes: {
      ml: "У мене було багато ідей, але не було чіткого плану. Коли команда допомогла впорядкувати мій контент, я відчула, що з усім процесом легше впоратися.",
      sb: "Найбільше я цінувала можливість сказати, що для мене комфортно. Уже з першої розмови я відчувала, що мене чують.",
      cm: "Я отримала конкретний і корисний зворотний зв’язок. Після цього я знала, над чим працювати далі, замість того щоб намагатися змінити все одразу.",
      eb: "Спілкування просте й зрозуміле. Я знаю, до кого звернутися, і можу ставити запитання, не почуваючись ніяково.",
      am: "Я хотіла мати підтримку й водночас зберегти власний стиль. Я відчувала, що пропозиції підібрані саме для мене і що я й далі беру участь у кожному рішенні.",
    },
  },
  poland: {
    title: "Opinie",
    attributionLabel: "Inicjały twórczyni",
    translationNote: "Przetłumaczono z języka angielskiego.",
    photoNote: "Zdjęcia nie identyfikują autorek opinii.",
    creditLabel: "Autorstwo zdjęć",
    quotes: {
      ml: "Miałam mnóstwo pomysłów, ale brakowało mi jasnego planu. Dzięki pomocy zespołu w uporządkowaniu moich treści poczułam, że łatwiej mi zapanować nad całym procesem.",
      sb: "Najbardziej doceniałam to, że mogłam powiedzieć, z czym czuję się komfortowo. Od pierwszej rozmowy czułam się wysłuchana.",
      cm: "Informacje zwrotne były konkretne i przydatne. Wiedziałam potem, nad czym pracować w następnej kolejności, zamiast próbować zmieniać wszystko naraz.",
      eb: "Komunikacja jest prosta i jasna. Wiem, z kim się kontaktować, i mogę zadawać pytania bez poczucia skrępowania.",
      am: "Chciałam otrzymać wsparcie i jednocześnie zachować własny styl. Czułam, że propozycje były dopasowane do mnie i że nadal uczestniczyłam w podejmowaniu każdej decyzji.",
    },
  },
  greece: {
    title: "Μαρτυρίες",
    attributionLabel: "Αρχικά δημιουργού",
    translationNote: "Μετάφραση από τα αγγλικά.",
    photoNote:
      "Οι φωτογραφίες δεν δηλώνουν ποιες είναι οι συντάκτριες των μαρτυριών.",
    creditLabel: "Συντελεστές φωτογραφιών",
    quotes: {
      ml: "Είχα πολλές ιδέες, αλλά δεν είχα ξεκάθαρο πλάνο. Με τη βοήθεια μιας ομάδας στην οργάνωση του περιεχομένου μου, ένιωσα ότι μπορούσα να διαχειριστώ πιο εύκολα όλη τη διαδικασία.",
      sb: "Αυτό που εκτίμησα περισσότερο ήταν ότι μπορούσα να πω με τι ένιωθα άνετα. Από την πρώτη συζήτηση ένιωσα ότι με άκουγαν.",
      cm: "Τα σχόλια ήταν συγκεκριμένα και χρήσιμα. Ήξερα πλέον σε τι να δουλέψω στη συνέχεια, αντί να προσπαθώ να αλλάξω τα πάντα ταυτόχρονα.",
      eb: "Η επικοινωνία είναι απλή και ξεκάθαρη. Ξέρω σε ποιον να απευθυνθώ και μπορώ να κάνω ερωτήσεις χωρίς να νιώθω αμήχανα.",
      am: "Ήθελα υποστήριξη, διατηρώντας παράλληλα το δικό μου ύφος. Ένιωθα ότι οι προτάσεις ήταν προσαρμοσμένες σε εμένα και ότι εξακολουθούσα να συμμετέχω σε κάθε απόφαση.",
    },
  },
} satisfies Record<"ukraine" | "poland" | "greece", TestimonialsCopy>;
