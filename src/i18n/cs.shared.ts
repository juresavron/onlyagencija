import type { enShared } from "./en.shared";

// Czech catalog — SHARED area. Identical keys to en.shared (enforced by the
// Record type below). Country-neutral: country/city flavor lives in the tenant
// content pack, not here. Tenant-injected {country} (nominative) appears ONLY in
// the frozen apposition "OnlyFans {country}"; {demonym} is a preposed feminine
// plural adjective before "modelky" in nominative/accusative plural slots only.
export const csShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — úvodní stránka",
  "shared.header.mainNav": "Hlavní navigace",
  "shared.header.mobileNav": "Mobilní navigace",
  "shared.header.openMenu": "Otevřít menu",
  "shared.header.closeMenu": "Zavřít menu",
  "shared.addProfile": "Přidat profil",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — {demonym} modelky OnlyFans podle města a kategorie.",
  "shared.footer.colDirectory": "Katalog",
  "shared.footer.linkAllCreators": "Všechny modelky",
  "shared.footer.linkByCity": "Modelky podle měst",
  "shared.footer.linkNew": "Nové modelky",
  "shared.footer.linkPopular": "Populární modelky",
  "shared.footer.colCities": "Modelky podle měst",
  "shared.footer.comingSoon": "Již brzy",
  "shared.footer.colLegal": "Právní informace",
  "shared.footer.linkTerms": "Podmínky používání",
  "shared.footer.linkPrivacy": "Soukromí",
  "shared.footer.linkDmca": "DMCA / Hlášení",
  "shared.footer.copyright":
    "© {year} {site} — nezávislý katalog. Nejsme oficiálně spojeni s platformou.",
  "shared.footer.backToTop": "Zpět nahoru",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Ověření věku",
  "shared.ageGate.title": "Je vám 18 nebo více let?",
  "shared.ageGate.body1": "Obsah, který se chystáte zobrazit, je určen ",
  "shared.ageGate.bodyEmphasis": "pouze pro dospělé",
  "shared.ageGate.body2":
    ". Pokračováním potvrzujete, že je vám alespoň 18 let.",
  "shared.ageGate.confirm": "Je mi 18+ — pokračovat",
  "shared.ageGate.cancel": "Zrušit",
  "shared.ageGate.remember":
    "Vaše potvrzení si na tomto zařízení zapamatujeme.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Živě",
  "shared.activity.openedOf": "Někdo přešel na OnlyFans profil {name}",
  "shared.activity.subscribedOne": "Někdo si předplatil {name}",
  "shared.activity.subscribedMany": "{count} lidí si předplatilo {name}",
  "shared.activity.cta": "Předplaťte si i vy",
  "shared.activity.eyebrowSubs": "Noví předplatitelé",
  "shared.activity.eyebrowFeatured": "Doporučené",
  "shared.activity.featuredMsg": "Objevte {name} na OnlyFans",
  "shared.activity.ctaPrice": "Předplatit · {price}",
  "shared.activity.ctaTrial": "Vyzkoušet zdarma",
  "shared.activity.ctaView": "Zobrazit její OnlyFans",
  "shared.activity.verified": "Odkaz na profil zkontrolován",
  "shared.activity.pillAria": "Zobrazit oznámení",
  "shared.activity.justNow": "Teď",
  "shared.activity.minAgo": "Za poslední hodinu",
  "shared.activity.hoursAgo": "Před pár hodinami",
  "shared.activity.dismiss": "Skrýt oznámení",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Jméno / přezdívka",
  "shared.submit.form.namePlaceholder": "Jana K.",
  "shared.submit.form.handle": "@ přezdívka",
  "shared.submit.form.handlePlaceholder": "@janaonlyfans",
  "shared.submit.form.instagram": "Instagram (nepovinné)",
  "shared.submit.form.instagramPlaceholder": "@janainstagram",
  "shared.submit.form.tiktok": "TikTok (nepovinné)",
  "shared.submit.form.tiktokPlaceholder": "@janatiktok",
  "shared.submit.form.email": "E-mail",
  "shared.submit.form.emailPlaceholder": "vy@email.com",
  "shared.submit.form.messenger": "WhatsApp nebo Telegram",
  "shared.submit.form.messengerPlaceholder": "@uzivatel nebo telefonní číslo",
  "shared.submit.form.city": "Město",
  "shared.submit.form.cityPlaceholder": "Vaše město",
  "shared.submit.form.about": "O vás / o vašem obsahu",
  "shared.submit.form.aboutPlaceholder":
    "Krátký popis vašeho profilu a obsahu…",
  "shared.submit.validation.nameMin": "Jméno musí mít alespoň 2 znaky",
  "shared.submit.validation.handle": "Zadejte svou přezdívku",
  "shared.submit.validation.email": "Neplatná e-mailová adresa",
  "shared.submit.validation.messenger":
    "Zadejte číslo na WhatsApp nebo uživatelské jméno na Telegramu",
  "shared.messenger.private":
    "Použijeme jen pro kontakt s tebou — na webu se nikdy nezobrazuje.",
  "shared.submit.validation.messageMin": "Zpráva musí mít alespoň 10 znaků",
  "shared.submit.subject": "Přidání profilu: @{handle}",
  "shared.submit.bodyHandle": "Přezdívka modelky",
  "shared.submit.bodyCity": "Město",
  "shared.submit.error": "Při odesílání došlo k chybě. Zkuste to prosím znovu.",
  "shared.submit.success.title": "Děkujeme za váš profil!",
  "shared.submit.success.text":
    "Váš profil zkontrolujeme a ozveme se vám co nejdříve.",
  "shared.submit.success.again": "Odeslat další profil",
  "shared.submit.sending": "Odesílání…",
  "shared.submit.send": "Odeslat profil",
  "shared.submit.consent":
    "Odesláním formuláře souhlasíte s tím, že vás můžeme kontaktovat na uvedené e-mailové adrese.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Odpovíme vám na {email} nebo na uvedený WhatsApp či Telegram.",
  "shared.reply.spam":
    "Podívejte se i do složky se spamem — naše odpověď tam občas skončí.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Vyberte…",
  "shared.multiSelect.searchPlaceholder": "Hledat…",
  "shared.multiSelect.loading": "Načítání…",
  "shared.multiSelect.noOptions": "Žádné možnosti.",
  "shared.multiSelect.noResults": "Žádné výsledky.",
  "shared.multiSelect.removeAria": "Odebrat {label}",
  "shared.multiSelect.emptyHint": "Zatím nejsou zadány žádné možnosti.",
  "shared.multiSelect.manageList": "Spravovat seznam",

  // ----- Image upload -----
  "shared.upload.notImage": "Soubor musí být obrázek",
  "shared.upload.reloadFailed":
    "Obrázek se nepodařilo znovu načíst pro oříznutí (CORS).",
  "shared.upload.notSignedIn":
    "Nejste přihlášeni — přihlaste se jako administrátor.",
  "shared.upload.noPermission":
    "Nemáte oprávnění k nahrávání. Zkontrolujte, že je váš účet administrátorský.",
  "shared.upload.genericError": "Nahrávání se nezdařilo",
  "shared.upload.removeImage": "Odebrat obrázek",
  "shared.upload.dropFile": "Přetáhněte soubor sem…",
  "shared.upload.dragOrUpload": "Přetáhněte nebo nahrajte",
  "shared.upload.uploading": "Nahrávání…",
  "shared.upload.replaceImage": "Nahradit obrázek",
  "shared.upload.uploadImage": "Nahrát obrázek",
  "shared.upload.editCrop": "Upravit oříznutí",
  "shared.upload.hint":
    "Otevře editor oříznutí — uvidíte přesně to, co se zobrazí. Uloženo jako WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Profilová fotka (4:5)",
  "shared.cropper.presetCover": "Titulní obrázek (8:3)",
  "shared.cropper.loadError": "Obrázek se nepodařilo načíst (CORS?)",
  "shared.cropper.canvasError": "Canvas není k dispozici",
  "shared.cropper.encodeError": "Kódování WebP se nezdařilo",
  "shared.cropper.title": "Oříznout obrázek",
  "shared.cropper.subtitle": "{preset} — výstup {w}×{h} WebP",
  "shared.cropper.close": "Zavřít",
  "shared.dialog.close": "Zavřít",
  "shared.skipToContent": "Přejít na obsah",
  "shared.cropper.zoom": "Přiblížení",
  "shared.cropper.reset": "Obnovit",
  "shared.cropper.dragHint":
    "Obrázek přesunete tažením; přiblížíte kolečkem myši nebo posuvníkem.",
  "shared.cropper.preview": "Náhled",
  "shared.cropper.previewCard": "Karta v seznamu",
  "shared.cropper.previewAvatar": "Avatar na profilu",
  "shared.cropper.previewMobileHero": "Banner na mobilu",
  "shared.cropper.previewDesktopHero": "Banner na počítači",
  "shared.cropper.cancel": "Zrušit",
  "shared.cropper.saving": "Ukládání…",
  "shared.cropper.save": "Uložit oříznutí",
  "shared.cropper.error": "Chyba",

  // ----- Root 404 -----
  "shared.notFound.title": "Stránka nenalezena",
  "shared.notFound.text":
    "Stránka, kterou hledáte, neexistuje nebo byla přesunuta. Prohledejte katalog nebo pokračujte v prohlížení níže.",
  "shared.notFound.searchPlaceholder": "Hledat modelky…",
  "shared.notFound.searchAria": "Hledat modelky",
  "shared.notFound.search": "Hledat",
  "shared.notFound.allCreators": "Všechny modelky",

  // ----- Root error screen -----
  "shared.error.title": "Stránku se nepodařilo načíst",
  "shared.error.text":
    "Došlo k chybě. Zkuste to znovu nebo se vraťte na úvodní stránku.",
  "shared.error.retry": "Zkusit znovu",
  "shared.error.backHome": "Zpět na úvod",
} as const;
