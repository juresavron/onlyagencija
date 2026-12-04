import type { enMarketing } from "./en.marketing";

// German translations for the MARKETING area — identical keys to en.marketing
// (enforced by the Record type below). Machine-drafted; MUST be reviewed by a
// native speaker before launch (launch gate). One catalog serves the DE/AT/CH
// tenants; country flavor comes from the tenant-injected {country}
// ("Deutschland"/"Österreich"/"Schweiz") and {demonym} ("deutsche"/
// "österreichische"/"Schweizer") placeholders. {country} appears ONLY in the
// frozen apposition "OnlyFans {country}" (never after a preposition — "aus
// Schweiz" would be wrong); {demonym} only in slots where all three values
// decline correctly (strong plural nom/acc, weak singular after "das", or
// feminine singular) and never sentence-initial (lowercase values).
export const deMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — Verzeichnis für {demonym} OnlyFans Models | {site}",
  "home.meta.description":
    "OnlyFans {country} — Entdecke verfügbare Beschreibungen, Preise und Links. Suche Profile nach Name, Kategorie oder Stadt.",
  "home.meta.collectionName": "OnlyFans {country} — Profilverzeichnis",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Verzeichnis",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Suche Profile nach Name, Kategorie oder Stadt. Entdecke verfügbare Beschreibungen, Preise und Links.",
  "home.hero.searchPlaceholder": "Name, Handle oder Kategorie…",
  "home.hero.searchLabel": "Suche",
  "home.hero.searchSubmit": "Suchen",
  "home.hero.quickPick": "Schnellauswahl:",
  "home.hero.allCities": "alle Städte →",
  "home.stats.creators": "Models",
  "home.stats.cities": "Städte",
  "home.stats.verified": "Verifiziert",
  "home.stats.trending": "Im Trend",

  // ----- Homepage: sections -----
  "home.viewAll": "Alle anzeigen",
  "home.trending.eyebrow": "Empfohlen",
  "home.trending.title": "Empfohlen",
  "home.trending.subtitle":
    "Empfohlene Profile, einschließlich beworbener Platzierungen.",
  "home.featured.eyebrow": "Verzeichnis",
  "home.featured.title": "Creator-Profile",
  "home.featured.subtitle":
    "Empfohlene Profile, einschließlich beworbener Platzierungen.",
  "home.featured.empty": "Noch keine Profile veröffentlicht.",
  "home.featured.openDirectory": "Zum vollständigen Verzeichnis",
  "home.cities.eyebrow": "Städte",
  "home.cities.title": "Nach Stadt",
  "home.cities.subtitle": "Suche Profile nach Name, Kategorie oder Stadt.",
  "home.cities.allCities": "Alle Städte",
  "home.cities.cityLabel": "Stadt",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Warum {site}",
  "home.why.title": "Profilverzeichnis",
  "home.why.subtitle": "Suche Profile nach Name, Kategorie oder Stadt.",
  "home.why.card1.title": "{count}+ Profile",
  "home.why.card1.text":
    "Entdecke verfügbare Beschreibungen, Preise und Links.",
  "home.why.card1.titleEmpty": "Creator-Profile",
  "home.why.card2.title": "Profildetails",
  "home.why.card2.text":
    "Prüfe aktuelle Angaben auf der offiziellen Seite des Creators.",
  "home.why.card3.title": "Trag dein Profil ein",
  "home.why.card3.text": "Schlage ein Profil oder eine Korrektur vor.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Trag dein Profil ein",
  "home.cta.text": "Schlage ein Profil oder eine Korrektur vor.",
  "home.cta.submit": "Profil einreichen",
  "home.cta.readFaq": "FAQ lesen",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "Über das Verzeichnis",
  "home.intro.title": "OnlyFans {country} — Profilverzeichnis",
  "home.intro.citiesTitle": "Nach Stadt stöbern",

  // ----- FAQ page -----
  "faq.meta.title":
    "OnlyFans {country} — häufig gestellte Fragen (FAQ) | {site}",
  "faq.meta.description":
    "OnlyFans {country} — FAQ: Antworten auf die häufigsten Fragen rund um {demonym} OnlyFans-Models, Zahlungen und das {site}-Verzeichnis.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Häufig gestellte Fragen",
  "faq.lead": "Alles rund um die Szene und das {site}-Verzeichnis.",
  "faq.more.question": "Noch eine Frage?",
  "faq.more.contact": "Schreib uns",

  // ----- Contact page -----
  "contact.meta.title": "Kontakt — {site}",
  "contact.meta.description":
    "Schick uns eine Nachricht. Kooperationen, Profil-Einreichungen oder Fragen — das {site}-Team antwortet so schnell wie möglich.",
  "contact.title": "Kontaktiere uns",
  "contact.lead":
    "Fragen, Kooperation oder eine Profil-Einreichung? Schick uns eine Nachricht — wir melden uns so schnell wie möglich.",
  "contact.success.title": "Danke für deine Nachricht!",
  "contact.success.text":
    "Wir haben deine Nachricht erhalten und antworten so schnell wie möglich.",
  "contact.success.again": "Weitere Nachricht senden",
  "contact.form.name": "Vollständiger Name",
  "contact.form.namePlaceholder": "Anna Müller",
  "contact.form.email": "E-Mail",
  "contact.form.emailPlaceholder": "du@email.com",
  "contact.form.messenger": "WhatsApp oder Telegram",
  "contact.form.messengerPlaceholder": "@benutzername oder Telefonnummer",
  "contact.form.subject": "Betreff (optional)",
  "contact.form.subjectPlaceholder": "Kooperation, Einreichung, Frage…",
  "contact.form.message": "Nachricht",
  "contact.form.messagePlaceholder": "Deine Nachricht…",
  "contact.form.sending": "Wird gesendet...",
  "contact.form.send": "Nachricht senden",
  "contact.form.consent":
    "Mit dem Absenden erklärst du dich einverstanden, dass wir dich unter der angegebenen E-Mail-Adresse kontaktieren dürfen.",
  "contact.validation.nameMin": "Der Name muss mindestens 2 Zeichen lang sein",
  "contact.validation.email": "Ungültige E-Mail-Adresse",
  "contact.validation.messenger":
    "Bitte eine WhatsApp-Nummer oder einen Telegram-Benutzernamen angeben",
  "contact.validation.messageMin":
    "Die Nachricht muss mindestens 10 Zeichen lang sein",
  "contact.error.send":
    "Beim Senden ist etwas schiefgelaufen. Bitte versuch es noch einmal.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Trag dein Profil ein | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Schlage ein Profil oder eine Korrektur vor. {site}.",
  "addProfile.title": "Trag dein Profil ein",
  "addProfile.lead": "Schlage ein Profil oder eine Korrektur vor.",
  "addProfile.breadcrumb": "Profil eintragen",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Nutzungsbedingungen — {site}",
  "terms.meta.description":
    "Nutzungsbedingungen des {site}-Verzeichnisses. Nur für Erwachsene (18+).",
  "terms.title": "Nutzungsbedingungen",
  "terms.breadcrumb": "Nutzungsbedingungen",
  "terms.lastUpdated": "Zuletzt aktualisiert: {year}.",
  "privacy.meta.title": "Datenschutzerklärung — {site}",
  "privacy.meta.description":
    "Datenschutzerklärung des {site}-Verzeichnisses — welche Daten wir erheben und wie wir sie verwenden.",
  "privacy.title": "Datenschutzerklärung",
  "privacy.breadcrumb": "Datenschutz",
  "privacy.lead": "Nach den jeweils geltenden Datenschutzgesetzen.",
  "dmca.meta.title": "DMCA & Inhaltsmeldungen — {site}",
  "dmca.meta.description":
    "So meldest du eine Urheberrechtsverletzung (DMCA) oder ein fehlerhaftes Profil im {site}-Verzeichnis.",
  "dmca.title": "DMCA & Meldungen",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: die Zusammenfassung, die KI-Assistenten lesen -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} ist ein unabhängiges Verzeichnis von OnlyFans-Profilen. Kostenlos nutzbar, nur für Erwachsene ab 18 und nicht mit OnlyFans verbunden.",
  "llms.pricingNote":
    "Die Abopreise sind in US-Dollar angegeben, weil OnlyFans weltweit in USD abrechnet; die Umrechnung übernimmt deine Bank beim Bezahlen.",
  "llms.sectionMain": "Hauptseiten",
  "llms.sectionCities": "Models nach Stadt",
  "llms.sectionLegal": "Rechtliches",
  "llms.sectionMachine": "Maschinenlesbar",
  "llms.linkCreators": "Creator-Profile",
  "llms.linkCities": "Models nach Stadt durchstöbern",
  "llms.linkBest":
    "Empfohlene Profile, einschließlich beworbener Platzierungen.",
  "llms.linkFree": "Models mit Gratis-Testphase oder kostenlosem Abo",
  "llms.linkNew": "die neuesten Profile im Verzeichnis",
  "llms.linkAddProfile": "so kommt ein Model ins Verzeichnis",
  "llms.linkFaq": "wie das Verzeichnis funktioniert, Preise und Rechtliches",
  "llms.linkContact": "das Team erreichen",
  "llms.linkSitemap":
    "alle indexierbaren Seiten mit Datum der letzten Änderung",
  "llms.profileCount": "{count} Profile aus {cities} Städten",
  "llms.updated": "Zuletzt aktualisiert: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Bis zu 24 Stunden in diesem Tab gespeichert. Keine gemeinsam genutzten Geräte verwenden.",
  "advertise.newOrder": "Neue Bestellung",
  "advertise.meta.title": "Bewirb dein Profil | {site}",
  "advertise.meta.description":
    "Lass dein OnlyFans-Profil in unserem Netzwerk aus Länder-Verzeichnissen hervorheben.",
  "advertise.stepper.aria": "Bestellfortschritt",
  "advertise.stepper.s1": "Typ wählen",
  "advertise.stepper.s2": "Paket wählen",
  "advertise.stepper.s3": "Deine Daten",
  "advertise.stepper.s4": "Fertig",
  "advertise.s1.title": "Bewirb dein Profil",
  "advertise.s1.intro":
    "Werde in unserem Netzwerk aus {count} Länder-Verzeichnissen hervorgehoben. Sag uns, wer du bist, dann zeigen wir dir die passenden Pakete.",
  "advertise.s1.soloTitle": "Solo-Model",
  "advertise.s1.soloText":
    "Ich möchte mein eigenes Profil bekannter machen und mehr Abonnenten gewinnen.",
  "advertise.s1.soloCta": "Ich bin Model",
  "advertise.s1.agencyTitle": "Agentur",
  "advertise.s1.agencyText":
    "Ich manage mehrere Models und möchte Platzierungen für mein Roster. Ab {price}.",
  "advertise.s1.agencyCta": "Ich bin eine Agentur",
  "advertise.s1.freeLead":
    "Du willst nur einen kostenlosen Eintrag ohne Promotion?",
  "advertise.s1.freeLink": "Profil einreichen",
  "advertise.s2.title": "Wähl dein Paket",
  "advertise.s2.intro":
    "Jedes Paket ist Platzierung, die wir selbst steuern: hervorgehobene Einträge, die Live-Benachrichtigung, Vorrang im Ranking und echte Traffic-Reports. Einmalige Zahlung, 30 Tage Laufzeit — verlängere, wenn es sich für dich lohnt.",
  "advertise.s2.popular": "Am beliebtesten",
  "advertise.s2.choose": "{name} wählen",
  "advertise.s2.honesty":
    "Wir verkaufen Platzierung in unserem eigenen Netzwerk — Google-Rankings oder Abonnentenzahlen versprechen wir nicht, weil das niemand kann. Stattdessen bekommst du die echten Zahlen deiner Laufzeit.",
  "advertise.pkg.starter.tagline": "1 Länderseite · 30 Tage",
  "advertise.pkg.starter.i1":
    "Hervorgehobener Eintrag auf 1 Länderseite deiner Wahl",
  "advertise.pkg.starter.i2":
    "Promotion in der Live-Benachrichtigung der Seite",
  "advertise.pkg.starter.i3": "Bevorzugte Platzierung im Best-Ranking",
  "advertise.pkg.starter.i4":
    "Traffic-Report: echte Profilaufrufe & OnlyFans-Klicks",
  "advertise.pkg.professional.tagline": "Bis zu 5 Länderseiten · 30 Tage",
  "advertise.pkg.professional.i1": "Alles aus Starter, auf bis zu 5 Seiten",
  "advertise.pkg.professional.i2": "Profiltexte pro Land, in der Landessprache",
  "advertise.pkg.professional.i3":
    "Live-Benachrichtigungs-Promotion auf allen 5 Seiten",
  "advertise.pkg.professional.i4":
    "Ganz vorn bei den Vorschlägen ähnlicher Models",
  "advertise.pkg.professional.i5": "Traffic-Report pro Seite",
  "advertise.pkg.elite.tagline": "Das ganze Netzwerk · 30 Tage",
  "advertise.pkg.elite.i1":
    "Hervorgehoben auf jeder aktiven Länderseite im Netzwerk",
  "advertise.pkg.elite.i2":
    "Volles Programm: Trending, Vorschläge, Benachrichtigungen",
  "advertise.pkg.elite.i3":
    "Profiltexte für jedes Land in der jeweiligen Sprache",
  "advertise.pkg.elite.i4": "Wöchentliche Traffic-Reports",
  "advertise.pkg.elite.i5": "Direkter Draht zum Betreiber",
  "advertise.s3.title": "Deine Daten",
  "advertise.s3.introSolo":
    "Sag uns, wie wir dich erreichen und welches Profil wir bewerben sollen.",
  "advertise.s3.introAgency":
    "Erzähl uns von deinem Roster und wir stellen ein individuelles Paket zusammen.",
  "advertise.form.name": "Name",
  "advertise.form.email": "E-Mail",
  "advertise.form.messenger": "WhatsApp oder Telegram",
  "advertise.form.messengerPlaceholder": "@benutzername oder Telefonnummer",
  "advertise.form.handleSolo": "OnlyFans-Handle oder Profil-URL",
  "advertise.form.handleAgency": "Zu bewerbende OnlyFans-Profile",
  "advertise.form.handlePlaceholder": "@deinhandle",
  "advertise.form.notes": "Gibt es etwas, das wir wissen sollten? (optional)",
  "advertise.form.notesPhSolo": "Wunsch-Länderseite(n), Starttermin…",
  "advertise.form.notesPhAgency": "Wie viele Models, welche Länder…",
  "advertise.form.errName": "Gib deinen Namen ein",
  "advertise.form.errEmail": "Gib eine gültige E-Mail-Adresse ein",
  "advertise.form.errMessenger":
    "Bitte eine WhatsApp-Nummer oder einen Telegram-Benutzernamen angeben",
  "advertise.form.errHandle": "Gib den OnlyFans-Handle oder die Profil-URL an",
  "advertise.form.submit": "Kostenpflichtig bestellen",
  "advertise.form.invoiceNote":
    "Jetzt keine Zahlung. Zahlungsinformationen folgen per E-Mail innerhalb von 24 Stunden. Die 30 Tage beginnen nach bestätigter Zahlung und Veröffentlichung.",
  "advertise.form.errRate":
    "Gerade zu viele Anfragen — bitte versuch es in ein paar Minuten noch einmal.",
  "advertise.form.errGeneric":
    "Etwas ist schiefgelaufen. Versuch es noch einmal oder nutz das Kontaktformular.",
  "advertise.sum.title": "Bestellübersicht",
  "advertise.sum.type": "Typ",
  "advertise.sum.package": "Paket",
  "advertise.sum.payment": "Zahlung",
  "advertise.sum.paymentValue": "Einmalig · auf Rechnung",
  "advertise.sum.total": "Gesamt",
  "advertise.sum.from": "ab {price}",
  "advertise.sum.change": "Paket ändern",
  "advertise.s4.title": "Bestellung eingegangen",
  "advertise.s4.text1":
    "Danke, {name}! Wir schicken die Zahlungsinfos innerhalb von 24 Stunden an ",
  "advertise.s4.text2":
    " innerhalb von 24 Stunden. Die 30 Tage beginnen nach bestätigter Zahlung und Veröffentlichung.",
  "advertise.stepper.profile": "Dein Profil",
  "advertise.s3.continue": "Weiter",
  "advertise.p.title": "Dein Profil",
  "advertise.p.intro":
    "Das hier geht online, sobald deine Zahlung eingegangen ist — ohne E-Mail-Pingpong, ohne Warten. Was du frei lässt, übernehmen wir selbst von deiner OnlyFans-Seite.",
  "advertise.p.optional": "Optional",
  "advertise.p.photos": "Fotos",
  "advertise.p.photosHelp":
    "Lad irgendein Bild hoch — du schneidest es hier zu, um Format und Größe kümmern wir uns.",
  "advertise.p.photo": "Profilfoto",
  "advertise.p.cover": "Titelbild",
  "advertise.p.basics": "Über dich",
  "advertise.p.displayName": "Profilname",
  "advertise.p.displayNamePh": "Der Name, der auf deinem Profil steht",
  "advertise.p.age": "Alter",
  "advertise.p.city": "Stadt",
  "advertise.p.cityPh": "Wo du lebst",
  "advertise.p.bio": "Kurzbeschreibung",
  "advertise.p.bioPh":
    "Ein paar Sätze in deinen eigenen Worten: was du postest, dein Stil, was Abonnenten bekommen.",
  "advertise.p.languages": "Sprachen, die du sprichst",
  "advertise.p.categories": "Kategorien",
  "advertise.p.socials": "Deine anderen Profile",
  "advertise.p.socialsHelp":
    "Werden auf deinem Profil verlinkt, damit der Traffic, den wir schicken, weiter für dich arbeitet.",
  "advertise.p.stats": "Deine OnlyFans-Seite",
  "advertise.p.statsHelp":
    "Direkt von deinem Profil. Lass weg, was du nicht nachschlagen willst — das ergänzen wir.",
  "advertise.p.price": "Abo-Preis (USD / Monat)",
  "advertise.p.joined": "Auf OnlyFans seit",
  "advertise.p.subscribers": "Abonnenten",
  "advertise.p.likes": "Likes",
  "advertise.p.posts": "Beiträge",
  "advertise.p.media": "Fotos & Videos",
  "advertise.p.freeTrial": "Ich biete eine Gratis-Testphase an",
  "advertise.p.errPhoto": "Füge ein Profilfoto hinzu",
  "advertise.p.errCover": "Füge ein Titelbild hinzu",
  "advertise.p.errName": "Gib den Namen für dein Profil ein",
  "advertise.p.errAge": "Du musst 18 oder älter sein",
  "advertise.p.errCity": "Gib deine Stadt ein",
  "advertise.p.errBio": "Schreib ein paar Sätze über dich",
  "advertise.p.back": "Zurück",
  "advertise.p.consent":
    "Mit der Bestellung bestätigst du, dass du 18 oder älter bist, dass die Fotos dir gehören und dass wir sie auf unseren Seiten veröffentlichen dürfen.",
};
