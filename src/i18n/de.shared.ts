import type { enShared } from "./en.shared";

// German catalog for the SHARED area — identical keys to en.shared.ts
// (enforced by the Record type below). Machine-drafted, natural-tone German
// in the informal "du" used across the site; MUST be reviewed by a native
// speaker before launch (launch gate). Serves the DE/AT/CH tenants; country
// flavor comes from the tenant-injected {country} ("Deutschland"/
// "Österreich"/"Schweiz") and {demonym} ("deutsche"/"österreichische"/
// "Schweizer") placeholders — {country} ONLY in the frozen apposition
// "OnlyFans {country}", {demonym} never sentence-initial.
export const deShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — Startseite",
  "shared.header.mainNav": "Hauptnavigation",
  "shared.header.mobileNav": "Mobile Navigation",
  "shared.header.openMenu": "Menü öffnen",
  "shared.header.closeMenu": "Menü schließen",
  "shared.addProfile": "Profil eintragen",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — das Verzeichnis für {demonym} OnlyFans-Models nach Stadt und Kategorie.",
  "shared.footer.colDirectory": "Verzeichnis",
  "shared.footer.linkAllCreators": "Alle Models",
  "shared.footer.linkByCity": "Models nach Stadt",
  "shared.footer.linkNew": "Neue Models",
  "shared.footer.linkPopular": "Beliebte Models",
  "shared.footer.colCities": "Models nach Stadt",
  "shared.footer.comingSoon": "Demnächst verfügbar",
  "shared.footer.colLegal": "Rechtliches",
  "shared.footer.linkTerms": "Nutzungsbedingungen",
  "shared.footer.linkPrivacy": "Datenschutz",
  "shared.footer.linkDmca": "DMCA / Meldung",
  "shared.footer.copyright":
    "© {year} {site} — ein unabhängiges Verzeichnis. Wir sind nicht offiziell mit der Plattform verbunden.",
  "shared.footer.backToTop": "Nach oben",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Altersverifikation",
  "shared.ageGate.title": "Bist du 18 oder älter?",
  "shared.ageGate.body1":
    "Die folgenden Inhalte richten sich ausschließlich an ",
  "shared.ageGate.bodyEmphasis": "Erwachsene",
  "shared.ageGate.body2":
    ". Wenn du fortfährst, bestätigst du, dass du mindestens 18 Jahre alt bist.",
  "shared.ageGate.confirm": "Ich bin 18+ — weiter",
  "shared.ageGate.cancel": "Abbrechen",
  "shared.ageGate.remember":
    "Wir merken uns deine Bestätigung auf diesem Gerät.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Live",
  "shared.activity.openedOf": "Jemand hat das OnlyFans von {name} angesteuert",
  "shared.activity.subscribedOne": "Jemand hat {name} abonniert",
  "shared.activity.subscribedMany": "{count} Personen haben {name} abonniert",
  "shared.activity.cta": "Auch abonnieren",
  "shared.activity.eyebrowSubs": "Neue Abonnenten",
  "shared.activity.eyebrowFeatured": "Empfohlen",
  "shared.activity.featuredMsg": "Entdecke {name} auf OnlyFans",
  "shared.activity.ctaPrice": "Abonnieren · {price}",
  "shared.activity.ctaTrial": "Gratis testen",
  "shared.activity.ctaView": "Ihr OnlyFans ansehen",
  "shared.activity.verified": "Profillink geprüft",
  "shared.activity.pillAria": "Benachrichtigung anzeigen",
  "shared.activity.justNow": "Jetzt",
  "shared.activity.minAgo": "In der letzten Stunde",
  "shared.activity.hoursAgo": "Vor ein paar Stunden",
  "shared.activity.dismiss": "Benachrichtigungen ausblenden",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Name / Alias",
  "shared.submit.form.namePlaceholder": "Anna M.",
  "shared.submit.form.handle": "@-Handle",
  "shared.submit.form.handlePlaceholder": "@annaonlyfans",
  "shared.submit.form.instagram": "Instagram (optional)",
  "shared.submit.form.instagramPlaceholder": "@annainstagram",
  "shared.submit.form.tiktok": "TikTok (optional)",
  "shared.submit.form.tiktokPlaceholder": "@annatiktok",
  "shared.submit.form.email": "E-Mail",
  "shared.submit.form.emailPlaceholder": "du@email.com",
  "shared.submit.form.messenger": "WhatsApp oder Telegram",
  "shared.submit.form.messengerPlaceholder": "@benutzername oder Telefonnummer",
  "shared.submit.form.city": "Stadt",
  "shared.submit.form.cityPlaceholder": "Deine Stadt",
  "shared.submit.form.about": "Über dich / deinen Content",
  "shared.submit.form.aboutPlaceholder":
    "Eine kurze Beschreibung deines Profils und deines Contents…",
  "shared.submit.validation.nameMin":
    "Der Name muss mindestens 2 Zeichen lang sein",
  "shared.submit.validation.handle": "Gib deinen Handle an",
  "shared.submit.validation.email": "Ungültige E-Mail-Adresse",
  "shared.submit.validation.messenger":
    "Bitte eine WhatsApp-Nummer oder einen Telegram-Benutzernamen angeben",
  "shared.messenger.private":
    "Nur zur Kontaktaufnahme — wird nie auf der Seite angezeigt.",
  "shared.submit.validation.messageMin":
    "Die Nachricht muss mindestens 10 Zeichen lang sein",
  "shared.submit.subject": "Profil-Einreichung: @{handle}",
  "shared.submit.bodyHandle": "Model-Handle",
  "shared.submit.bodyCity": "Stadt",
  "shared.submit.error":
    "Beim Senden ist etwas schiefgelaufen. Bitte versuch es noch einmal.",
  "shared.submit.success.title": "Danke für deine Einreichung!",
  "shared.submit.success.text":
    "Wir prüfen dein Profil und melden uns so schnell wie möglich.",
  "shared.submit.success.again": "Weitere Einreichung senden",
  "shared.submit.sending": "Wird gesendet…",
  "shared.submit.send": "Einreichung absenden",
  "shared.submit.consent":
    "Mit dem Absenden erklärst du dich einverstanden, dass wir dich unter der angegebenen E-Mail-Adresse kontaktieren dürfen.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Wir melden uns per E-Mail an {email} oder über das WhatsApp bzw. Telegram, das du angegeben hast.",
  "shared.reply.spam":
    "Schau auch in deinen Spam-Ordner — dort landet unsere Antwort manchmal.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Auswählen…",
  "shared.multiSelect.searchPlaceholder": "Suchen…",
  "shared.multiSelect.loading": "Wird geladen…",
  "shared.multiSelect.noOptions": "Keine Optionen.",
  "shared.multiSelect.noResults": "Keine Ergebnisse.",
  "shared.multiSelect.removeAria": "{label} entfernen",
  "shared.multiSelect.emptyHint": "Noch keine Optionen eingetragen.",
  "shared.multiSelect.manageList": "Liste verwalten",

  // ----- Image upload -----
  "shared.upload.notImage": "Die Datei muss ein Bild sein",
  "shared.upload.reloadFailed":
    "Das Bild konnte für den Zuschnitt nicht neu geladen werden (CORS).",
  "shared.upload.notSignedIn":
    "Du bist nicht angemeldet — melde dich als Admin an.",
  "shared.upload.noPermission":
    "Du hast keine Berechtigung zum Hochladen. Prüfe, ob dein Konto Admin-Rechte hat.",
  "shared.upload.genericError": "Upload fehlgeschlagen",
  "shared.upload.removeImage": "Bild entfernen",
  "shared.upload.dropFile": "Datei hier ablegen…",
  "shared.upload.dragOrUpload": "Hierher ziehen oder hochladen",
  "shared.upload.uploading": "Wird hochgeladen…",
  "shared.upload.replaceImage": "Bild ersetzen",
  "shared.upload.uploadImage": "Bild hochladen",
  "shared.upload.editCrop": "Zuschnitt bearbeiten",
  "shared.upload.hint":
    "Öffnet den Zuschnitt-Editor — du siehst genau, was später angezeigt wird. Gespeichert als WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Profilfoto (4:5)",
  "shared.cropper.presetCover": "Titelbild (8:3)",
  "shared.cropper.loadError": "Das Bild konnte nicht geladen werden (CORS?)",
  "shared.cropper.canvasError": "Canvas ist nicht verfügbar",
  "shared.cropper.encodeError": "WebP-Kodierung fehlgeschlagen",
  "shared.cropper.title": "Bild zuschneiden",
  "shared.cropper.subtitle": "{preset} — Ausgabe {w}×{h} WebP",
  "shared.cropper.close": "Schließen",
  "shared.dialog.close": "Schließen",
  "shared.skipToContent": "Zum Inhalt springen",
  "shared.cropper.zoom": "Zoom",
  "shared.cropper.reset": "Zurücksetzen",
  "shared.cropper.dragHint":
    "Zieh das Bild, um es zu verschieben; scrolle oder nutze den Regler zum Zoomen.",
  "shared.cropper.preview": "Vorschau",
  "shared.cropper.previewCard": "Karte in der Liste",
  "shared.cropper.previewAvatar": "Avatar auf dem Profil",
  "shared.cropper.previewMobileHero": "Hero (mobil)",
  "shared.cropper.previewDesktopHero": "Hero (Desktop)",
  "shared.cropper.cancel": "Abbrechen",
  "shared.cropper.saving": "Wird gespeichert…",
  "shared.cropper.save": "Zuschnitt speichern",
  "shared.cropper.error": "Fehler",

  // ----- Root 404 -----
  "shared.notFound.title": "Seite nicht gefunden",
  "shared.notFound.text":
    "Die Seite, die du suchst, existiert nicht oder wurde verschoben. Durchsuche das Verzeichnis oder stöbere unten weiter.",
  "shared.notFound.searchPlaceholder": "Models suchen…",
  "shared.notFound.searchAria": "Models suchen",
  "shared.notFound.search": "Suchen",
  "shared.notFound.allCreators": "Alle Models",

  // ----- Root error screen -----
  "shared.error.title": "Die Seite konnte nicht geladen werden",
  "shared.error.text":
    "Etwas ist schiefgelaufen. Versuch es noch einmal oder geh zurück zur Startseite.",
  "shared.error.retry": "Noch einmal versuchen",
  "shared.error.backHome": "Zurück zur Startseite",
};
