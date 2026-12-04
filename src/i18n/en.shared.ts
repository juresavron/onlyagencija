// English source strings for the SHARED area: site header/footer chrome
// (shared.header.* / shared.footer.*), the age gate (shared.ageGate.*), the
// live-activity toasts (shared.activity.* — LiveActivityToaster; {name} is
// emphasized in the UI, so keep it a standalone token in every locale), the
// profile submission form (shared.submit.*), the MultiSelect control
// (shared.multiSelect.*), image upload + cropper (shared.upload.* /
// shared.cropper.*) and the root 404/error screens (shared.notFound.* /
// shared.error.*). Nav labels themselves live in the core catalog (nav.*).
//
// Params used: {site} = tenant brand name, {year} = current year,
// {label} = option label, {handle} = creator handle, {preset}/{w}/{h} =
// cropper preset label and output dimensions. Composed centrally.
export const enShared = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — home",
  "shared.header.mainNav": "Main navigation",
  "shared.header.mobileNav": "Mobile navigation",
  "shared.header.openMenu": "Open menu",
  "shared.header.closeMenu": "Close menu",
  "shared.addProfile": "Add profile",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — a directory of {demonym} OnlyFans creators by city and category.",
  "shared.footer.colDirectory": "Directory",
  "shared.footer.linkAllCreators": "All creators",
  "shared.footer.linkByCity": "Creators by city",
  "shared.footer.linkNew": "New creators",
  "shared.footer.linkPopular": "Popular creators",
  "shared.footer.colCities": "Creators by city",
  "shared.footer.comingSoon": "Coming soon",
  "shared.footer.colLegal": "Legal",
  "shared.footer.linkTerms": "Terms of use",
  "shared.footer.linkPrivacy": "Privacy",
  "shared.footer.linkDmca": "DMCA / Report",
  "shared.footer.copyright":
    "© {year} {site} — an independent directory. We are not officially affiliated with the platform.",
  "shared.footer.backToTop": "Back to top",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Age verification",
  "shared.ageGate.title": "Are you 18 or older?",
  "shared.ageGate.body1": "The content you are about to view is intended for ",
  "shared.ageGate.bodyEmphasis": "adults only",
  "shared.ageGate.body2":
    ". By continuing you confirm that you are at least 18 years old.",
  "shared.ageGate.confirm": "I'm 18+ — continue",
  "shared.ageGate.cancel": "Cancel",
  "shared.ageGate.remember": "We'll remember your confirmation on this device.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Live",
  "shared.activity.openedOf": "Someone headed to {name}'s OnlyFans",
  "shared.activity.subscribedOne": "Someone subscribed to {name}",
  "shared.activity.subscribedMany": "{count} people subscribed to {name}",
  "shared.activity.cta": "Subscribe too",
  "shared.activity.eyebrowSubs": "New subscribers",
  "shared.activity.eyebrowFeatured": "Featured",
  "shared.activity.featuredMsg": "Discover {name} on OnlyFans",
  "shared.activity.ctaPrice": "Subscribe · {price}",
  "shared.activity.ctaTrial": "Start free trial",
  "shared.activity.ctaView": "View her OnlyFans",
  "shared.activity.verified": "Profile link checked",
  "shared.activity.pillAria": "Show notification",
  "shared.activity.justNow": "Now",
  "shared.activity.minAgo": "In the last hour",
  "shared.activity.hoursAgo": "A few hours ago",
  "shared.activity.dismiss": "Hide notifications",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Name / alias",
  "shared.submit.form.namePlaceholder": "Maria K.",
  "shared.submit.form.handle": "@ handle",
  "shared.submit.form.handlePlaceholder": "@mariaonlyfans",
  "shared.submit.form.instagram": "Instagram (optional)",
  "shared.submit.form.instagramPlaceholder": "@mariainstagram",
  "shared.submit.form.tiktok": "TikTok (optional)",
  "shared.submit.form.tiktokPlaceholder": "@mariatiktok",
  "shared.submit.form.email": "Email",
  "shared.submit.form.emailPlaceholder": "you@email.com",
  "shared.submit.form.messenger": "WhatsApp or Telegram",
  "shared.submit.form.messengerPlaceholder": "@username or phone number",
  "shared.submit.form.city": "City",
  "shared.submit.form.cityPlaceholder": "Your city",
  "shared.submit.form.about": "About you / your content",
  "shared.submit.form.aboutPlaceholder":
    "A short description of your profile and content…",
  "shared.submit.validation.nameMin":
    "The name must be at least 2 characters long",
  "shared.submit.validation.handle": "Enter your handle",
  "shared.submit.validation.email": "Invalid email address",
  "shared.submit.validation.messenger":
    "Enter a WhatsApp number or a Telegram username",
  "shared.messenger.private":
    "Only used to contact you — never shown on the site.",
  "shared.submit.validation.messageMin":
    "The message must be at least 10 characters long",
  "shared.submit.subject": "Profile submission: @{handle}",
  "shared.submit.bodyHandle": "Creator handle",
  "shared.submit.bodyCity": "City",
  "shared.submit.error":
    "Something went wrong while sending. Please try again.",
  "shared.submit.success.title": "Thanks for your submission!",
  "shared.submit.success.text":
    "We'll review your profile and get back to you as soon as possible.",
  "shared.submit.success.again": "Send another submission",
  "shared.submit.sending": "Sending…",
  "shared.submit.send": "Send submission",
  "shared.submit.consent":
    "By submitting you agree that we may contact you at the email provided.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "We'll reply to {email}, or on the WhatsApp or Telegram you gave us.",
  "shared.reply.spam":
    "Check your spam folder as well — our reply sometimes lands there.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Select…",
  "shared.multiSelect.searchPlaceholder": "Search…",
  "shared.multiSelect.loading": "Loading…",
  "shared.multiSelect.noOptions": "No options.",
  "shared.multiSelect.noResults": "No results.",
  "shared.multiSelect.removeAria": "Remove {label}",
  "shared.multiSelect.emptyHint": "No options entered yet.",
  "shared.multiSelect.manageList": "Manage list",

  // ----- Image upload -----
  "shared.upload.notImage": "The file must be an image",
  "shared.upload.reloadFailed":
    "The image could not be reloaded for cropping (CORS).",
  "shared.upload.notSignedIn": "You are not signed in — sign in as an admin.",
  "shared.upload.noPermission":
    "You don't have permission to upload. Check that your account is an admin.",
  "shared.upload.genericError": "Upload failed",
  "shared.upload.removeImage": "Remove image",
  "shared.upload.dropFile": "Drop the file…",
  "shared.upload.dragOrUpload": "Drag & drop or upload",
  "shared.upload.uploading": "Uploading…",
  "shared.upload.replaceImage": "Replace image",
  "shared.upload.uploadImage": "Upload image",
  "shared.upload.editCrop": "Edit crop",
  "shared.upload.hint":
    "Opens the crop editor — you see exactly what will be shown. Saved as WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Profile photo (4:5)",
  "shared.cropper.presetCover": "Cover image (8:3)",
  "shared.cropper.loadError": "The image could not be loaded (CORS?)",
  "shared.cropper.canvasError": "Canvas is not available",
  "shared.cropper.encodeError": "WebP encoding failed",
  "shared.cropper.title": "Crop image",
  "shared.cropper.subtitle": "{preset} — output {w}×{h} WebP",
  "shared.cropper.close": "Close",
  "shared.dialog.close": "Close",
  "shared.skipToContent": "Skip to content",
  "shared.cropper.zoom": "Zoom",
  "shared.cropper.reset": "Reset",
  "shared.cropper.dragHint":
    "Drag the image to move it; scroll or use the slider to zoom.",
  "shared.cropper.preview": "Preview",
  "shared.cropper.previewCard": "Card in the list",
  "shared.cropper.previewAvatar": "Avatar on the profile",
  "shared.cropper.previewMobileHero": "Mobile hero",
  "shared.cropper.previewDesktopHero": "Desktop hero",
  "shared.cropper.cancel": "Cancel",
  "shared.cropper.saving": "Saving…",
  "shared.cropper.save": "Save crop",
  "shared.cropper.error": "Error",

  // ----- Root 404 -----
  "shared.notFound.title": "Page not found",
  "shared.notFound.text":
    "The page you're looking for doesn't exist or has been moved. Search the directory or keep exploring below.",
  "shared.notFound.searchPlaceholder": "Search creators…",
  "shared.notFound.searchAria": "Search creators",
  "shared.notFound.search": "Search",
  "shared.notFound.allCreators": "All creators",

  // ----- Root error screen -----
  "shared.error.title": "The page failed to load",
  "shared.error.text":
    "Something went wrong. Try again or go back to the homepage.",
  "shared.error.retry": "Try again",
  "shared.error.backHome": "Back to home",
} as const;
