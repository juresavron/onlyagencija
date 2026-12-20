import type { AgencyEditorial } from "../types";
import acquisitionGuides from "../acquisition/romania.ts";

export default {
  marketId: "romania",
  blog: {
    title: "Ghiduri OnlyFans pentru creatoare: creștere, prețuri și contracte",
    description:
      "Pentru femei adulte și alți creatori din România: abonați plătitori, prețuri, modele gratuite sau plătite și întrebări juridice înainte de alegerea unei agenții.",
  },
  services: {
    title: "Servicii de planificare pentru creatori OnlyFans",
    description:
      "Direcție de brand, conținut, experiența abonaților și organizare. Rezultatele propuse și responsabilitățile se stabilesc înainte de lucru.",
  },
  labels: {
    home: "Acasă",
    contents: "Cuprins",
    checklist: "Ce să verifici",
    sources: "Resurse oficiale de consultat",
    relatedGuides: "Ghiduri conexe",
    relatedServices: "Servicii relevante",
    readGuide: "Citește ghidul",
    viewService: "Vezi serviciul",
    allGuides: "Toate ghidurile",
    allServices: "Toate serviciile",
    outputs: "Rezultate de lucru propuse",
    creatorRole: "Contribuția ta",
    execution: "Limitele execuției",
    apply: "Informații despre cerere",
    applicationNote:
      "Cererile nu sunt deschise încă. Nu poți trimite o cerere în acest moment.",
    editorialNote:
      "Materialele te ajută să pregătești întrebări, fără să înlocuiască o consultație juridică sau fiscală individuală.",
    breadcrumb: "Traseu de navigare",
    byline: "Onlytop Agency",
  },
  guides: [
    ...acquisitionGuides,
    {
      id: "choose-agency",
      title: "Cum alegi o agenție OnlyFans în România",
      description:
        "Întrebări despre servicii, responsabilități și dovezi, înainte să alegi o agenție pentru activitatea ta de creator.",
      lead: "Când cauți o agenție OnlyFans, începe cu munca de organizat, nu cu promisiunile din prezentare. Pentru creatoare și creatori din România, o comparație utilă urmărește rezultatele propuse, accesul și deciziile. Cuvântul „management” nu explică singur cine face fiecare lucru.",
      sections: [
        {
          heading: "Definește nevoia înainte să compari ofertele",
          paragraphs: [
            "Notează ce funcționează deja, unde te blochezi și cât timp poți aloca pregătirii conținutului. Nevoia de idei este diferită de nevoia de editare, publicare sau răspunsuri la mesaje. O denumire largă nu înseamnă că toate aceste activități sunt incluse. Alege câteva priorități pe care le poți descrie concret.",
            "Poate ai nevoie de o descriere clară a abonamentului, de un calendar sau de reguli pentru aprobări. Scrie și limitele tale: teme, formate ori moduri de comunicare pe care nu le accepți. Astfel, poți evalua utilitatea unei propuneri pentru activitatea ta, fără să alegi doar pachetul cu cele mai multe puncte.",
          ],
        },
        {
          heading: "Cere o listă scrisă a serviciilor",
          paragraphs: [
            "Întreabă ce vei primi efectiv: note de poziționare, un brief, o propunere de calendar sau o hartă a responsabilităților. Clarifică formatul, pregătirea, reviziile și materialele necesare de la tine. „Sprijin complet” rămâne neclar dacă nu poate fi transformat într-o listă de sarcini și persoane responsabile.",
            "Cere descrierea unui exemplu de sarcină, de la solicitare până la aprobare. Observă ce întrebări apar despre timpul, materialele și limitele tale. Dacă sunt implicați colaboratori externi, clarifică rolul și accesul lor. O pagină în limba română sau un domeniu de țară nu dovedesc singure existența unui birou ori a unei echipe locale.",
          ],
        },
        {
          heading: "Verifică exemplele și accesul propus",
          paragraphs: [
            "Fă diferența între un proiect real, un exemplu educativ și o fotografie editorială. Întreabă de unde provine materialul și în ce condiții poate fi prezentat. Un brief ilustrativ poate explica metoda de lucru, dar nu confirmă relații cu clienți, venituri sau rezultatele viitoare ale contului tău.",
            "Discută proprietatea contului, aprobarea finală a conținutului și permisiunile necesare. Cere o explicație despre acordarea și retragerea accesului, în loc să trimiți parola la prima conversație. Dacă sunt solicitate date extinse înainte să înțelegi serviciul, clarifică scopul, destinatarii și modul de utilizare. Nu presupune că orice acces cerut este necesar.",
          ],
        },
        {
          heading: "Verifică oferta înainte să decizi",
          paragraphs: [
            "Compară în același document serviciile, calculul costurilor, responsabilitățile și încheierea colaborării. Notează întrebările rămase și cere răspunsuri scrise. O explicație realistă, fără garanții de câștig, este mai utilă decât cifre fără context verificabil. Contează și ce decizii îți aparțin, nu doar ceea ce agenția promite că va pregăti.",
            "Nu accepta o propunere doar pentru că discuția a fost plăcută sau oferta pare urgentă. Drepturile asupra materialelor, răspunderea și relația dintre părți din țări diferite pot necesita analiză. Când nu înțelegi condițiile, cere ajutor unui consilier local potrivit situației. Acest ghid nu stabilește ce reguli juridice ți se aplică.",
          ],
        },
      ],
      checklist: [
        "Descrie rezultatele de care ai nevoie și limitele personale.",
        "Cere o listă scrisă a sarcinilor incluse și excluse.",
        "Verifică originea exemplelor, fără să presupui rezultate.",
        "Clarifică plata, aprobările, accesul și încheierea.",
        "Solicită explicații independente pentru condițiile neclare.",
      ],
      relatedServices: ["strategy", "operations"],
      relatedGuides: ["fees", "contracts"],
    },
    {
      id: "fees",
      title: "Comisionul și costurile unei agenții OnlyFans",
      description:
        "Compară costurile unei agenții OnlyFans în lei. Vezi cum se calculează comisionul pe brut sau după deduceri și cât rămâne dintr-o lună ipotetică.",
      lead: "Când compari oferte de la agenții OnlyFans, pune alături serviciile incluse, costul total și suma care îți rămâne. Folosește aceeași lună și aceleași servicii. Calculele în lei din acest ghid sunt ipotetice și le poți adapta la cifrele din ofertele tale.",
      sections: [
        {
          heading: "Înțelege pentru ce se calculează plata",
          paragraphs: [
            "Cere explicarea modelului de plată în cuvinte simple și identifică serviciile acoperite. Pentru o sumă fixă, clarifică perioada sau etapa de lucru. Dacă propunerea menționează un comision, trebuie să înțelegi baza, momentul calculului și datele folosite. Nu completa definițiile lipsă cu presupuneri despre ceea ce ar fi obișnuit.",
            "Leagă plata de rezultate concrete, precum un brief, un calendar sau o revizuire a proceselor. Întreabă dacă discuțiile, corecturile și verificările repetate sunt incluse. Notează și activitățile rămase la tine. Un preț mic nu arată, singur, timpul de care vei avea nevoie sau cheltuielile pe care le vei suporta separat.",
          ],
        },
        {
          heading: "Calculează comisionul pe brut sau după deduceri",
          paragraphs: [
            "Într-o lună ipotetică, abonații plătesc 1.000 lei. După deduceri și rambursări de 200 lei rămân 800 lei. Ambele oferte folosesc un comision de 10% și presupun același cost de 40 lei pentru un instrument extern pe care l-ai aprobat.",
            "Prima ofertă aplică procentul la plățile brute, iar a doua la suma rămasă după deduceri. În ambele cazuri, scazi comisionul și costul aprobat din cei 800 lei rămași. Cere ca oferta să precizeze dacă baza include abonamentele, reînnoirile și cumpărăturile individuale, precum și modul în care sunt tratate rambursările.",
          ],
          table: {
            caption: "Două calcule ipotetice pentru aceeași lună",
            columns: ["Calcul", "Pe brut", "După deduceri"],
            rows: [
              ["Bază de calcul", "1.000 lei", "800 lei"],
              ["Comision de 10%", "100 lei", "80 lei"],
              ["Cheltuială aprobată", "40 lei", "40 lei"],
              ["Cost total", "140 lei", "120 lei"],
              [
                "Sumă rămasă înainte de taxe și alte costuri",
                "660 lei",
                "680 lei",
              ],
            ],
          },
        },
        {
          heading: "Separă serviciile incluse de costurile suplimentare",
          paragraphs: [
            "Planificarea nu înseamnă automat filmare, editare, publicare ori gestionarea mesajelor. Cere o listă a activităților incluse și procedura pentru cele suplimentare. Dacă apar instrumente sau colaboratori externi, clarifică cine îi alege, cine plătește și cine poate opri folosirea lor. Nu considera aceste costuri incluse fără confirmare.",
            "Discută ce se întâmplă dacă adaugi un format, modifici calendarul sau soliciți mai multe revizii. O schimbare trebuie să poată fi descrisă și evaluată înainte de execuție. Cere să știi când este necesară o nouă aprobare și când se modifică suma. Astfel, poți distinge o clarificare de o sarcină nouă.",
          ],
        },
        {
          heading: "Verifică facturile și calculul plăților",
          paragraphs: [
            "Clarifică termenele, moneda, documentele și modalitatea de plată propuse de părți. Întreabă cine primește banii și ce legătură are plata cu etapa convenită. Dacă suma depinde de date variabile, cere modul de verificare și corectare a diferențelor. Această explicație privește transparența, nu confirmă un anumit model comercial.",
            "Dacă oferta e în valută și vei plăti în lei, cere să fie menționate cursul folosit, data lui și cine suportă costul transferului. Pe factură sau în decont, caută perioada, baza de calcul și cheltuielile aprobate. Pentru o rambursare apărută după închiderea lunii, întreabă în ce decont vei vedea corecția comisionului.",
            "Păstrează propunerea, modificările acceptate și propriile evidențe de plată. Verifică cum sunt consemnate rezultatele livrate și eventualele observații. Aspectele fiscale și documentele necesare pot depinde de situația ta; discută cu un contabil local sau alt specialist potrivit. Nu trata o afirmație generală dintr-o prezentare comercială drept răspuns fiscal personalizat.",
          ],
        },
        {
          heading: "Verifică plățile finale și anularea",
          paragraphs: [
            "Înainte să începi, află ce se plătește la încheiere: rezultate convenite, sarcini neterminate sau alte obligații menționate explicit. Cere explicarea legăturii dintre notificare și calculul final. Nu presupune anulare gratuită ori o durată minimă fără să citești condițiile. O promisiune verbală nu clarifică singură formularea unei obligații scrise.",
            "Întreabă cum semnalezi că un rezultat nu corespunde sarcinii agreate și cum se consemnează soluția. Plata nu înlocuiește claritatea despre materiale, acces și predarea rezultatelor. Dacă suma sau condițiile rămân neclare, cere o explicație aplicată propunerii tale ori consultanță independentă înainte să decizi. Nu baza decizia pe un venit viitor presupus.",
          ],
        },
        {
          heading: "Compară suma fixă, comisionul și plata mixtă",
          paragraphs: [
            "Păstrează cei 800 lei rămași după deduceri, aceleași servicii și cheltuiala aprobată de 40 lei. În oferta mixtă, comisionul de 5% din 800 lei este de 40 lei și se adaugă la suma fixă de 50 lei. Costul total include și instrumentul extern, iar ultima coloană arată ce rămâne înainte de taxe și alte costuri.",
            "Dacă într-o altă lună ipotetică rămân 400 lei după deduceri, păstrează aceleași servicii, condiții și cheltuiala de 40 lei. Îți rămân 240 lei cu suma fixă, 320 lei cu comisionul de 10% și 290 lei cu plata mixtă. Într-o ofertă reală, verifică dacă partea fixă rămâne aceeași și dacă există un prag de la care se aplică procentul. Onlytop Agency stabilește serviciile și condițiile de plată în propunerea scrisă.",
          ],
          table: {
            caption: "Trei modele ipotetice pentru aceleași servicii",
            columns: ["Model de plată", "Cost total", "Sumă rămasă"],
            rows: [
              ["Sumă fixă de 120 lei", "160 lei", "640 lei"],
              ["10% din 800 lei", "120 lei", "680 lei"],
              ["50 lei plus 5% din 800 lei", "130 lei", "670 lei"],
            ],
          },
        },
        {
          heading: "Fișă de comparare a două oferte",
          paragraphs: [
            "Copiază tabelul și completează-l pentru aceleași servicii, aceeași perioadă și aceeași monedă. Notează separat o rambursare dintr-o lună anterioară și corecția comisionului, dacă apar în decontul curent. Scade costul total din suma creditată și verifică dacă vreo cheltuială a fost deja dedusă.",
          ],
          table: {
            caption: "Fișă pentru două oferte de agenție",
            columns: ["Ce notezi", "Oferta A", "Oferta B"],
            rows: [
              ["Perioadă, monedă și curs folosit", "", ""],
              ["Sumă creditată înainte de costurile agenției", "", ""],
              ["Sumă fixă, bază și comision calculat", "", ""],
              ["Cheltuieli aprobate", "", ""],
              ["Rambursări reportate și corecții", "", ""],
              ["Cost total", "", ""],
              ["Sumă rămasă înainte de taxe și alte costuri", "", ""],
            ],
          },
        },
      ],
      checklist: [
        "Identifică modelul și baza exactă a calculului.",
        "Compară suma cu rezultatele, reviziile și contribuția ta.",
        "Separă cheltuielile suplimentare și aprobarea lor.",
        "Clarifică plățile, documentele și verificarea diferențelor.",
        "Citește calculul final și condițiile de încheiere.",
      ],
      relatedServices: ["operations", "content"],
      relatedGuides: ["contracts", "choose-agency"],
    },
    {
      id: "contracts",
      title: "Contractul cu o agenție OnlyFans: ce să verifici",
      description:
        "O lectură practică a serviciilor, aprobărilor, accesului și încheierii înainte să accepți o colaborare.",
      lead: "O înțelegere scrisă trebuie să ajute părțile să înțeleagă aceeași muncă. Nu devine clară doar prin titlu sau numărul de pagini. Verifică sarcinile, drepturile și schimbările înainte de decizie. Acest material nu interpretează legislația română sau a altei țări și nu înlocuiește consultanța juridică.",
      sections: [
        {
          heading: "Identifică părțile și serviciile convenite",
          paragraphs: [
            "Află cu cine închei înțelegerea și cine răspunde pentru serviciile propuse. Numele site-ului, profilul social și partea din contract nu înseamnă neapărat același lucru. Cere explicarea relației dintre ele și a contactului de lucru. Nu deduce existența unui birou local doar din numele țării de pe pagină.",
            "Descrierea trebuie să separe recomandarea de execuție. Pregătirea unui calendar nu stabilește automat cine filmează, editează sau publică. Fiecare activitate are nevoie de un rezultat, o parte responsabilă și contribuția necesară de la creator. Compară lista scrisă cu discuția inițială și cere completarea diferențelor înainte de acceptare.",
          ],
        },
        {
          heading: "Fă aprobările și modificările ușor de urmărit",
          paragraphs: [
            "Clarifică modul în care verifici idei, texte și materiale, precum și ce înseamnă aprobarea finală. Discută termenele de răspuns și efectul întârzierilor, fără să le lași presupunerilor. Limitele creative trebuie descrise suficient de concret încât să poată ghida pregătirea unei postări, nu doar să apară ca o declarație generală.",
            "Cere procedura pentru modificarea planului, aprobarea sarcinilor suplimentare și actualizarea costului. Păstrează versiunea verificată și lista clarificărilor acceptate. Asigură-te că explicațiile primite apar și în textul final. Dacă discuția și documentul spun lucruri diferite, cere rezolvarea diferenței. Nu stabili singur valoarea juridică a unui mesaj când există o neînțelegere.",
          ],
        },
        {
          heading: "Separă accesul, materialele și răspunderea",
          paragraphs: [
            "Verifică ce se spune despre cont, permisiuni, materiale create și utilizarea lor ulterioară. Dreptul de a pregăti un brief nu înseamnă automat dreptul de a publica ori de a expune fotografii în portofoliul agenției. Dacă pot participa alte persoane, clarifică rolurile, accesul lor la date și responsabilitatea pentru activitate.",
            "Citește separat cerințele privind informațiile furnizate. Află scopul colectării, destinatarii, păstrarea și locul unde poți adresa întrebări. Nu trimite parole sau acte doar pentru o prezentare generală a serviciilor. Metodele concrete de lucru cu un cont trebuie verificate față de posibilitățile și regulile actuale ale platformei, nu deduse din acest ghid.",
          ],
        },
        {
          heading: "Verifică încheierea colaborării și plățile finale",
          paragraphs: [
            "Înainte de începere, trebuie să înțelegi notificarea, sarcinile neterminate, plățile finale, predarea materialelor și retragerea accesului. Verifică dacă punctele din document sunt consecvente. Cere un exemplu simplu despre încheiere în serviciile propuse pentru tine. Nu inventa un termen care nu apare în înțelegere și nu presupune că toate sarcinile dispar automat.",
            "Răspunderea, soluționarea neînțelegerilor și relațiile dintre părți din țări diferite pot necesita analiză individuală. Cere unui consilier juridic local să explice clauzele neclare și aplicabilitatea lor. Nu accepta un text pe care nu îl poți lega de organizarea reală a muncii sau de responsabilitățile discutate. O verificare informată precedă decizia, nu o înlocuiește.",
          ],
        },
      ],
      checklist: [
        "Verifică partea din contract și lista sarcinilor.",
        "Clarifică cine creează, verifică și aprobă materialele.",
        "Citește condițiile privind contul, conținutul și permisiunile.",
        "Stabilește schimbările, plata și predarea la încheiere.",
        "Cere sprijin independent pentru clauzele pe care nu le înțelegi.",
      ],
      relatedServices: ["operations", "strategy"],
      relatedGuides: ["account-ownership", "fees"],
    },
    {
      id: "account-ownership",
      title: "Controlul contului OnlyFans și accesul colaboratorilor",
      description:
        "Cum discuți proprietatea, aprobarea conținutului, permisiunile și retragerea accesului înainte de colaborare.",
      lead: "Sprijinul unei agenții nu trebuie să lase neclar cine decide asupra contului tău. Proprietatea, permisiunile de lucru și aprobarea conținutului sunt întrebări diferite. Discută-le separat, chiar dacă serviciul se numește management complet. Ghidul pregătește întrebări practice, fără să stabilească metode tehnice sau reguli ale platformei.",
      sections: [
        {
          heading: "Separă controlul de efectuarea unei sarcini",
          paragraphs: [
            "Notează ce rămâne la tine: contul, limitele creative, deciziile despre publicare și posibilitatea de a verifica munca agreată. Cere explicația modului în care aceste principii apar în propunere. O asigurare generală că totul îți aparține nu înlocuiește un exemplu concret despre cum se ia o decizie în activitatea obișnuită.",
            "Distinge pregătirea unei idei de verificare, publicare și conversațiile cu abonații. Planificarea nu cere automat transferarea tuturor acestor activități. Dacă este propusă execuție suplimentară, clarifică întâi scopul, persoana responsabilă și limitele. Nu presupune că o metodă de delegare este disponibilă sau potrivită fără verificarea posibilităților actuale ale platformei.",
          ],
        },
        {
          heading: "Leagă fiecare permisiune de o nevoie reală",
          paragraphs: [
            "Pentru fiecare sarcină convenită, identifică informația sau permisiunea necesară. Întreabă cine primește acces și dacă pot fi implicați alți colaboratori. Nu trimite parola, coduri de autentificare sau documente printr-un formular inițial. Mai întâi trebuie să înțelegi metoda, responsabilitatea și modul în care accesul poate fi retras.",
            "O listă utilă arată scopul fiecărei permisiuni, responsabilul și momentul de revizuire. Nu este o instrucțiune tehnică de configurare: mecanismele concrete trebuie verificate separat. Dacă se schimbă persoana care lucrează, cere clarificarea noului rol și a accesului necesar. O înțelegere cu o persoană nu explică automat cine mai poate vedea materialele.",
          ],
        },
        {
          heading: "Păstrează aprobarea conținutului clară",
          paragraphs: [
            "Definește ce materiale verifici și cum se consemnează decizia. Limitele pot privi teme, locații, nume și moduri de comunicare, nu doar stilul general. De exemplu, o limită privind locuința trebuie transformată într-o verificare a fundalului, textului și detaliilor de localizare înainte de aprobare. Exemplul explică un proces, nu un serviciu deja executat.",
            "Discută ce se întâmplă dacă ceri corecturi, răspunzi mai târziu sau un material ridică semne de întrebare. Nu lăsa aceste situații unor presupuneri automate. Aprobarea unei postări nu trebuie să facă neclară procedura pentru următoarele materiale. Folosirea fotografiilor tale în prezentarea comercială a altcuiva merită, de asemenea, o clarificare separată.",
          ],
        },
        {
          heading: "Pregătește verificarea și retragerea accesului",
          paragraphs: [
            "Propunerea trebuie să explice cum verifici activitatea și cum semnalezi o neconcordanță. Stabilește cui adresezi întrebările și cum se înregistrează răspunsurile. Întreabă ce se întâmplă dacă bănuiești un acces prea larg. Acest ghid nu definește o procedură de incident și nu înlocuiește instrucțiunile actuale ale platformei.",
            "Înainte să începi, discută predarea planurilor, materialelor, deciziilor și listei permisiunilor de retras la încheiere. Clarifică termenele și persoanele responsabile, fără să presupui o procedură universală. Dacă drepturile asupra contului ori conținutului sau răspunderea sunt neclare, cere verificarea unui consilier local potrivit înainte de acordarea accesului.",
          ],
        },
      ],
      checklist: [
        "Notează controlul contului și aprobarea finală.",
        "Leagă fiecare permisiune de o sarcină concretă.",
        "Clarifică destinatarii datelor și colaboratorii implicați.",
        "Stabilește procedura pentru corecturi și dezacorduri.",
        "Agreează predarea și retragerea accesului înainte de lucru.",
      ],
      relatedServices: ["operations", "community"],
      relatedGuides: ["contracts", "choose-agency"],
    },
    {
      id: "starting-out",
      title: "Cum începi să îți planifici activitatea pe OnlyFans",
      description:
        "Pregătește obiectivele, ideile de conținut și întrebările despre sprijin, fără a presupune venituri sau rezultate rapide.",
      lead: "La început nu trebuie să ai un portofoliu mare ori toate răspunsurile pregătite. Pentru creatoare și creatori, un punct de pornire util este claritatea despre limite, timp și oferta abonamentului. Planificarea face următorul pas mai concret, dar nu garantează interes, abonați sau venituri.",
      sections: [
        {
          heading: "Definește obiectivul, timpul și limitele personale",
          paragraphs: [
            "Explică ce conținut vrei să creezi și ce ar trebui oamenii să înțeleagă despre abonament. Nu începe cu imaginea altcuiva sau cu o promisiune de materiale zilnice dacă nu îți cunoști ritmul. Ia în calcul pregătirea, verificarea, organizarea fișierelor și odihna, nu doar timpul petrecut în fața camerei.",
            "Notează temele, formatele și informațiile personale pe care nu vrei să le expui. Gândește limitele conversațiilor și situațiile în care ai nevoie de pauză. Aceste repere ajută planul să respecte felul tău de lucru. Nu le abandona doar pentru că un exemplu publicitar pare convingător sau sugerează că altcineva lucrează altfel.",
          ],
        },
        {
          heading: "Pregătește o descriere și un prim plan de conținut",
          paragraphs: [
            "Încearcă să explici oferta abonamentului în câteva propoziții: cui se adresează, ce formate sunt posibile și ce nu trebuie așteptat. Separă conținutul public, prin care oamenii te descoperă, de materialele pentru abonați. Evită promisiuni de disponibilitate sau rezultate pe care nu le poți susține prin organizarea actuală a activității.",
            "Alege câteva teme și notează pentru fiecare ideea, materialele necesare și decizia de luat înainte de publicare. Calendarul poate începe ca o ciornă pe care o revizuiești după experiența practică. Un model de plan este un instrument educativ, nu o dovadă că un anumit format va deveni popular sau va aduce venit.",
          ],
        },
        {
          heading: "Identifică sprijinul care rezolvă o problemă concretă",
          paragraphs: [
            "Dacă direcția este neclară, poate fi utilă o analiză de poziționare. Dacă ai idei, dar nu o succesiune de lucru, întrebarea poate privi briefurile și calendarul. Dacă sarcinile repetitive se încurcă, ai nevoie de responsabilități explicite. Numește problema înainte de alegerea unui pachet mare sau a unei colaborări de durată.",
            "Sprijinul de planificare nu este automat filmare, editare, publicare sau răspuns la mesaje. Întreabă ce documente ar pregăti agenția și ce contribuție rămâne la tine. Cere un exemplu etichetat corect ca real sau ilustrativ. Fotografiile și cuvintele comerciale nu sunt suficiente pentru a stabili potrivirea serviciului cu nevoia ta.",
          ],
        },
        {
          heading: "Verifică oferta înainte să accepți",
          paragraphs: [
            "O primă discuție poate porni de la un rezumat al obiectivelor, materialelor și întrebărilor. Nu trimite parole sau acte ca să primești o explicație generală. Dacă analizezi un contract, verifică plata, drepturile asupra materialelor, accesul și încheierea. Completarea unei cereri nu înseamnă acceptarea sau începerea administrării contului.",
            "Statutul personal, evidența veniturilor și obligațiile juridice pot necesita consultanță locală individuală. Ghidul nu stabilește reguli naționale ori cerințe ale platformei. Consultă sursele oficiale actuale și adresează specialistului întrebări despre situația ta. Păstrează posibilitatea de a schimba ritmul sau formatul dacă experiența practică arată că planul nu este potrivit.",
          ],
        },
        {
          heading: "Fișă de planificare: oferta și prezentarea profilului",
          paragraphs: [
            "Acesta este un exemplu de planificare pentru propriul proiect, nu un proces real de lucru al Onlytop Agency ori un rezultat al unui client. Leagă promisiunea abonamentului de ceea ce poate înțelege o persoană adultă când îți vede profilul, fără să copiezi identitatea altei creatoare.",
            "Păstrează prima versiune ca schiță și verifică dacă oferta încape în timpul disponibil. Citește prezentarea cu ochii unei persoane care nu te cunoaște. Revizuiește fișa când se schimbă ritmul sau limitele, înainte să transformi o idee într-o promisiune publică.",
          ],
          bullets: [
            "Public adult: descrie interesele comune și motivul pentru care oferta ar putea fi utilă; nu ai nevoie de nume sau date personale.",
            "Temă și voce: scrie ideea centrală într-o propoziție și alege câteva direcții originale de conținut.",
            "Valoare inclusă: notează formatele abonamentului și separă orice cumpărătură suplimentară de accesul deja promis.",
            "Ritm realist: rezervă timp pentru pregătire, creare, verificare și odihnă; stabilește frecvența provizorie și data reevaluării.",
            "Limite: scrie ce teme, interacțiuni și informații personale excluzi, inclusiv detaliile pe care decorul nu trebuie să le dezvăluie.",
            "Profil: propune un nume, o descriere și o imagine coerente cu oferta; verifică drepturile și condițiile actuale înainte de publicare.",
          ],
        },
      ],
      checklist: [
        "Descrie oferta și timpul disponibil pentru pregătire.",
        "Notează limitele și informațiile pe care nu le publici.",
        "Pregătește câteva teme și o succesiune de materiale.",
        "Formulează o problemă concretă pentru sprijin extern.",
        "Verifică propunerea și consultațiile profesionale necesare.",
      ],
      relatedServices: ["strategy", "content"],
      relatedGuides: ["choose-agency", "fees"],
    },
  ],
  servicePages: [
    {
      id: "strategy",
      title: "Brand și strategie pentru creatori OnlyFans",
      description:
        "Planificarea poziționării, ofertei abonamentului și priorităților, fără garanții de creștere sau administrare automată.",
      lead: "Strategia te ajută să explici ce creezi, pentru cine și în ce limite. Este o muncă de clarificare a direcției și deciziilor, nu o identitate împrumutată ori o promisiune de rezultat comercial.",
      sections: [
        {
          heading: "Stabilește prioritățile brandului",
          paragraphs: [
            "Acest sprijin poate fi relevant dacă descrierea abonamentului, temele prioritare sau tonul comunicării sunt neclare. Punctul de pornire poate fi profilul existent și obiectivele tale. Separă formatele pe care vrei să le încerci de promisiunile pe care nu le poți susține. Limitele personale fac parte din datele de lucru, nu sunt un detaliu secundar.",
          ],
        },
        {
          heading: "Ce materiale primești",
          paragraphs: [
            "Rezultatul poate include note despre public, o formulare a ofertei și o ordine a următorilor pași. Formatul și materialele necesare depind de sarcina agreată. Un document ilustrativ arată structura, fără să confirme un proiect pentru client sau cererea viitoare. Cere să înțelegi cum se folosește fiecare recomandare când pregătești efectiv conținutul.",
          ],
        },
        {
          heading: "Cum revizuim recomandările",
          paragraphs: [
            "Compară direcția propusă cu timpul, resursele și felul tău de comunicare. Semnalează formulările neclare ori nepotrivite și stabilește corecturile. O prioritate trebuie să fie suficient de concretă încât să știi ce decizie urmează. Revizuirea ulterioară, responsabilitățile și plata se discută înainte de lucru; pagina nu stabilește o frecvență sau un tarif de pachet.",
            "Ca verificare practică, încearcă să explici abonamentul folosind notele propuse. Dacă explicația promite mai mult decât poți oferi, cere ajustarea ei înainte de utilizare. Direcția trebuie să rămână recognoscibilă pentru tine, nu doar să sune convingător într-o prezentare.",
          ],
        },
      ],
      outputs: [
        "Note despre public, poziționare și tonul comunicării.",
        "O propunere de descriere a profilului și abonamentului.",
        "Priorități cu acțiuni următoare explicate concret.",
      ],
      creatorRole: [
        "Prezintă obiectivele, materialele disponibile și limitele personale.",
        "Verifică dacă formulările corespund conținutului tău real.",
        "Decide direcția finală și aprobă corecturile necesare.",
      ],
      executionBoundary:
        "Planificarea strategiei nu include automat rescrierea tuturor materialelor, publicarea, bugete de promovare sau administrarea contului. Orice execuție suplimentară, termen și acces trebuie precizate în serviciile agreate înainte de începere.",
      relatedGuides: ["choose-agency", "starting-out"],
    },
    {
      id: "content",
      title: "Planificare de conținut OnlyFans și briefuri",
      description:
        "Teme, briefuri și o propunere de calendar, cu limitele și aprobările tale stabilite înainte de execuție.",
      lead: "Un plan de conținut leagă ideea de pregătirea materialului și de decizia de publicare. Sprijinul organizează această succesiune în funcție de timpul tău, fără să înlocuiască participarea creatorului sau să garanteze rezultatul unei postări.",
      sections: [
        {
          heading: "De la materialele disponibile la teme",
          paragraphs: [
            "Începe cu ideile, formatele și timpul real pentru pregătire. Este util să separi materialele publice, prin care oamenii descoperă profilul, de conținutul abonamentului. Planul trebuie să arate scopul fiecărei teme, fișierele necesare și limitele de respectat. O listă de titluri nu explică singură munca pe care o presupune realizarea materialelor.",
          ],
        },
        {
          heading: "Brief și calendar ca documente de lucru",
          paragraphs: [
            "Un brief poate descrie ideea, formatul, materialele de pornire și verificările pentru aprobare. Ciorna calendarului arată succesiunea și responsabilitățile, fără să însemne publicare automată. Stabilește cantitatea, formatul documentelor și modul de revizuire. Modelul educativ explică structura; nu este dovada unui proiect pentru client sau o prognoză de câștig.",
          ],
        },
        {
          heading: "Cum aprobi materialele și modificările",
          paragraphs: [
            "Tu verifici dacă ideile respectă vocea și limitele tale. Dacă se schimbă timpul, materialele sau prioritățile, planul trebuie revizuit. Clarifică dinainte corecturile incluse și aprobarea sarcinilor suplimentare. Nu lăsa neclar cine pregătește fișierele, cine verifică materialul final și cine poate decide că o postare este gata pentru publicare.",
            "Verifică planul pe un material concret: identifică ideea, fișierele lipsă și decizia de aprobare. Dacă nu poți urma pașii fără explicații suplimentare, cere completarea documentului. Un document util face pregătirea mai clară, fără să presupună că ai deja resursele necesare.",
          ],
        },
      ],
      outputs: [
        "Teme și propuneri de formate recurente.",
        "Briefuri cu materiale necesare și verificări înainte de aprobare.",
        "O ciornă de calendar cu succesiune și responsabilități.",
      ],
      creatorRole: [
        "Oferă idei, formate potrivite și materialele disponibile.",
        "Marchează limitele personale și informațiile care nu se publică.",
        "Verifică planul și păstrează aprobarea finală.",
      ],
      executionBoundary:
        "Filmarea, editarea, realizarea fișierelor și publicarea nu sunt incluse automat. Dacă sunt propuse separat, responsabilitățile, plata și accesul necesar trebuie menționate explicit în serviciile agreate.",
      relatedGuides: ["starting-out", "contracts"],
    },
    {
      id: "community",
      title: "Planificarea experienței abonaților OnlyFans",
      description:
        "Priorități de descoperire, formate recurente și limite de comunicare, fără gestionarea automată a conversațiilor.",
      lead: "Planul experienței abonaților explică felul în care oamenii descoperă conținutul și ce pot aștepta de la abonament. Sprijinul privește organizarea ofertei și a comunicării, nu garanții de retenție ori răspunsuri zilnice la mesaje.",
      sections: [
        {
          heading: "Compară așteptările cu oferta reală",
          paragraphs: [
            "Clarifică ce prezinți public, ce formate pregătești pentru abonați și cum sunt explicate în profil. Nu promite disponibilitate permanentă sau materiale pentru care nu ai timp. În planificare poți identifica întrebările frecvente și punctele unde prezentarea abonamentului este ambiguă. Obiectivul este o explicație consecventă cu ceea ce alegi să oferi.",
          ],
        },
        {
          heading: "Planifică începutul abonamentului și formatele recurente",
          paragraphs: [
            "Rezultatele posibile includ priorități pentru descoperire, idei pentru abonații noi și serii recurente. Acestea trebuie să respecte vocea și materialele tale disponibile. Formatul planului și revizuirea se stabilesc separat. Un exemplu ilustrativ nu dovedește o campanie anterioară, creșterea publicului sau un comportament garantat al viitorilor abonați.",
          ],
        },
        {
          heading: "Definește limitele conversațiilor",
          paragraphs: [
            "Regulile de lucru pot explica tonul, solicitările nepotrivite și situațiile care trebuie aduse la tine. Clarifică cine răspunde și cine decide când o întrebare depășește limitele convenite. Recomandările nu trebuie confundate cu permisiunea dată altei persoane de a vorbi în numele tău. Accesul și aprobarea sunt părți distincte ale organizării.",
            "Poți verifica regulile folosind o întrebare ipotetică, fără date reale despre abonați. Cere să fie clar ce se poate explica, ce se transmite creatorului și unde conversația se oprește. Exemplul testează utilitatea instrucțiunilor, fără să stabilească o politică universală pentru toate situațiile.",
          ],
        },
      ],
      outputs: [
        "Priorități pentru canalele de descoperire a conținutului.",
        "Idei pentru începutul abonamentului și formate recurente.",
        "Note despre ton, limite și transmiterea situațiilor dificile.",
      ],
      creatorRole: [
        "Explică oferta reală a abonamentului și disponibilitatea ta.",
        "Indică subiectele și modurile de comunicare neacceptate.",
        "Verifică regulile propuse și aprobă schimbările.",
      ],
      executionBoundary:
        "Planificarea nu include automat răspunsuri, conversații private, moderare sau campanii publicitare. Execuția necesită o înțelegere separată despre sarcini, permisiuni și responsabili. Nu sunt garantate venituri sau rezultate de audiență.",
      relatedGuides: ["paid-subscribers", "account-ownership", "contracts"],
    },
    {
      id: "operations",
      title: "Organizarea activității și a responsabilităților",
      description:
        "Planificarea sarcinilor recurente, permisiunilor și revizuirilor pentru o colaborare ușor de urmărit.",
      lead: "Sprijinul de organizare este util când sarcinile există, dar persoanele responsabile și deciziile sunt neclare. Scopul este descrierea muncii și a contribuțiilor, fără transferarea implicită a controlului asupra contului sau a finanțelor.",
      sections: [
        {
          heading: "Organizează sarcinile obișnuite",
          paragraphs: [
            "Listează pregătirea ideilor, materialelor, aprobărilor și revizuirilor. Pentru fiecare sarcină, notează rezultatul, responsabilul și informațiile necesare. Arată dependențele: un pas poate necesita întâi decizia ta. Harta trebuie să țină cont de timpul real al părților, nu doar de un ritm dorit de publicare sau de o listă lungă de activități.",
          ],
        },
        {
          heading: "Leagă permisiunile de sarcini",
          paragraphs: [
            "Lista accesului trebuie să explice scopul fiecărei permisiuni și partea responsabilă. Nu este o instrucțiune tehnică sau confirmarea că orice delegare este permisă. Posibilitățile actuale ale platformei se verifică separat. Îți păstrezi contul și aprobarea conținutului; nu trimite parole, coduri de autentificare sau documente prin formularul de prezentare.",
          ],
        },
        {
          heading: "Consemnează revizuirile și următoarele decizii",
          paragraphs: [
            "Notele de revizuire separă sarcinile încheiate, întrebările amânate și schimbările acceptate. Stabilește formatul, discutarea neconcordanțelor și actualizarea costului înainte de lucru. La încheiere, trebuie să fie clar ce materiale se predau și ce acces se retrage. Termenele, plățile și obligațiile ulterioare depind de înțelegerea scrisă, nu sunt stabilite de această pagină.",
            "Testează harta pe o sarcină recurentă: verifică intrarea, responsabilul, aprobarea și rezultatul. Dacă două persoane presupun că cealaltă decide, clarifică acel punct înainte de începere. O hartă utilă ajută la întrebări concrete, fără să promită eliminarea tuturor întârzierilor sau neînțelegerilor.",
          ],
        },
      ],
      outputs: [
        "O hartă a sarcinilor, rezultatelor și responsabililor.",
        "O listă de permisiuni cu scop și revizuire.",
        "Note despre decizii și acțiunile următoare agreate.",
      ],
      creatorRole: [
        "Descrie procesele existente și timpul disponibil.",
        "Verifică distribuirea sarcinilor și necesitatea permisiunilor.",
        "Aprobă deciziile, modificările și modul de încheiere.",
      ],
      executionBoundary:
        "Serviciul descrie organizarea muncii. Nu include automat administrarea contului, consultanță contabilă ori juridică, editare sau publicare. Execuția suplimentară există numai dacă este menționată explicit în serviciile convenite.",
      relatedGuides: ["fees", "contracts", "account-ownership"],
    },
  ],
} satisfies AgencyEditorial;
