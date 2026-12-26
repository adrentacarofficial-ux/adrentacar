(() => {
  "use strict";

  // =========================================================================
  // VERIFIED BUSINESS NAP & API CONFIGURATION
  // Gemini AI runs via /api/chat.js (using process.env.GEMINI_API_KEY)
  // Direct Gmail sends via /api/contact.js (GMAIL_USER & GMAIL_APP_PASSWORD)
  // WhatsApp 2-way chat runs via /api/whatsapp.js (+ free wa.me fallback)
  // =========================================================================
  const BUSINESS_NAME = "AD Rent a Car";
  const BUSINESS_PHONE_DISPLAY = "+92 304 0537000";
  const BUSINESS_PHONE_LINK = "+923040537000";
  const WHATSAPP_NUMBER = "923040537000";
  const BUSINESS_EMAIL = "adrentacar.official@gmail.com";
  const BUSINESS_ADDRESS = "Plot#11 Township sukkur 5, Sukkur, 65200, Pakistan";
  const BUSINESS_HOURS = "Open 24 hours (Monday – Sunday)";
  const BUSINESS_MAP_URL = "https://www.google.com/maps/search/?api=1&query=Plot%2311+Township+sukkur+5%2C+Sukkur%2C+65200%2C+Pakistan";

  const THEME_KEYS = ["desert", "midnight", "alpine", "crimson", "cobalt", "terracotta", "teal", "espresso"];
  const LANGUAGES = {
    en: { html: "en", dir: "ltr" },
    roman: { html: "ur-Latn", dir: "ltr" },
    sd: { html: "sd", dir: "rtl" },
    ur: { html: "ur", dir: "rtl" }
  };

  const COPY = {
    en: {
      topline: `${BUSINESS_ADDRESS} · Open 24 hours (Mon – Sun)`,
      callWhatsApp: "Call / WhatsApp",
      brandTag: "Your road, your way",
      navHome: "Home",
      navFleet: "Fleet",
      navAbout: "About",
      navServices: "Services",
      navBooking: "Booking",
      navGallery: "Gallery",
      navContact: "Contact",
      bookVehicle: "Book a vehicle",
      languageLabel: "Language",
      themeLabel: "Color theme",
      openNav: "Open navigation",
      closeNav: "Close navigation",
      closeAssistant: "Close assistant",
      closeImage: "Close image",
      langRoman: "Roman Urdu",
      langSindhi: "Sindhi",
      langEnglish: "English",
      langUrdu: "Urdu",
      themeDesert: "Desert Sand & Charcoal",
      themeMidnight: "Midnight Onyx & Gold",
      themeAlpine: "Alpine Emerald & Ivory",
      themeCrimson: "Crimson Rally & Slate",
      themeCobalt: "Royal Cobalt & Silver",
      themeTerracotta: "Sunset Terracotta & Cream",
      themeTeal: "Cyber Teal & Carbon",
      themeEspresso: "Warm Espresso & Champagne",
      heroEyebrow: "Sukkur, Pakistan · Open 24 hours",
      heroTitle: "The right ride.<br>For every road.",
      heroText: "From city plans and corporate contracts to northern Pakistan tours, find a dependable vehicle and 24/7 local support from AD Rent a Car.",
      exploreFleet: "Explore the fleet",
      ourServices: "Discover our services",
      pointDaily: "Monthly, contract & daily rentals",
      pointDriver: "Weddings, tours & driver-only",
      pointSupport: `Open 24 hours · ${BUSINESS_PHONE_DISPLAY}`,
      inspectImage: "Tap to inspect image",
      quickTitle: "Plan your next trip",
      quickSub: "A few details to get started",
      pickupLocation: "Pick-up location",
      pickupPlaceholder: "Plot#11 Township sukkur 5, Sukkur",
      startDate: "Pick-up date",
      endDate: "Return date",
      vehicle: "Vehicle",
      chooseVehicle: "Choose a vehicle",
      planBooking: "Plan a booking →",
      fleetEyebrow: "Made for your kind of miles",
      fleetHeading: "A great ride for every road.",
      fleetIntro: "Choose a vehicle, share your dates, and our Sukkur team will arrange a suitable monthly, contract, or daily rental.",
      ratesTitle: "Clear plans, confirmed by our team.",
      ratesText: `Rates depend on your dates, package, and route. Call or WhatsApp ${BUSINESS_PHONE_DISPLAY} for current availability and pricing.`,
      askRates: "Ask about rates",
      availability: "Available 24/7",
      seats: "seats",
      automatic: "Automatic",
      manual: "Manual",
      diesel: "Diesel",
      petrol: "Petrol",
      callForRates: "Call for best rates",
      dailyMonthly: "Monthly · Contract · Daily",
      bookNow: "Book now",
      nameRevo: "Toyota Hilux Revo",
      nameVigo: "Toyota Hilux Vigo",
      nameCompact: "Suzuki / Jeep Sierra / Jimny",
      carRevoType: "Double-cab pickup · 4×4",
      carRevoText: "Spacious double cabin, confident road presence and all-terrain capability for corporate routes, tours, and open country.",
      carVigoType: "Classic double-cab pickup · 4×4",
      carVigoText: "A practical classic Hilux with a roomy cabin for family visits, work trips, and everyday travel.",
      carCompactType: "Compact 4×4 · Jimny & Sierra",
      carCompactText: "Compact proportions and rugged 4×4 character for tighter roads, city journeys, and adventurous northern routes.",
      aboutPhoto: "Toyota Hilux Revo on a desert track",
      aboutEyebrow: "Local roots, nationwide reach",
      aboutHeading: "We make the road feel closer.",
      aboutText1: "AD Rent a Car makes getting around simple across Sukkur and all of Pakistan. We listen to your plans, help you choose a suitable vehicle, and keep arrangements clear from the start.",
      aboutText2: "Planning a monthly lease, corporate office contract, wedding baraat, or northern Pakistan tour? Our team at Plot#11 Township sukkur 5, Sukkur is available 24/7.",
      statLocal: "24/7",
      statLocation: `${BUSINESS_ADDRESS} · Open 24 hours`,
      statPersonal: "Personal",
      statSupport: "Direct team support",
      statFlexible: "Flexible",
      statPlans: "Monthly, contract & daily",
      featureReady: "Road-ready vehicles",
      featureReadyText: "A capable match for every trip.",
      featureClear: "Clear arrangements",
      featureClearText: "Book smoothly via WhatsApp or Gmail.",
      servicesEyebrow: "Travel, your way",
      servicesHeading: "Choose the support you need.",
      servicesIntro: "Flexible vehicle rental for monthly plans, corporate contracts, daily trips, weddings, tours, and professional drivers.",
      badgeMostRequested: "★ Most requested",
      badgeBestOption: "♛ Best option",
      serviceMonthly: "Monthly rental",
      serviceMonthlyText: "A fixed monthly rate, a dependable vehicle and a plan arranged around your dates.",
      serviceMonthlyTags: ["Fixed monthly rate", "Dependable vehicle", "Flexible dates"],
      serviceMonthlyLink: "Ask for monthly rates",
      serviceContract: "Contract-based rental",
      serviceContractText: "Long-term contracts for offices, teams and businesses, with agreed rates and regular vehicles.",
      serviceContractTags: ["Agreed rates", "Regular vehicles", "Offices & teams"],
      serviceContractLink: "Discuss a contract",
      serviceDaily: "Daily rental",
      serviceDailyText: "A vehicle for a day out, a few appointments or a weekend drive.",
      serviceDailyLink: "Plan a daily rental",
      serviceWedding: "Wedding & baraat cars",
      serviceWeddingText: "Decorated cars for the bride and groom, plus vehicles for the baraat and family.",
      serviceWeddingLink: "Book wedding cars",
      serviceTour: "Tour packages",
      serviceTourText: "Murree, Naran, Hunza, Lahore, Islamabad and more, with vehicle and driver arranged.",
      serviceTourLink: "Plan a tour",
      serviceDriverOnly: "Driver-only service",
      serviceDriverOnlyText: "Your own car, our professional driver, on a daily or monthly basis.",
      serviceDriverOnlyLink: "Hire a driver",
      bookingEyebrow: "Five simple steps",
      bookingHeading: "Let’s plan your ride.",
      bookingIntro: "Share a few details. Our team will confirm availability and the best rate. No payment is taken on this website.",
      back: "← Back",
      continue: "Continue →",
      journeySummary: "Your journey",
      pickupShort: "Pick-up",
      notSet: "Not set",
      dates: "Dates",
      rentalPeriod: "Rental period",
      rate: "24/7 Desk",
      bookingConfirmed: "Booking requests are confirmed by our team.",
      stepVehicle: "Vehicle",
      stepTrip: "Journey",
      stepService: "Rental style",
      stepDetails: "Your details",
      stepReview: "Review",
      stepChooseVehicle: "Choose your vehicle",
      stepVehicleHint: "Rates are confirmed personally by our team.",
      stepTripHeading: "Where and when?",
      dropoffLocation: "Drop-off location",
      dropoffPlaceholder: "Destination",
      stepServiceHeading: "Choose your rental style",
      selfDrive: "Self-drive",
      withDriver: "With driver",
      stepDetailsHeading: "Your contact details",
      fullName: "Full name",
      phone: "Phone / WhatsApp",
      email: "Email",
      stepReviewHeading: "Review your request",
      reviewIntro: "Our team will confirm availability and the final rate.",
      enterLocations: "Enter pick-up, drop-off, and valid dates.",
      chooseCarError: "Choose a vehicle to continue.",
      chooseRentalError: "Choose a rental style.",
      enterDetailsError: "Enter your name, phone, and email.",
      validEmailError: "Enter a valid email address.",
      requestReady: "Your booking request is ready. Send it via WhatsApp or Gmail / Email below:",
      whatsappSendBtn: `WhatsApp ${BUSINESS_PHONE_DISPLAY} ↗`,
      gmailSendBtn: "Send via Gmail ↗",
      mailtoFallbackBtn: "Default Email App ↗",
      requestPrepared: "Request prepared ✓",
      dayCount: "day(s)",
      galleryEyebrow: "Closer look, full detail",
      galleryHeading: "Meet the collection.",
      galleryIntro: "Uniform frames across every vehicle. Tap any photo to inspect the full-size original.",
      groupRevo: "Toyota Hilux Revo",
      groupRevoIntro: "Exterior views, cabin details and desert-ready angles of the 2026 Revo.",
      groupVigo: "Toyota Hilux Vigo",
      groupVigoIntro: "Front and rear views of the classic Hilux Vigo.",
      groupCompact: "Compact 4×4s",
      groupCompactIntro: "Jimny and Jeep Sierra photos from the collection.",
      photoBuilding: "2026 Revo · Three-quarter view",
      photoDashboard: "2026 Revo · Dashboard & cockpit",
      photoDesertRear: "2026 Revo · Desert rear view",
      photoDesertSide: "2026 Revo · Desert side view",
      photoFrontSeats: "2026 Revo · Front seats",
      photoFront: "2026 Revo · Front view",
      photoRearAngle: "2026 Revo · Rear three-quarter view",
      photoRearExterior: "2026 Revo · Exterior",
      photoRearSeat: "2026 Revo · Rear seats",
      photoWheel: "2026 Revo · Wheel detail",
      photoRevoFrontSand: "Revo · Front view on sand",
      photoRevoRearHouse: "Revo · Rear view at the office",
      photoRevoRearSand: "Revo · Rear view on sand",
      photoRevoSideFront: "Revo · Side profile",
      photoVigoFront: "Hilux Vigo · Front view",
      photoVigoRear: "Hilux Vigo · Rear view",
      photoJimnyFront: "Jimny · Front view",
      photoJimnySide: "Jimny · Side profile",
      photoSierra: "Jeep Sierra · Front view",
      photoJeepCity: "Jeep · City view",
      toyotaLogo: "AD Rent a Car fleet emblem",
      calloutEyebrow: "Monthly & corporate packages",
      calloutHeading: "Ask us about monthly packages.",
      calloutText: "Tell us your route and dates. We’ll arrange a fixed monthly plan or corporate contract tailored to your schedule.",
      talkTeam: "Talk to our team",
      contactEyebrow: "We’re easy to reach",
      contactHeading: "Let’s talk about your trip.",
      contactIntro: "Book directly via WhatsApp or Gmail, call us 24/7, or visit our Sukkur office.",
      office: "Office Address",
      officeMap: "Open in Google Maps ↗",
      chatWhatsAppLink: `WhatsApp ${BUSINESS_PHONE_DISPLAY} ↗`,
      composeGmailLink: "Open in Gmail ↗",
      hoursLabel: "Hours",
      hoursValue: BUSINESS_HOURS,
      viewMap: "View on Google Maps",
      contactFormEyebrow: "Instant Booking & Inquiry",
      sendMessage: "Book or send a message",
      formDualNote: "Fill in your trip details below, then choose to send directly via WhatsApp or Gmail / Email.",
      yourName: "Your full name",
      serviceTypeLabel: "Service type",
      preferredDateLabel: "Preferred date",
      pickupCityLabel: "Pickup city / location",
      notesLabel: "Notes & vehicle preference",
      messagePlaceholder: "Preferred vehicle (Revo, Vigo, Jimny), duration, destination, or special requirements...",
      sendViaWhatsApp: "Send via WhatsApp",
      sendViaGmail: "Send via Gmail / Email",
      contactValidationError: "Please fill in your name, phone number, service type, pickup city/location, and preferred date.",
      whatsappOpenedNote: "WhatsApp message prepared! If a new tab didn't open automatically, click below:",
      gmailOpenedNote: "Gmail compose prepared! On mobile or desktop apps, you can also use the fallback email link below:",
      explore: "Explore",
      planJourney: "Plan a journey",
      footerIntro: "Dependable vehicles, monthly plans, corporate contracts, wedding cars, and Pakistan tour packages — open 24 hours.",
      footerPlan: "Find a vehicle for your dates and send via WhatsApp or Gmail.",
      startBooking: "Book via WhatsApp / Gmail ↗",
      assistantButton: "Ask AD AI",
      assistantName: "AD Rent a Car AI",
      assistantLocal: "Gemini AI Assistant · Open 24/7",
      chatPlaceholder: "Ask about monthly rates, tours, or cars",
      chatGreeting: `Assalam-o-Alaikum! Welcome to ${BUSINESS_NAME} (Sukkur, Open 24/7). Ask me about Monthly or Contract rentals, Daily cars, Wedding & baraat cars, Murree/Naran/Hunza tour packages, Driver-only service, or our Revo, Vigo & Compact 4×4 fleet.`,
      chipFleet: "Monthly & contracts",
      chipRates: "Tour packages",
      chipRoute: "Wedding & baraat",
      chipContact: "Contact & location",
      chatRevo: `The Toyota Hilux Revo is our spacious 4×4 double-cab pickup (Automatic, Diesel, 5 seats), great for corporate contracts, family travel, northern tours, and off-road routes. Contact us on ${BUSINESS_PHONE_DISPLAY} or ${BUSINESS_EMAIL} for availability.`,
      chatVigo: `The Toyota Hilux Vigo is our classic 4×4 double-cab pickup (Manual, Diesel, 5 seats), dependable for work trips, daily rentals, and highway routes. Contact ${BUSINESS_PHONE_DISPLAY} for rates.`,
      chatCompact: `Our Compact 4×4 collection features the Suzuki Jimny and Jeep Sierra (Manual, Petrol, 4 seats), ideal for city driving, tighter streets, and adventure trips. Call or WhatsApp ${BUSINESS_PHONE_DISPLAY}.`,
      chatRates: `Rates depend on your selected service (Monthly, Contract, Daily, Wedding, Tour Package, or Driver-only), dates, and route. Reach our 24/7 desk at ${BUSINESS_PHONE_DISPLAY} or ${BUSINESS_EMAIL} for a quick custom quote.`,
      chatMonthly: `Our Monthly rental (most requested) gives you a fixed monthly rate, a dependable vehicle, and flexible dates. For offices and businesses, our Contract-based rental offers agreed rates and regular vehicles. Message us on WhatsApp (${BUSINESS_PHONE_DISPLAY}) or Gmail (${BUSINESS_EMAIL})!`,
      chatWedding: `We provide decorated Wedding & baraat cars for the bride and groom, plus matching vehicles for the baraat and family. Share your event date on WhatsApp (${BUSINESS_PHONE_DISPLAY}) or via the booking form!`,
      chatTour: `We arrange complete Tour packages to Murree, Naran, Hunza, Lahore, Islamabad, and across Pakistan with a vehicle and experienced driver. Share your dates and group size to get started!`,
      chatDriver: `Need a Driver-only service? We provide vetted professional drivers for your own car on a daily or monthly basis. Call ${BUSINESS_PHONE_DISPLAY} anytime (Open 24/7).`,
      chatContact: `You can reach ${BUSINESS_NAME} 24 hours a day:\n• Phone / WhatsApp: ${BUSINESS_PHONE_DISPLAY}\n• Email: ${BUSINESS_EMAIL}\n• Office: ${BUSINESS_ADDRESS}`,
      chatFallback: `I can help with ${BUSINESS_NAME}'s 6 services (Monthly, Contract-based, Daily, Wedding & baraat, Tour packages, Driver-only), our Revo, Vigo & Jimny fleet, or 24/7 booking via ${BUSINESS_PHONE_DISPLAY} and ${BUSINESS_EMAIL}.`,
      chatLink: `WhatsApp ${BUSINESS_PHONE_DISPLAY} ↗`,
      chatEmailLink: `Email ${BUSINESS_EMAIL} ↗`,
      waPrefill: `Hello ${BUSINESS_NAME}, I would like to inquire about renting a vehicle. Please share availability and rates.`,
      waPopupTitle: `${BUSINESS_NAME} · WhatsApp`,
      waPopupSub: `${BUSINESS_PHONE_DISPLAY} · Open 24/7`,
      waNamePlaceholder: "Your name (optional)",
      waPhonePlaceholder: "Your phone (optional)",
      waInputPlaceholder: "Type your WhatsApp message...",
      waContinueBtn: `Continue on WhatsApp (${BUSINESS_PHONE_DISPLAY}) ↗`,
      waGreeting: `Assalam-o-Alaikum! Welcome to ${BUSINESS_NAME} (${BUSINESS_PHONE_DISPLAY}, Open 24/7). Send your inquiry below or tap "Continue on WhatsApp" anytime.`,
      sendingLabel: "Sending...",
      gmailSentSuccess: `✓ Your booking request has been sent directly to ${BUSINESS_EMAIL}! Our team will contact you shortly.`,
      gmailFallbackNote: `Direct email sending is not configured yet on this preview. Click below to send via Gmail or your email app:`,
      whatsappPopupOpenedNote: `✓ Your booking message has been added to our WhatsApp chat box! Send or continue on WhatsApp from the popup.`,
      offlineAction: `Internet is needed for WhatsApp, Gmail, maps, and AI chat. Call us offline 24/7 at ${BUSINESS_PHONE_DISPLAY}.`
    },
    roman: {
      topline: `${BUSINESS_ADDRESS} · 24 Ghantay Khula (Mon – Sun)`,
      callWhatsApp: "Call / WhatsApp",
      brandTag: "Aap ka safar, aap ka andaaz",
      navHome: "Home",
      navFleet: "Gaariyan",
      navAbout: "Hamare baare mein",
      navServices: "Services",
      navBooking: "Booking",
      navGallery: "Gallery",
      navContact: "Raabta",
      bookVehicle: "Gaari book karein",
      languageLabel: "Zabaan",
      themeLabel: "Rang theme",
      openNav: "Navigation kholein",
      closeNav: "Navigation band karein",
      closeAssistant: "Assistant band karein",
      closeImage: "Tasveer band karein",
      langRoman: "Roman Urdu",
      langSindhi: "Sindhi",
      langEnglish: "English",
      langUrdu: "Urdu",
      themeDesert: "Desert Sand aur Charcoal",
      themeMidnight: "Midnight Onyx aur Gold",
      themeAlpine: "Alpine Sabz aur Ivory",
      themeCrimson: "Crimson Rally aur Slate",
      themeCobalt: "Royal Cobalt aur Silver",
      themeTerracotta: "Sunset Terracotta aur Cream",
      themeTeal: "Cyber Teal aur Carbon",
      themeEspresso: "Garam Espresso aur Champagne",
      heroEyebrow: "Sukkur, Pakistan · 24 Ghantay Khula",
      heroTitle: "Sahi gaari.<br>Har raaste ke liye.",
      heroText: "Shehar ke safar aur corporate contracts se le kar Murree, Naran aur Hunza tours tak, AD Rent a Car ke saath 24/7 bharosemand service paayein.",
      exploreFleet: "Gaariyan dekhein",
      ourServices: "Hamari services dekhein",
      pointDaily: "Monthly, contract aur daily rentals",
      pointDriver: "Wedding, tours aur driver-only",
      pointSupport: `24/7 Khidmat · ${BUSINESS_PHONE_DISPLAY}`,
      inspectImage: "Tasveer dekhne ke liye tap karein",
      quickTitle: "Apna agla safar plan karein",
      quickSub: "Shuru karne ke liye chand tafseelat",
      pickupLocation: "Pick-up ki jagah",
      pickupPlaceholder: "Plot#11 Township sukkur 5, Sukkur",
      startDate: "Pick-up ki tareekh",
      endDate: "Wapsi ki tareekh",
      vehicle: "Gaari",
      chooseVehicle: "Gaari chunein",
      planBooking: "Booking plan karein →",
      fleetEyebrow: "Aap ke safar ke liye",
      fleetHeading: "Har raaste ke liye behtareen gaari.",
      fleetIntro: "Gaari aur tareekhein chunein; Sukkur ki hamari team munasib monthly, contract ya daily rental arrange karegi.",
      ratesTitle: "Wazeh plan, team se tasdeeq shuda.",
      ratesText: `Kiraya tareekh, package aur route par munhasir hai. Maloomat ke liye ${BUSINESS_PHONE_DISPLAY} par call ya WhatsApp karein.`,
      askRates: "Kiraye ki maloomat lein",
      availability: "24/7 Dastiyab",
      seats: "seatein",
      automatic: "Automatic",
      manual: "Manual",
      diesel: "Diesel",
      petrol: "Petrol",
      callForRates: "Behtareen kiraye ke liye call karein",
      dailyMonthly: "Monthly · Contract · Daily",
      bookNow: "Ab book karein",
      nameRevo: "Toyota Hilux Revo",
      nameVigo: "Toyota Hilux Vigo",
      nameCompact: "Suzuki / Jeep Sierra / Jimny",
      carRevoType: "Double-cabin pickup · 4×4",
      carRevoText: "Kushada double cabin, mazboot road presence aur all-terrain salahiyat — corporate safar aur lambay tours ke liye.",
      carVigoType: "Classic double-cabin pickup · 4×4",
      carVigoText: "Family visits, kaam aur rozmarra safar ke liye kushada cabin wali classic Hilux.",
      carCompactType: "Compact 4×4 · Jimny & Sierra",
      carCompactText: "Chhota size aur mazboot 4×4 andaaz — shehar, tang raaston aur adventure tours ke liye.",
      aboutPhoto: "Rait par Toyota Hilux Revo",
      aboutEyebrow: "Maqami bharosa, poore Pakistan mein service",
      aboutHeading: "Hum safar ko aur qareeb laate hain.",
      aboutText1: "AD Rent a Car Sukkur aur poore Pakistan mein aap ka safar asaan banata hai. Hum aap ka plan samajh kar sahi gaari aur saaf intizam dete hain.",
      aboutText2: "Monthly package, office contract, shadi baraat ya northern Pakistan tour? Plot#11 Township sukkur 5, Sukkur par hamari team 24/7 dastiyab hai.",
      statLocal: "24/7",
      statLocation: `${BUSINESS_ADDRESS} · 24 Ghantay Khula`,
      statPersonal: "Zaati",
      statSupport: "Direct team madad",
      statFlexible: "Lachakdar",
      statPlans: "Monthly, contract aur daily",
      featureReady: "Safar ke liye tayyar gaariyan",
      featureReadyText: "Har safar ke liye munasib gaari.",
      featureClear: "Saaf arrangements",
      featureClearText: "WhatsApp ya Gmail se fori booking.",
      servicesEyebrow: "Apne andaaz mein safar",
      servicesHeading: "Apni zaroorat ki service chunein.",
      servicesIntro: "Monthly plans, corporate contracts, daily trips, shadi baraat, tour packages aur driver-only service.",
      badgeMostRequested: "★ Sab se zyada pasandida",
      badgeBestOption: "♛ Behtareen intekhab",
      serviceMonthly: "Monthly rental",
      serviceMonthlyText: "Muqarrar mahana kiraya, bharosemand gaari aur aap ki tareekhon ke mutabiq plan.",
      serviceMonthlyTags: ["Fixed monthly rate", "Dependable vehicle", "Flexible dates"],
      serviceMonthlyLink: "Mahana kiraya poochein",
      serviceContract: "Contract-based rental",
      serviceContractText: "Daftaron, teams aur karobaron ke liye taweel muddati contracts, tay shuda kiraye aur regular gaariyan.",
      serviceContractTags: ["Agreed rates", "Regular vehicles", "Offices & teams"],
      serviceContractLink: "Contract par baat karein",
      serviceDaily: "Daily rental",
      serviceDailyText: "Ek din ke kaam, meetings ya weekend drive ke liye gaari.",
      serviceDailyLink: "Daily rental plan karein",
      serviceWedding: "Wedding & baraat cars",
      serviceWeddingText: "Dulha dulhan ke liye saji hui gaariyan aur baraat o khandan ke liye extra gaariyan.",
      serviceWeddingLink: "Wedding cars book karein",
      serviceTour: "Tour packages",
      serviceTourText: "Murree, Naran, Hunza, Lahore, Islamabad aur mazeed ilaqon ke liye gaari aur driver.",
      serviceTourLink: "Tour plan karein",
      serviceDriverOnly: "Driver-only service",
      serviceDriverOnlyText: "Aap ki apni gaari, hamara tajurbakar driver — rozana ya mahana buniyad par.",
      serviceDriverOnlyLink: "Driver hire karein",
      bookingEyebrow: "Paanch asaan qadam",
      bookingHeading: "Apna safar plan karte hain.",
      bookingIntro: "Kuch tafseelat dein. Hamari team dastiyabi aur behtareen kiraye ki tasdeeq karegi.",
      back: "← Wapas",
      continue: "Aagay →",
      journeySummary: "Aap ka safar",
      pickupShort: "Pick-up",
      notSet: "Abhi nahi",
      dates: "Tareekhein",
      rentalPeriod: "Muddat",
      rate: "24/7 Desk",
      bookingConfirmed: "Booking ki tasdeeq hamari team karti hai.",
      stepVehicle: "Gaari",
      stepTrip: "Safar",
      stepService: "Andaaz",
      stepDetails: "Tafseelat",
      stepReview: "Jaiza",
      stepChooseVehicle: "Apni gaari chunein",
      stepVehicleHint: "Kiraye ki tasdeeq hamari team karegi.",
      stepTripHeading: "Kahan aur kab?",
      dropoffLocation: "Drop-off ki jagah",
      dropoffPlaceholder: "Manzil",
      stepServiceHeading: "Rental ka andaaz chunein",
      selfDrive: "Khud drive karein",
      withDriver: "Driver ke saath",
      stepDetailsHeading: "Raabtay ki tafseelat",
      fullName: "Poora naam",
      phone: "Phone / WhatsApp",
      email: "Email",
      stepReviewHeading: "Darkhwast ka jaiza",
      reviewIntro: "Hamari team dastiyabi aur aakhri kiraye ki tasdeeq karegi.",
      enterLocations: "Pick-up, drop-off aur durust tareekhein darj karein.",
      chooseCarError: "Aagay barhne ke liye gaari chunein.",
      chooseRentalError: "Rental ka andaaz chunein.",
      enterDetailsError: "Naam, phone aur email darj karein.",
      validEmailError: "Durust email darj karein.",
      requestReady: "Aap ki booking darkhwast tayyar hai. Neeche WhatsApp ya Gmail se bhejein:",
      whatsappSendBtn: `WhatsApp ${BUSINESS_PHONE_DISPLAY} ↗`,
      gmailSendBtn: "Gmail se bhejein ↗",
      mailtoFallbackBtn: "Email App kholein ↗",
      requestPrepared: "Darkhwast tayyar ✓",
      dayCount: "din",
      galleryEyebrow: "Qareeb se, poori tafseel",
      galleryHeading: "Hamari gaariyon se miliye.",
      galleryIntro: "Har gaari ki tasveer barabar frame mein hai. Bari tasveer dekhne ke liye tap karein.",
      groupRevo: "Toyota Hilux Revo",
      groupRevoIntro: "2026 Revo ke exterior, cabin aur desert safar ki tasaveer.",
      groupVigo: "Toyota Hilux Vigo",
      groupVigoIntro: "Classic Hilux Vigo ke aglay aur pichlay manazir.",
      groupCompact: "Compact 4×4 gaariyan",
      groupCompactIntro: "Collection mein Jimny aur Jeep Sierra ki tasaveer.",
      photoBuilding: "2026 Revo · Teen-chauthai view",
      photoDashboard: "2026 Revo · Dashboard aur cockpit",
      photoDesertRear: "2026 Revo · Sehra, pichla view",
      photoDesertSide: "2026 Revo · Sehra, side view",
      photoFrontSeats: "2026 Revo · Agli seats",
      photoFront: "2026 Revo · Agla view",
      photoRearAngle: "2026 Revo · Pichla teen-chauthai view",
      photoRearExterior: "2026 Revo · Exterior",
      photoRearSeat: "2026 Revo · Pichli seats",
      photoWheel: "2026 Revo · Tyre detail",
      photoRevoFrontSand: "Revo · Rait par agla view",
      photoRevoRearHouse: "Revo · Office par pichla view",
      photoRevoRearSand: "Revo · Rait par pichla view",
      photoRevoSideFront: "Revo · Side profile",
      photoVigoFront: "Hilux Vigo · Agla view",
      photoVigoRear: "Hilux Vigo · Pichla view",
      photoJimnyFront: "Jimny · Agla view",
      photoJimnySide: "Jimny · Side profile",
      photoSierra: "Jeep Sierra · Agla view",
      photoJeepCity: "Jeep · Shehri view",
      toyotaLogo: "AD Rent a Car logo",
      calloutEyebrow: "Monthly aur corporate packages",
      calloutHeading: "Mahana packages ke baare mein poochein.",
      calloutText: "Apna route aur tareekhein batayein. Hum aap ke liye fixed monthly plan ya contract tayyar kareinge.",
      talkTeam: "Team se baat karein",
      contactEyebrow: "Hum se rabta asaan hai",
      contactHeading: "Apne safar ke baare mein baat karein.",
      contactIntro: "WhatsApp ya Gmail se booking bhejein, 24/7 call karein ya Sukkur office tashreef laayein.",
      office: "Office ka pata",
      officeMap: "Google Maps par kholein ↗",
      chatWhatsAppLink: `WhatsApp ${BUSINESS_PHONE_DISPLAY} ↗`,
      composeGmailLink: "Gmail kholein ↗",
      hoursLabel: "Auqaat",
      hoursValue: BUSINESS_HOURS,
      viewMap: "Google Maps dekhein",
      contactFormEyebrow: "Fori Booking aur Maloomat",
      sendMessage: "Booking ya paigham bhejein",
      formDualNote: "Apne safar ki tafseelat bharein aur WhatsApp ya Gmail / Email ke zariye bhejein.",
      yourName: "Aap ka poora naam",
      serviceTypeLabel: "Service ki qisam",
      preferredDateLabel: "Tareekh",
      pickupCityLabel: "Pickup shehar / jagah",
      notesLabel: "Notes aur gaari ki pasand",
      messagePlaceholder: "Gaari (Revo, Vigo, Jimny), muddat, manzil ya khas zaroorat likhein...",
      sendViaWhatsApp: "WhatsApp par bhejein",
      sendViaGmail: "Gmail / Email par bhejein",
      contactValidationError: "Meherbani kar ke naam, phone, service, pickup jagah aur tareekh darj karein.",
      whatsappOpenedNote: "WhatsApp paigham tayyar hai! Agar tab na khulay to neeche click karein:",
      gmailOpenedNote: "Gmail compose tayyar hai! Mobile ya desktop email app ke liye neeche fallback link bhi maujood hai:",
      explore: "Dekhein",
      planJourney: "Safar plan karein",
      footerIntro: "Bharosemand gaariyan, monthly plans, corporate contracts, wedding cars aur Pakistan tour packages — 24 ghantay khidmat.",
      footerPlan: "Apni tareekhon ke liye gaari chunein aur WhatsApp ya Gmail par bhejein.",
      startBooking: "WhatsApp / Gmail se book karein ↗",
      assistantButton: "AD AI se poochein",
      assistantName: "AD Rent a Car AI",
      assistantLocal: "Gemini AI Assistant · 24/7 Madad",
      chatPlaceholder: "Monthly rates, tours ya gaari poochein",
      chatGreeting: `Assalam-o-Alaikum! ${BUSINESS_NAME} (Sukkur, 24/7) mein khush amdeed. Mujh se Monthly, Contract, Daily, Wedding & baraat, Murree/Naran/Hunza tours, Driver-only service ya Revo, Vigo aur Jimny ke baare mein poochein.`,
      chipFleet: "Monthly aur contracts",
      chipRates: "Tour packages",
      chipRoute: "Wedding aur baraat",
      chipContact: "Raabta aur pata",
      chatRevo: `Toyota Hilux Revo hamari kushada 4×4 pickup (Automatic, Diesel, 5 seats) hai — corporate contracts, tours aur off-road ke liye behtareen. ${BUSINESS_PHONE_DISPLAY} par rabta karein.`,
      chatVigo: `Toyota Hilux Vigo classic 4×4 pickup (Manual, Diesel, 5 seats) hai — kaam, family aur lambay safar ke liye amli intikhab.`,
      chatCompact: `Compact 4×4 mein Suzuki Jimny aur Jeep Sierra shamil hain — shehri aur tang raaston ke liye behtareen.`,
      chatRates: `Kiraya service, tareekh aur route par munhasir hai. Fori rate ke liye ${BUSINESS_PHONE_DISPLAY} par WhatsApp/call karein ya ${BUSINESS_EMAIL} par email karein.`,
      chatMonthly: `Monthly rental mein fixed mahana kiraya aur bharosemand gaari milti hai. Contract-based rental offices aur companies ke liye best hai. ${BUSINESS_PHONE_DISPLAY} par rabta karein!`,
      chatWedding: `Shadi aur baraat ke liye saji hui gaariyan aur family vehicles dastiyab hain. Apni event date ${BUSINESS_PHONE_DISPLAY} par share karein.`,
      chatTour: `Murree, Naran, Hunza, Lahore aur Islamabad tour packages gaari aur driver ke saath available hain.`,
      chatDriver: `Driver-only service mein aap ki apni gaari aur hamara professional driver daily ya monthly buniyad par milta hai.`,
      chatContact: `${BUSINESS_NAME} 24/7 dastiyab hai:\n• Phone / WhatsApp: ${BUSINESS_PHONE_DISPLAY}\n• Email: ${BUSINESS_EMAIL}\n• Pata: ${BUSINESS_ADDRESS}`,
      chatFallback: `Main Monthly, Contract, Daily, Wedding, Tour packages aur Driver-only services aur fleet ke baare mein madad kar sakta hoon. Raabta: ${BUSINESS_PHONE_DISPLAY}`,
      chatLink: `WhatsApp ${BUSINESS_PHONE_DISPLAY} ↗`,
      chatEmailLink: `Email ${BUSINESS_EMAIL} ↗`,
      waPrefill: `Assalam-o-Alaikum ${BUSINESS_NAME}, mujhe gaari rent par chahiye. Meherbani kar ke dastiyabi aur kiraya batayein.`,
      offlineAction: `WhatsApp, Gmail aur AI chat ke liye internet zaroori hai. Offline rabtay ke liye ${BUSINESS_PHONE_DISPLAY} par call karein.`
    },
    sd: {
      topline: `${BUSINESS_ADDRESS} · 24 ڪلاڪ کليل (سومر – آچر)`,
      callWhatsApp: "ڪال / واٽس ايپ",
      brandTag: "توهان جو سفر، توهان جي پسند",
      navHome: "گهر",
      navFleet: "گاڏيون",
      navAbout: "اسان بابت",
      navServices: "سهولتون",
      navBooking: "بڪنگ",
      navGallery: "تصويرون",
      navContact: "رابطو",
      bookVehicle: "گاڏي بڪ ڪريو",
      languageLabel: "ٻولي",
      themeLabel: "رنگ",
      openNav: "مينيو کوليو",
      closeNav: "مينيو بند ڪريو",
      closeAssistant: "مددگار بند ڪريو",
      closeImage: "تصوير بند ڪريو",
      langRoman: "رومن اردو",
      langSindhi: "سنڌي",
      langEnglish: "انگريزي",
      langUrdu: "اردو",
      themeDesert: "ريت جهڙو ۽ ڪارو",
      themeMidnight: "رات جهڙو ڪارو ۽ سون",
      themeAlpine: "سائو ۽ ڪريم",
      themeCrimson: "ڳاڙهو ۽ ڀورو",
      themeCobalt: "نيرو ۽ چاندي",
      themeTerracotta: "مٽيءَ جهڙو نارنگي ۽ ڪريم",
      themeTeal: "فيروزي ۽ ڪارو",
      themeEspresso: "ڪافي رنگ ۽ هلڪو سونهري",
      heroEyebrow: "سکر، پاڪستان · 24 ڪلاڪ کليل",
      heroTitle: "سٺي گاڏي.<br>هر رستي لاءِ.",
      heroText: "شهر جي سفر ۽ ڪاروباري معاهدن کان وٺي مري، ناران ۽ هنزه جي سير تائين، AD Rent a Car سان 24/7 ڀروسي جوڳي خدمت حاصل ڪريو.",
      exploreFleet: "گاڏيون ڏسو",
      ourServices: "سهولتون ڏسو",
      pointDaily: "ماهوار، معاهدو ۽ روزانو ڪرايو",
      pointDriver: "شادي، ٽوئر ۽ ڊرائيور سروس",
      pointSupport: `24 ڪلاڪ کليل · ${BUSINESS_PHONE_DISPLAY}`,
      inspectImage: "وڏي تصوير ڏسڻ لاءِ دٻايو",
      quickTitle: "ايندڙ سفر جو منصوبو ٺاهيو",
      quickSub: "شروع ڪرڻ لاءِ ٿوري ڄاڻ ڏيو",
      pickupLocation: "کڻڻ جي جاءِ",
      pickupPlaceholder: "Plot#11 Township sukkur 5, Sukkur",
      startDate: "کڻڻ جي تاريخ",
      endDate: "واپسي جي تاريخ",
      vehicle: "گاڏي",
      chooseVehicle: "گاڏي چونڊيو",
      planBooking: "بڪنگ شروع ڪريو →",
      fleetEyebrow: "توهان جي سفر لاءِ",
      fleetHeading: "هر رستي لاءِ سٺي گاڏي.",
      fleetIntro: "گاڏي ۽ تاريخون چونڊيو. سکر جي اسان جي ٽيم ماهوار، معاهدي يا روزاني ڪرايي ۾ مدد ڪندي.",
      ratesTitle: "صاف ڳالهه، ٽيم کان پڪي.",
      ratesText: `ڪرايو تاريخن ۽ رستي تي آهي. موجودگي ۽ قيمت لاءِ ${BUSINESS_PHONE_DISPLAY} تي ڪال يا واٽس ايپ ڪريو.`,
      askRates: "ڪرايو پڇو",
      availability: "24/7 موجود",
      seats: "سيٽون",
      automatic: "آٽوميٽڪ",
      manual: "مينوئل",
      diesel: "ڊيزل",
      petrol: "پيٽرول",
      callForRates: "ڪرايو پڇڻ لاءِ ڪال ڪريو",
      dailyMonthly: "ماهوار · معاهدو · روزانو",
      bookNow: "بڪ ڪريو",
      nameRevo: "ٽويوٽا هيلڪس ريوو",
      nameVigo: "ٽويوٽا هيلڪس ويگو",
      nameCompact: "سوزوڪي / جيپ سيرا / جمني",
      carRevoType: "ڊبل ڪيبن پڪ اَپ · 4×4",
      carRevoText: "وڏي ڊبل ڪيبن ۽ مضبوط 4×4 گاڏي — ڊگهي سفر، آفيس معاهدن ۽ کليل رستن لاءِ.",
      carVigoType: "ڪلاسڪ ڊبل ڪيبن پڪ اَپ · 4×4",
      carVigoText: "خاندان، ڪم ۽ روزاني سفر لاءِ وڏي ڪيبن واري هيلڪس.",
      carCompactType: "ننڍي 4×4 · جمني ۽ سيرا",
      carCompactText: "ننڍي گاڏي، جيڪا شهر ۽ سوڙهن رستن تي هلائڻ ۾ سولي آهي.",
      aboutPhoto: "واريءَ واري رستي تي هيلڪس ريوو",
      aboutEyebrow: "مقامي اعتماد، سڄي پاڪستان ۾ خدمت",
      aboutHeading: "اسان توهان جو سفر آسان ڪريون ٿا.",
      aboutText1: "AD Rent a Car سکر ۽ سڄي پاڪستان ۾ سفر سولو بڻائي ٿي. اسان مناسب گاڏي چونڊڻ ۽ صاف بندوبست ۾ مدد ڪريون ٿا.",
      aboutText2: "ماهوار پلان، آفيس معاهدو، شادي برات يا اتر پاڪستان جو سير؟ Plot#11 Township sukkur 5 تي اسان جي ٽيم 24/7 حاضر آهي.",
      statLocal: "24/7",
      statLocation: `${BUSINESS_ADDRESS} · 24 ڪلاڪ کليل`,
      statPersonal: "سڌي ڳالهه",
      statSupport: "ٽيم جي سڌي مدد",
      statFlexible: "چونڊ",
      statPlans: "ماهوار، معاهدو ۽ روزانو",
      featureReady: "سفر لاءِ گاڏيون",
      featureReadyText: "هر سفر لاءِ مناسب گاڏي.",
      featureClear: "صاف بندوبست",
      featureClearText: "واٽس ايپ يا جي ميل سان سولي بڪنگ.",
      servicesEyebrow: "پنهنجي مرضيءَ سان سفر",
      servicesHeading: "ضرورت جي سهولت چونڊيو.",
      servicesIntro: "ماهوار پلان، ڪاروباري معاهدا، روزاني سواري، شاديون، ٽوئر پيڪيجز ۽ ڊرائيور سروس.",
      badgeMostRequested: "★ سڀ کان وڌيڪ گهرج",
      badgeBestOption: "♛ بهترين چونڊ",
      serviceMonthly: "ماهوار ڪرايو (Monthly rental)",
      serviceMonthlyText: "مقرر ماهوار ڪرايو، ڀروسي جوڳي گاڏي ۽ توهان جي تاريخن مطابق بندوبست.",
      serviceMonthlyTags: ["مقرر ماهوار ريٽ", "ڀروسي جوڳي گاڏي", "لچڪدار تاريخون"],
      serviceMonthlyLink: "ماهوار ريٽ پڇو",
      serviceContract: "معاهدي وارو ڪرايو (Contract-based)",
      serviceContractText: "آفيسن، ٽيمن ۽ ڪاروبار لاءِ طئي ٿيل ريٽن ۽ باقاعده گاڏين سان ڊگهي مدي جا معاهدا.",
      serviceContractTags: ["طئي ٿيل ريٽ", "باقاعده گاڏيون", "آفيس ۽ ٽيمون"],
      serviceContractLink: "معاهدي تي ڳالهايو",
      serviceDaily: "روزانو ڪرايو (Daily rental)",
      serviceDailyText: "هڪ ڏينهن جي ڪم، ملاقات يا گهمڻ لاءِ گاڏي.",
      serviceDailyLink: "روزانو ڪرايو پڇو",
      serviceWedding: "شادي ۽ برات گاڏيون",
      serviceWeddingText: "گهوٽ ۽ ڪنوار لاءِ سجايل گاڏيون ۽ برات و خاندان لاءِ گاڏيون.",
      serviceWeddingLink: "شادي جون گاڏيون بڪ ڪريو",
      serviceTour: "ٽوئر پيڪيجز (Tour packages)",
      serviceTourText: "مري، ناران، هنزه، لاهور، اسلام آباد ۽ ٻين شهرن لاءِ گاڏي ۽ ڊرائيور.",
      serviceTourLink: "ٽوئر پلان ڪريو",
      serviceDriverOnly: "رڳو ڊرائيور سروس (Driver-only)",
      serviceDriverOnlyText: "توهان جي پنهنجي گاڏي، اسان جو ماهر ڊرائيور — روزانو يا ماهوار.",
      serviceDriverOnlyLink: "ڊرائيور حاصل ڪريو",
      bookingEyebrow: "پنج آسان قدم",
      bookingHeading: "اچو، سفر جو منصوبو ٺاهيون.",
      bookingIntro: "ٿوري ڄاڻ ڏيو. اسان جي ٽيم گاڏي ۽ ڪرايو پڪو ڪندي.",
      back: "← پوئتي",
      continue: "اڳتي →",
      journeySummary: "توهان جو سفر",
      pickupShort: "کڻڻ",
      notSet: "اڃا نه",
      dates: "تاريخون",
      rentalPeriod: "مدو",
      rate: "24/7 ڊيسڪ",
      bookingConfirmed: "بڪنگ جي پڪ اسان جي ٽيم ڪندي.",
      stepVehicle: "گاڏي",
      stepTrip: "سفر",
      stepService: "طريقو",
      stepDetails: "توهان جي ڄاڻ",
      stepReview: "جائزو",
      stepChooseVehicle: "گاڏي چونڊيو",
      stepVehicleHint: "ڪرايو اسان جي ٽيم پڪو ڪندي.",
      stepTripHeading: "ڪٿي ۽ ڪڏهن؟",
      dropoffLocation: "ڇڏڻ جي جاءِ",
      dropoffPlaceholder: "منزل",
      stepServiceHeading: "هلائڻ جو طريقو چونڊيو",
      selfDrive: "پاڻ هلائيندس",
      withDriver: "ڊرائيور سان",
      stepDetailsHeading: "توهان سان رابطو",
      fullName: "پورو نالو",
      phone: "فون / واٽس ايپ",
      email: "اي ميل",
      stepReviewHeading: "درخواست ڏسو",
      reviewIntro: "ٽيم گاڏي ۽ آخري ڪرايو پڪو ڪندي.",
      enterLocations: "کڻڻ ۽ ڇڏڻ جي جاءِ ۽ صحيح تاريخون ڏيو.",
      chooseCarError: "اڳتي وڌڻ لاءِ گاڏي چونڊيو.",
      chooseRentalError: "هلائڻ جو طريقو چونڊيو.",
      enterDetailsError: "نالو، فون ۽ اي ميل ڏيو.",
      validEmailError: "صحيح اي ميل لکو.",
      requestReady: "توهان جي بڪنگ درخواست تيار آهي. واٽس ايپ يا جي ميل سان موڪليو:",
      whatsappSendBtn: `واٽس ايپ ${BUSINESS_PHONE_DISPLAY} ↗`,
      gmailSendBtn: "جي ميل سان موڪليو ↗",
      mailtoFallbackBtn: "اي ميل ايپ کوليو ↗",
      requestPrepared: "درخواست تيار ✓",
      dayCount: "ڏينهن",
      galleryEyebrow: "تصويرون ويجهو ڏسو",
      galleryHeading: "اسان جون گاڏيون.",
      galleryIntro: "هر تصوير هڪجهڙي فريم ۾ آهي. وڏي تصوير لاءِ دٻايو.",
      groupRevo: "ٽويوٽا هيلڪس ريوو",
      groupRevoIntro: "2026 ريوو جون ٻاهريون ۽ اندر جون تصويرون.",
      groupVigo: "ٽويوٽا هيلڪس ويگو",
      groupVigoIntro: "هيلڪس ويگو جون اڳيان ۽ پويان تصويرون.",
      groupCompact: "ننڍيون 4×4 گاڏيون",
      groupCompactIntro: "جمني ۽ جيپ سيرا جون تصويرون.",
      photoBuilding: "2026 ريوو · سامهون کان پاسيرو",
      photoDashboard: "2026 ريوو · ڊيش بورڊ ۽ ڪيبن",
      photoDesertRear: "2026 ريوو · ريگستان ۾ پويان کان",
      photoDesertSide: "2026 ريوو · ريگستان ۾ پاسي کان",
      photoFrontSeats: "2026 ريوو · اڳيون سيٽون",
      photoFront: "2026 ريوو · سامهون کان",
      photoRearAngle: "2026 ريوو · پويان کان پاسيرو",
      photoRearExterior: "2026 ريوو · ٻاهريون تصوير",
      photoRearSeat: "2026 ريوو · پويون سيٽون",
      photoWheel: "2026 ريوو · ڦيٿي جي تصوير",
      photoRevoFrontSand: "ريوو · واريءَ تي سامهون کان",
      photoRevoRearHouse: "ريوو · آفيس وٽ پويان کان",
      photoRevoRearSand: "ريوو · واريءَ تي پويان کان",
      photoRevoSideFront: "ريوو · پاسي کان",
      photoVigoFront: "هيلڪس ويگو · سامهون کان",
      photoVigoRear: "هيلڪس ويگو · پويان کان",
      photoJimnyFront: "جمني · سامهون کان",
      photoJimnySide: "جمني · پاسي کان",
      photoSierra: "جيپ سيرا · سامهون کان",
      photoJeepCity: "جيپ · شهر ۾",
      toyotaLogo: "AD Rent a Car جو نشان",
      calloutEyebrow: "ماهوار ۽ ڪارپوريٽ پيڪيجز",
      calloutHeading: "ماهوار ڪرايي بابت پڇو.",
      calloutText: "پنهنجو رستو ۽ تاريخون ٻڌايو. اسان مناسب پيڪيج تيار ڪنداسين.",
      talkTeam: "ٽيم سان ڳالهايو",
      contactEyebrow: "اسان سان رابطو سولو آهي",
      contactHeading: "پنهنجي سفر بابت ڳالهايو.",
      contactIntro: "واٽس ايپ يا جي ميل ذريعي بڪنگ ڪريو، يا 24/7 ڪال ڪريو.",
      office: "آفيس جو پتو",
      officeMap: "گوگل ميپس تي کوليو ↗",
      chatWhatsAppLink: `واٽس ايپ ${BUSINESS_PHONE_DISPLAY} ↗`,
      composeGmailLink: "جي ميل کوليو ↗",
      hoursLabel: "وقت",
      hoursValue: BUSINESS_HOURS,
      viewMap: "نقشو ڏسو",
      contactFormEyebrow: "فوري بڪنگ ۽ پڇا",
      sendMessage: "بڪنگ يا پيغام موڪليو",
      formDualNote: "تفصيل ڀريو ۽ واٽس ايپ يا جي ميل / اي ميل ذريعي موڪليو.",
      yourName: "توهان جو پورو نالو",
      serviceTypeLabel: "سهولت جو قسم",
      preferredDateLabel: "تاريخ",
      pickupCityLabel: "کڻڻ جو شهر / جاءِ",
      notesLabel: "نوٽس ۽ گاڏي جي پسند",
      messagePlaceholder: "گاڏي، ڏينهن يا منزل بابت لکو...",
      sendViaWhatsApp: "واٽس ايپ تي موڪليو",
      sendViaGmail: "جي ميل / اي ميل تي موڪليو",
      contactValidationError: "مهرباني ڪري نالو، فون، سهولت، جاءِ ۽ تاريخ ڀريو.",
      whatsappOpenedNote: "واٽس ايپ پيغام تيار آهي! هيٺ لنڪ پڻ موجود آهي:",
      gmailOpenedNote: "جي ميل پيغام تيار آهي! هيٺ اي ميل ايپ جو لنڪ پڻ موجود آهي:",
      explore: "ڏسو",
      planJourney: "سفر ٺاهيو",
      footerIntro: "سٺيون گاڏيون، ماهوار پلان، معاهدا، شاديون ۽ پاڪستان ٽوئر پيڪيجز — 24 ڪلاڪ.",
      footerPlan: "تاريخون چونڊي واٽس ايپ يا جي ميل ذريعي موڪليو.",
      startBooking: "واٽس ايپ / جي ميل سان بڪ ڪريو ↗",
      assistantButton: "AD AI کان پڇو",
      assistantName: "AD Rent a Car AI",
      assistantLocal: "Gemini AI مددگار · 24/7",
      chatPlaceholder: "ماهوار ريٽ، ٽوئر يا گاڏي پڇو",
      chatGreeting: `اسلام عليڪم! ${BUSINESS_NAME} سکر ۾ ڀليڪار. ماهوار، معاهدي، روزاني، شادي برات، ٽوئر پيڪيجز، ڊرائيور يا گاڏين بابت پڇو.`,
      chipFleet: "ماهوار ۽ معاهدا",
      chipRates: "ٽوئر پيڪيجز",
      chipRoute: "شادي ۽ برات",
      chipContact: "رابطو ۽ پتو",
      chatRevo: `ٽويوٽا هيلڪس ريوو (Automatic، Diesel، 5 سيٽون) ڊگهي سفر، معاهدن ۽ ٽوئرن لاءِ بهترين آهي. رابطو: ${BUSINESS_PHONE_DISPLAY}`,
      chatVigo: `ٽويوٽا هيلڪس ويگو (Manual، Diesel، 5 سيٽون) خاندان ۽ ڪم لاءِ ڀروسي جوڳي گاڏي آهي.`,
      chatCompact: `جمني ۽ جيپ سيرا شهر ۽ سوڙهن رستن لاءِ بهترين آهن.`,
      chatRates: `ڪرايو سهولت، تاريخن ۽ رستي مطابق هوندو آهي. ${BUSINESS_PHONE_DISPLAY} يا ${BUSINESS_EMAIL} تي رابطو ڪريو.`,
      chatMonthly: `ماهوار ڪرايو ۽ آفيس معاهدا مناسب ريٽن تي دستياب آهن. ${BUSINESS_PHONE_DISPLAY} تي واٽس ايپ ڪريو.`,
      chatWedding: `شادي ۽ برات لاءِ سجايل گاڏيون دستياب آهن. ${BUSINESS_PHONE_DISPLAY} تي تاريخ پڪي ڪريو.`,
      chatTour: `مري، ناران، هنزه، لاهور ۽ اسلام آباد جا ٽوئر پيڪيجز ڊرائيور سميت موجود آهن.`,
      chatDriver: `توهان جي پنهنجي گاڏيءَ لاءِ ماهر ڊرائيور روزانو يا ماهوار بنياد تي دستياب آهي.`,
      chatContact: `${BUSINESS_NAME} (24/7):\n• فون / واٽس ايپ: ${BUSINESS_PHONE_DISPLAY}\n• اي ميل: ${BUSINESS_EMAIL}\n• پتو: ${BUSINESS_ADDRESS}`,
      chatFallback: `ماهوار، معاهدو، روزانو، شادي، ٽوئر يا ڊرائيور سروس بابت پڇو. رابطو: ${BUSINESS_PHONE_DISPLAY}`,
      chatLink: `واٽس ايپ ${BUSINESS_PHONE_DISPLAY} ↗`,
      chatEmailLink: `اي ميل ${BUSINESS_EMAIL} ↗`,
      waPrefill: `سلام، مون کي ${BUSINESS_NAME} مان گاڏي ڪرايي تي گهرجي.`,
      offlineAction: `انٽرنيٽ کان سواءِ 24/7 ڪال ڪريو: ${BUSINESS_PHONE_DISPLAY}`
    },
    ur: {
      topline: `${BUSINESS_ADDRESS} · 24 گھنٹے کھلا (پیر – اتوار)`,
      callWhatsApp: "کال / واٹس ایپ",
      brandTag: "آپ کا سفر، آپ کا انداز",
      navHome: "ہوم",
      navFleet: "گاڑیاں",
      navAbout: "ہمارے بارے میں",
      navServices: "سہولیات",
      navBooking: "بکنگ",
      navGallery: "گیلری",
      navContact: "رابطہ",
      bookVehicle: "گاڑی بک کریں",
      languageLabel: "زبان",
      themeLabel: "رنگوں کا انداز",
      openNav: "مینو کھولیں",
      closeNav: "مینو بند کریں",
      closeAssistant: "اسسٹنٹ بند کریں",
      closeImage: "تصویر بند کریں",
      langRoman: "رومن اردو",
      langSindhi: "سندھی",
      langEnglish: "انگریزی",
      langUrdu: "اردو",
      themeDesert: "صحرا کی ریت اور چارکول",
      themeMidnight: "مڈنائٹ اونکس اور سونا",
      themeAlpine: "الپائن زمرد اور آئیوری",
      themeCrimson: "کرمزن ریلی اور سلیٹ",
      themeCobalt: "رائل کوبالٹ اور سلور",
      themeTerracotta: "سن سیٹ ٹیراکوٹا اور کریم",
      themeTeal: "سائبر ٹیل اور کاربن",
      themeEspresso: "گرم ایسپریسو اور شیمپین",
      heroEyebrow: "سکھر، پاکستان · 24 گھنٹے کھلا",
      heroTitle: "درست گاڑی۔<br>ہر راستے کے لیے۔",
      heroText: "شہری سفر اور کارپوریٹ معاہدوں سے لے کر مری، ناران اور ہنزہ کے ٹورز تک، AD Rent a Car کے ساتھ 24/7 قابلِ اعتماد سروس پائیں۔",
      exploreFleet: "گاڑیاں دیکھیں",
      ourServices: "ہماری سہولیات دیکھیں",
      pointDaily: "ماہانہ، کنٹریکٹ اور روزانہ کرایہ",
      pointDriver: "شادی، ٹورز اور ڈرائیور سروس",
      pointSupport: `24 گھنٹے سروس · ${BUSINESS_PHONE_DISPLAY}`,
      inspectImage: "تصویر دیکھنے کے لیے ٹیپ کریں",
      quickTitle: "اپنا اگلا سفر بنائیں",
      quickSub: "شروع کرنے کے لیے چند تفصیلات",
      pickupLocation: "پک اَپ کی جگہ",
      pickupPlaceholder: "Plot#11 Township sukkur 5, Sukkur",
      startDate: "پک اَپ کی تاریخ",
      endDate: "واپسی کی تاریخ",
      vehicle: "گاڑی",
      chooseVehicle: "گاڑی منتخب کریں",
      planBooking: "بکنگ کا منصوبہ →",
      fleetEyebrow: "آپ کے سفر کے لیے",
      fleetHeading: "ہر راستے کے لیے بہترین سواری۔",
      fleetIntro: "گاڑی اور تاریخیں منتخب کریں؛ سکھر میں ہماری ٹیم موزوں ماہانہ، کنٹریکٹ یا روزانہ کرایہ ترتیب دے گی۔",
      ratesTitle: "واضح منصوبہ، ٹیم سے تصدیق شدہ۔",
      ratesText: `کرایہ تاریخوں اور راستے پر منحصر ہے۔ معلومات کے لیے ${BUSINESS_PHONE_DISPLAY} پر کال یا واٹس ایپ کریں۔`,
      askRates: "کرایہ پوچھیں",
      availability: "24/7 دستیاب",
      seats: "نشستیں",
      automatic: "آٹومیٹک",
      manual: "مینول",
      diesel: "ڈیزل",
      petrol: "پیٹرول",
      callForRates: "بہترین کرائے کے لیے کال کریں",
      dailyMonthly: "ماہانہ · کنٹریکٹ · روزانہ",
      bookNow: "ابھی بک کریں",
      nameRevo: "ٹویوٹا ہائی لکس ریوو",
      nameVigo: "ٹویوٹا ہائی لکس ویگو",
      nameCompact: "سوزوکی / جیپ سیرا / جمنی",
      carRevoType: "ڈبل کیبن پک اَپ · 4×4",
      carRevoText: "کشادہ ڈبل کیبن، مضبوط سڑکی انداز اور آل ٹیرین صلاحیت — کارپوریٹ سفر اور طویل ٹورز کے لیے۔",
      carVigoType: "کلاسک ڈبل کیبن پک اَپ · 4×4",
      carVigoText: "خاندان، کام اور روزمرہ سفر کے لیے کشادہ کیبن والی کلاسک ہائی لکس۔",
      carCompactType: "کمپیکٹ 4×4 · جمنی اور سیرا",
      carCompactText: "چھوٹا سائز اور مضبوط 4×4 انداز — شہر، تنگ راستوں اور مہم جوئی کے لیے۔",
      aboutPhoto: "ریت پر ٹویوٹا ہائی لکس ریوو",
      aboutEyebrow: "مقامی اعتماد، پورے پاکستان میں خدمت",
      aboutHeading: "ہم سفر کو قریب تر بناتے ہیں۔",
      aboutText1: "AD Rent a Car سکھر اور پورے پاکستان میں آپ کا سفر آسان بناتی ہے۔ ہم مناسب گاڑی چننے اور واضح انتظامات میں مدد دیتے ہیں۔",
      aboutText2: "ماہانہ کرایہ، آفس کنٹریکٹ، شادی برات یا شمالی پاکستان کا ٹور؟ Plot#11 Township sukkur 5 پر ہماری ٹیم 24/7 دستیاب ہے۔",
      statLocal: "24/7",
      statLocation: `${BUSINESS_ADDRESS} · 24 گھنٹے کھلا`,
      statPersonal: "ذاتی",
      statSupport: "براہِ راست ٹیم مدد",
      statFlexible: "لچکدار",
      statPlans: "ماہانہ، کنٹریکٹ اور روزانہ",
      featureReady: "سفر کے لیے تیار گاڑیاں",
      featureReadyText: "ہر سفر کے لیے موزوں گاڑی۔",
      featureClear: "واضح انتظامات",
      featureClearText: "واٹس ایپ یا جی میل پر فوری بکنگ۔",
      servicesEyebrow: "اپنے انداز میں سفر",
      servicesHeading: "اپنی ضرورت کی مدد منتخب کریں۔",
      servicesIntro: "ماہانہ منصوبے، کارپوریٹ کنٹریکٹس، روزانہ سفر، شادیاں، ٹور پیکجز اور ڈرائیور سروس۔",
      badgeMostRequested: "★ سب سے زیادہ مقبول",
      badgeBestOption: "♛ بہترین انتخاب",
      serviceMonthly: "ماہانہ رینٹل (Monthly rental)",
      serviceMonthlyText: "مقرر ماہانہ کرایہ، قابلِ اعتماد گاڑی اور آپ کی تاریخوں کے مطابق منصوبہ۔",
      serviceMonthlyTags: ["مقرر ماہانہ کرایہ", "قابلِ اعتماد گاڑی", "لچکدار تاریخیں"],
      serviceMonthlyLink: "ماہانہ کرایہ پوچھیں",
      serviceContract: "کنٹریکٹ رینٹل (Contract-based)",
      serviceContractText: "دفاتر، ٹیموں اور کاروبار کے لیے طے شدہ نرخوں اور باقاعدہ گاڑیوں کے ساتھ طویل مدتی معاہدے۔",
      serviceContractTags: ["طے شدہ نرخ", "باقاعدہ گاڑیاں", "دفاتر اور ٹیمیں"],
      serviceContractLink: "معاہدے پر بات کریں",
      serviceDaily: "روزانہ رینٹل (Daily rental)",
      serviceDailyText: "ایک دن، چند ملاقاتوں یا ویک اینڈ ڈرائیو کے لیے گاڑی۔",
      serviceDailyLink: "روزانہ رینٹل بنائیں",
      serviceWedding: "شادی اور برات کاریں",
      serviceWeddingText: "دلہا دلہن کے لیے سجی ہوئی کاریں، اور برات و خاندان کے لیے گاڑیاں۔",
      serviceWeddingLink: "شادی کی گاڑیاں بک کریں",
      serviceTour: "ٹور پیکجز (Tour packages)",
      serviceTourText: "مری، ناران، ہنزہ، لاہور، اسلام آباد اور مزید مقامات، گاڑی اور ڈرائیور کے ساتھ۔",
      serviceTourLink: "ٹور کا منصوبہ بنائیں",
      serviceDriverOnly: "صرف ڈرائیور سروس (Driver-only)",
      serviceDriverOnlyText: "آپ کی اپنی کار، ہمارا پیشہ ور ڈرائیور — روزانہ یا ماہانہ بنیاد پر۔",
      serviceDriverOnlyLink: "ڈرائیور حاصل کریں",
      bookingEyebrow: "پانچ آسان مراحل",
      bookingHeading: "آئیے سفر کا منصوبہ بنائیں۔",
      bookingIntro: "چند تفصیلات دیں۔ ہماری ٹیم دستیابی اور بہترین کرائے کی تصدیق کرے گی۔",
      back: "← واپس",
      continue: "آگے →",
      journeySummary: "آپ کا سفر",
      pickupShort: "پک اَپ",
      notSet: "طے نہیں",
      dates: "تاریخیں",
      rentalPeriod: "مدت",
      rate: "24/7 ڈیسک",
      bookingConfirmed: "بکنگ کی تصدیق ہماری ٹیم کرتی ہے۔",
      stepVehicle: "گاڑی",
      stepTrip: "سفر",
      stepService: "انداز",
      stepDetails: "تفصیلات",
      stepReview: "جائزہ",
      stepChooseVehicle: "گاڑی منتخب کریں",
      stepVehicleHint: "کرائے کی تصدیق ہماری ٹیم کرے گی۔",
      stepTripHeading: "کہاں اور کب؟",
      dropoffLocation: "ڈراپ آف کی جگہ",
      dropoffPlaceholder: "منزل",
      stepServiceHeading: "کرائے کا انداز منتخب کریں",
      selfDrive: "خود ڈرائیو",
      withDriver: "ڈرائیور کے ساتھ",
      stepDetailsHeading: "رابطے کی تفصیلات",
      fullName: "پورا نام",
      phone: "فون / واٹس ایپ",
      email: "ای میل",
      stepReviewHeading: "درخواست کا جائزہ",
      reviewIntro: "ہماری ٹیم دستیابی اور حتمی کرائے کی تصدیق کرے گی۔",
      enterLocations: "جگہیں اور درست تاریخیں درج کریں۔",
      chooseCarError: "آگے جانے کے لیے گاڑی منتخب کریں۔",
      chooseRentalError: "کرائے کا انداز منتخب کریں۔",
      enterDetailsError: "نام، فون اور ای میل درج کریں۔",
      validEmailError: "درست ای میل درج کریں۔",
      requestReady: "آپ کی بکنگ درخواست تیار ہے۔ نیچے واٹس ایپ یا جی میل سے بھیجیں:",
      whatsappSendBtn: `واٹس ایپ ${BUSINESS_PHONE_DISPLAY} ↗`,
      gmailSendBtn: "جی میل سے بھیجیں ↗",
      mailtoFallbackBtn: "ای میل ایپ کھولیں ↗",
      requestPrepared: "درخواست تیار ✓",
      dayCount: "دن",
      galleryEyebrow: "قریب سے، مکمل تفصیل",
      galleryHeading: "گاڑیوں سے ملیے۔",
      galleryIntro: "ہر گاڑی کی تصویر یکساں فریم میں ہے۔ بڑی تصویر کے لیے ٹیپ کریں۔",
      groupRevo: "ٹویوٹا ہائی لکس ریوو",
      groupRevoIntro: "2026 ریوو کے بیرونی، کیبن اور صحرائی مناظر۔",
      groupVigo: "ٹویوٹا ہائی لکس ویگو",
      groupVigoIntro: "کلاسک ہائی لکس ویگو کے اگلے اور پچھلے مناظر۔",
      groupCompact: "کمپیکٹ 4×4 گاڑیاں",
      groupCompactIntro: "جمنی اور جیپ سیرا کی تصاویر۔",
      photoBuilding: "2026 ریوو · تین چوتھائی منظر",
      photoDashboard: "2026 ریوو · ڈیش بورڈ اور کاک پٹ",
      photoDesertRear: "2026 ریوو · صحرا، پچھلا منظر",
      photoDesertSide: "2026 ریوو · صحرا، پہلو کا منظر",
      photoFrontSeats: "2026 ریوو · اگلی نشستیں",
      photoFront: "2026 ریوو · اگلا منظر",
      photoRearAngle: "2026 ریوو · پچھلا تین چوتھائی منظر",
      photoRearExterior: "2026 ریوو · بیرونی منظر",
      photoRearSeat: "2026 ریوو · پچھلی نشستیں",
      photoWheel: "2026 ریوو · ٹائر کی تفصیل",
      photoRevoFrontSand: "ریوو · ریت پر اگلا منظر",
      photoRevoRearHouse: "ریوو · دفتر پر پچھلا منظر",
      photoRevoRearSand: "ریوو · ریت پر پچھلا منظر",
      photoRevoSideFront: "ریوو · پہلو کا منظر",
      photoVigoFront: "ہائی لکس ویگو · اگلا منظر",
      photoVigoRear: "ہائی لکس ویگو · پچھلا منظر",
      photoJimnyFront: "جمنی · اگلا منظر",
      photoJimnySide: "جمنی · پہلو کا منظر",
      photoSierra: "جیپ سیرا · اگلا منظر",
      photoJeepCity: "جیپ · شہری منظر",
      toyotaLogo: "AD Rent a Car لوگو",
      calloutEyebrow: "ماہانہ اور کارپوریٹ پیکجز",
      calloutHeading: "ماہانہ پیکجز کے بارے میں پوچھیں۔",
      calloutText: "اپنا راستہ اور تاریخیں بتائیں۔ ہم مقرر ماہانہ یا کنٹریکٹ پلان ترتیب دیں گے۔",
      talkTeam: "ٹیم سے بات کریں",
      contactEyebrow: "ہم سے رابطہ آسان ہے",
      contactHeading: "اپنے سفر کے بارے میں بات کریں۔",
      contactIntro: "واٹس ایپ یا جی میل سے بکنگ کریں، 24/7 کال کریں یا سکھر آفس آئیں۔",
      office: "دفتر کا پتہ",
      officeMap: "گوگل میپس پر کھولیں ↗",
      chatWhatsAppLink: `واٹس ایپ ${BUSINESS_PHONE_DISPLAY} ↗`,
      composeGmailLink: "جی میل کھولیں ↗",
      hoursLabel: "اوقات",
      hoursValue: BUSINESS_HOURS,
      viewMap: "نقشہ دیکھیں",
      contactFormEyebrow: "فوری بکنگ اور معلومات",
      sendMessage: "بکنگ یا پیغام بھیجیں",
      formDualNote: "سفر کی تفصیلات بھریں اور واٹس ایپ یا جی میل / ای میل پر بھیجیں۔",
      yourName: "آپ کا پورا نام",
      serviceTypeLabel: "سروس کی قسم",
      preferredDateLabel: "تاریخ",
      pickupCityLabel: "پک اَپ شہر / جگہ",
      notesLabel: "نوٹس اور گاڑی کی پسند",
      messagePlaceholder: "گاڑی، مدت، منزل یا خاص ضرورت لکھیں...",
      sendViaWhatsApp: "واٹس ایپ پر بھیجیں",
      sendViaGmail: "جی میل / ای میل پر بھیجیں",
      contactValidationError: "براہ کرم نام، فون، سروس، جگہ اور تاریخ درج کریں۔",
      whatsappOpenedNote: "واٹس ایپ پیغام تیار ہے! نیچے لنک پر کلک کریں:",
      gmailOpenedNote: "جی میل پیغام تیار ہے! نیچے ای میل ایپ کا لنک بھی موجود ہے:",
      explore: "دیکھیے",
      planJourney: "سفر کا منصوبہ",
      footerIntro: "قابلِ اعتماد گاڑیاں، ماہانہ پلان، کنٹریکٹ، شادی کاریں اور پاکستان ٹور پیکجز — 24 گھنٹے خدمت۔",
      footerPlan: "تاریخیں منتخب کر کے واٹس ایپ یا جی میل پر بھیجیں۔",
      startBooking: "واٹس ایپ / جی میل سے بک کریں ↗",
      assistantButton: "AD AI سے پوچھیں",
      assistantName: "AD Rent a Car AI",
      assistantLocal: "Gemini AI اسسٹنٹ · 24/7",
      chatPlaceholder: "ماہانہ کرایہ، ٹور یا گاڑی پوچھیں",
      chatGreeting: `السلام علیکم! ${BUSINESS_NAME} سکھر میں خوش آمدید۔ ماہانہ، کنٹریکٹ، روزانہ، شادی برات، ٹور پیکجز، ڈرائیور سروس یا گاڑیوں کے بارے میں پوچھیں۔`,
      chipFleet: "ماہانہ اور کنٹریکٹ",
      chipRates: "ٹور پیکجز",
      chipRoute: "شادی اور برات",
      chipContact: "رابطہ اور پتہ",
      chatRevo: `ٹویوٹا ہائی لکس ریوو (Automatic، Diesel، 5 نشستیں) کارپوریٹ، ٹورز اور آف روڈ کے لیے بہترین ہے۔ رابطہ: ${BUSINESS_PHONE_DISPLAY}`,
      chatVigo: `ٹویوٹا ہائی لکس ویگو (Manual، Diesel، 5 نشستیں) کام اور خاندانی سفر کے لیے قابلِ اعتماد انتخاب ہے۔`,
      chatCompact: `سوزوکی جمنی اور جیپ سیرا شہر اور تنگ راستوں کے لیے بہترین ہیں۔`,
      chatRates: `کرایہ سروس، تاریخوں اور راستے پر منحصر ہے۔ ${BUSINESS_PHONE_DISPLAY} یا ${BUSINESS_EMAIL} پر رابطہ کریں۔`,
      chatMonthly: `ماہانہ رینٹل اور کارپوریٹ کنٹریکٹس خصوصی نرخوں پر دستیاب ہیں۔ ${BUSINESS_PHONE_DISPLAY} پر واٹس ایپ کریں۔`,
      chatWedding: `شادی اور برات کے لیے سجی ہوئی گاڑیاں دستیاب ہیں۔ ${BUSINESS_PHONE_DISPLAY} پر رابطہ کریں۔`,
      chatTour: `مری، ناران، ہنزہ، لاہور اور اسلام آباد کے ٹور پیکجز گاڑی اور ڈرائیور کے ساتھ دستیاب ہیں۔`,
      chatDriver: `آپ کی اپنی کار کے لیے پیشہ ور ڈرائیور روزانہ یا ماہانہ بنیاد پر دستیاب ہے۔`,
      chatContact: `${BUSINESS_NAME} (24/7):\n• فون / واٹس ایپ: ${BUSINESS_PHONE_DISPLAY}\n• ای میل: ${BUSINESS_EMAIL}\n• پتہ: ${BUSINESS_ADDRESS}`,
      chatFallback: `ماہانہ، کنٹریکٹ، روزانہ، شادی، ٹور پیکجز یا ڈرائیور سروس کے بارے میں پوچھیں۔ رابطہ: ${BUSINESS_PHONE_DISPLAY}`,
      chatLink: `واٹس ایپ ${BUSINESS_PHONE_DISPLAY} ↗`,
      chatEmailLink: `ای میل ${BUSINESS_EMAIL} ↗`,
      waPrefill: `السلام علیکم، مجھے ${BUSINESS_NAME} سے گاڑی کرائے پر چاہیے۔`,
      offlineAction: `انٹرنیٹ کے بغیر 24/7 کال کریں: ${BUSINESS_PHONE_DISPLAY}`
    }
  };

  const CARS = [
    { id: "revo", name: "Toyota Hilux Revo", nameKey: "nameRevo", categoryKey: "carRevoType", textKey: "carRevoText", startingRate: "Starting from Rs 6,000/day", video: "assets/revo-video.mp4", poster: "assets/revo-side-front.webp", seats: 5, transmissionKey: "automatic", fuelKey: "diesel" },
    { id: "vigo", name: "Toyota Hilux Vigo", nameKey: "nameVigo", categoryKey: "carVigoType", textKey: "carVigoText", startingRate: "Starting from Rs 5,000/day", video: "assets/vigo-video.mp4", poster: "assets/vigo-front.webp", seats: 5, transmissionKey: "manual", fuelKey: "diesel" },
    { id: "compact", name: "Suzuki / Jeep Sierra / Jimny", nameKey: "nameCompact", categoryKey: "carCompactType", textKey: "carCompactText", startingRate: "Jimny from Rs 2,000/day · Jeep from Rs 3,000/day", video: "assets/jimny-video.mp4", poster: "assets/jimny-front-lawn.webp", seats: 4, transmissionKey: "manual", fuelKey: "petrol" }
  ];

  const GALLERY = [
    {
      heading: "groupRevo",
      intro: "groupRevoIntro",
      photos: [
        ["assets/revo-2026-building-angle.webp", "photoBuilding"],
        ["assets/revo-2026-dashboard.webp", "photoDashboard"],
        ["assets/revo-2026-desert-rear.webp", "photoDesertRear"],
        ["assets/revo-2026-desert-side.webp", "photoDesertSide"],
        ["assets/revo-2026-front-seats.webp", "photoFrontSeats"],
        ["assets/revo-2026-front.webp", "photoFront"],
        ["assets/revo-2026-rear-angle.webp", "photoRearAngle"],
        ["assets/revo-2026-rear-exterior.webp", "photoRearExterior"],
        ["assets/revo-2026-rear-seat.webp", "photoRearSeat"],
        ["assets/revo-2026-wheel.webp", "photoWheel"],
        ["assets/revo-front-sand.webp", "photoRevoFrontSand"],
        ["assets/revo-rear-house.webp", "photoRevoRearHouse"],
        ["assets/revo-rear-sand.webp", "photoRevoRearSand"],
        ["assets/revo-side-front.webp", "photoRevoSideFront"]
      ]
    },
    {
      heading: "groupVigo",
      intro: "groupVigoIntro",
      photos: [
        ["assets/vigo-front.webp", "photoVigoFront"],
        ["assets/vigo-rear.webp", "photoVigoRear"]
      ]
    },
    {
      heading: "groupCompact",
      intro: "groupCompactIntro",
      photos: [
        ["assets/jimny-front-lawn.webp", "photoJimnyFront"],
        ["assets/jimny-side.webp", "photoJimnySide"],
        ["assets/sierra-front.webp", "photoSierra"],
        ["assets/jeep-city.webp", "photoJeepCity"]
      ]
    }
  ];

  const SERVICE_OPTIONS = [
    "Monthly rental",
    "Contract-based rental",
    "Daily rental",
    "Wedding & baraat cars",
    "Tour packages",
    "Driver-only service"
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = prefersReducedMotion.matches;

  const dedicatedVideoIds = new Set(["revo", "vigo", "compact"]);
  function getVehicleVideoSources(car) {
    const additionalFallbacks = car.fallbackVideos
      || (dedicatedVideoIds.has(car.id) ? [] : CARS.filter(item => item !== car).map(item => item.video));
    return [...new Set([car.video, ...additionalFallbacks].filter(Boolean))];
  }

  function useNextVehicleVideo(video) {
    const sources = JSON.parse(video.dataset.videoSources || "[]");
    const nextIndex = Number(video.dataset.fallbackIndex || 0);
    video.closest(".vehicle-stage")?.classList.remove("video-ready");
    if (nextIndex >= sources.length) return;
    video.pause();
    video.dataset.fallbackIndex = String(nextIndex + 1);
    video.querySelector("source").src = sources[nextIndex];
    video.load();
    if (!reducedMotion) {
      video.play().catch(error => {
        if (!video.isConnected || (error.name === "AbortError" && video.paused)) return;
      });
    }
  }

  function ensureVideoLoop(video) {
    video.loop = true;
    video.addEventListener("ended", () => {
      video.currentTime = 0;
      if (reducedMotion) return;
      video.play().catch(() => {});
    });
  }

  function setupVehicleVideo(video) {
    ensureVideoLoop(video);
    const showReadyVideo = () => video.closest(".vehicle-stage")?.classList.add("video-ready");
    video.addEventListener("loadeddata", showReadyVideo);
    video.addEventListener("canplay", showReadyVideo);
    video.addEventListener("error", () => useNextVehicleVideo(video));
    if (reducedMotion) {
      video.pause();
      return;
    }
    const playWhenReady = () => {
      video.preload = "metadata";
      if (video.readyState === HTMLMediaElement.HAVE_NOTHING) video.load();
      video.play().catch(() => {});
    };
    if (!window.matchMedia("(max-width: 767px)").matches) {
      playWhenReady();
      return;
    }
    video.preload = "none";
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting && !document.hidden) playWhenReady();
        else video.pause();
      }), { rootMargin: "180px 0px", threshold: 0.01 });
      observer.observe(video);
    } else window.setTimeout(playWhenReady, 1200);
  }

  function fitImageFrame(image) {
    const frame = image.closest(".natural-image-frame");
    if (frame && image.naturalWidth && image.naturalHeight) {
      frame.style.aspectRatio = `${image.naturalWidth} / ${image.naturalHeight}`;
      frame.classList.add("is-sized");
    }
  }

  function fitImageFrames(root = document) {
    $$(".natural-image-frame img", root).forEach(fitImageFrame);
  }

  document.addEventListener("load", event => {
    if (event.target instanceof HTMLImageElement) fitImageFrame(event.target);
  }, true);

  let language = "en";
  let currentTheme = "desert";
  let bookingState = { step: 0, car: "", pickup: "", dropoff: "", start: "", end: "", mode: "", name: "", phone: "", email: "" };
  let chatHistory = [];
  let chatBusy = false;
  let chatHasUserMessage = false;

  function t(key) {
    return COPY[language]?.[key] ?? COPY.en[key] ?? key;
  }

  function persist(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }

  function readPreference(key, allowed, fallback) {
    try {
      const saved = localStorage.getItem(key);
      return allowed.includes(saved) ? saved : fallback;
    } catch {
      return fallback;
    }
  }

  function whatsappUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function gmailComposeUrl(subject, body) {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(BUSINESS_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function mailtoUrl(subject, body) {
    return `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function setTheme(theme, save = true) {
    currentTheme = THEME_KEYS.includes(theme) ? theme : "desert";
    document.body.dataset.theme = currentTheme;
    $("#theme-select").value = currentTheme;
    const themeMeta = $('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.content = getComputedStyle(document.body).getPropertyValue("--footer").trim();
    }
    if (save) persist("ad-rent-theme", currentTheme);
  }

  function setLanguage(nextLanguage, save = true) {
    language = Object.hasOwn(LANGUAGES, nextLanguage) ? nextLanguage : "en";
    document.documentElement.lang = LANGUAGES[language].html;
    document.documentElement.dir = LANGUAGES[language].dir;
    $("#language-select").value = language;
    $$("[data-i18n]").forEach(node => { node.innerHTML = t(node.dataset.i18n); });
    $$("[data-i18n-placeholder]").forEach(node => { node.placeholder = t(node.dataset.i18nPlaceholder); });
    $$("[data-alt-key]").forEach(node => { node.alt = t(node.dataset.altKey); });
    $$("[data-aria-label-key]").forEach(node => { node.setAttribute("aria-label", t(node.getAttribute("data-aria-label-key"))); });
    fillThemeSelect();
    fillQuickCarSelect();
    fillContactServiceSelect();
    renderFleet();
    renderServices();
    renderGallery();
    renderBooking();
    fitImageFrames();
    renderChat();
    updateWhatsAppHref();
    if (save) persist("ad-rent-language", language);
  }

  function fillThemeSelect() {
    const select = $("#theme-select");
    const value = currentTheme;
    const keys = ["themeDesert", "themeMidnight", "themeAlpine", "themeCrimson", "themeCobalt", "themeTerracotta", "themeTeal", "themeEspresso"];
    select.innerHTML = THEME_KEYS.map((theme, index) => `<option value="${theme}">${esc(t(keys[index]))}</option>`).join("");
    select.value = value;
  }

  function fillQuickCarSelect() {
    const select = $("#quick-car");
    const selected = select.value;
    select.innerHTML = `<option value="">${esc(t("chooseVehicle"))}</option>` + CARS.map(car => `<option value="${esc(car.name)}">${esc(t(car.nameKey))}</option>`).join("");
    select.value = CARS.some(car => car.name === selected) ? selected : "";
  }

  function fillContactServiceSelect() {
    const select = $("#contact-service");
    if (!select) return;
    const current = select.value || SERVICE_OPTIONS[0];
    const labels = [
      `${t("serviceMonthly")} (${t("badgeMostRequested")})`,
      `${t("serviceContract")} (${t("badgeBestOption")})`,
      t("serviceDaily"),
      t("serviceWedding"),
      t("serviceTour"),
      t("serviceDriverOnly")
    ];
    select.innerHTML = SERVICE_OPTIONS.map((value, idx) => `<option value="${esc(value)}">${esc(labels[idx])}</option>`).join("");
    select.value = SERVICE_OPTIONS.includes(current) ? current : SERVICE_OPTIONS[0];
  }

  function vehiclePreviewMarkup(car) {
    const [videoSource, ...fallbackSources] = getVehicleVideoSources(car);
    return `
      <img class="vehicle-poster photo-enhanced" src="${esc(car.poster)}" alt="" aria-hidden="true">
      <video class="vehicle-video" muted loop playsinline preload="none" data-vehicle-id="${esc(car.id)}" data-vehicle-name="${esc(t(car.nameKey))}" data-video-sources="${esc(JSON.stringify(fallbackSources))}" data-fallback-index="0" aria-hidden="true">
        <source src="${esc(videoSource || "")}" type="video/mp4">
      </video>
      <span class="plate-mask plate-mask-front" aria-hidden="true"></span>
      <span class="plate-mask plate-mask-rear" aria-hidden="true"></span>`;
  }

  /* Fleet card photo carousel (Awwwards): 3-5 photos per card, dots + prev/next.
     The video stays as the slide-0 overlay; photos are the navigable slides. */
  function fleetSlides(car) {
    const group = GALLERY[CARS.indexOf(car)] || { photos: [] };
    const seen = new Set();
    const list = [];
    const defaultCaption = car.id === "revo" ? "photoDesertSide" : car.id === "vigo" ? "photoVigoFront" : "photoJimnyFront";
    if (car.poster) { seen.add(car.poster); list.push([car.poster, defaultCaption]); }
    (group.photos || []).forEach(function (pair) {
      if (list.length >= 5 || seen.has(pair[0])) return;
      seen.add(pair[0]);
      list.push(pair);
    });
    return list;
  }

  function fleetStageMarkup(car) {
    const [videoSource, ...fallbackSources] = getVehicleVideoSources(car);
    const slides = fleetSlides(car);
    return `
      <video class="vehicle-video" muted loop playsinline preload="none" data-vehicle-id="${esc(car.id)}" data-vehicle-name="${esc(t(car.nameKey))}" data-video-sources="${esc(JSON.stringify(fallbackSources))}" data-fallback-index="0" aria-hidden="true">
        <source src="${esc(videoSource || "")}" type="video/mp4">
      </video>
      <span class="plate-mask plate-mask-front" aria-hidden="true"></span>
      <span class="plate-mask plate-mask-rear" aria-hidden="true"></span>
      ${slides.map(function (pair, idx) {
        return `<img class="vehicle-slide vehicle-slide-photo${idx === 0 ? " is-active" : ""}" src="${esc(pair[0])}" data-caption-key="${esc(pair[1])}" alt="" aria-hidden="true"${idx === 0 ? "" : ' loading="lazy"'} decoding="async">`;
      }).join("")}`;
  }

  function carouselControlsMarkup(car) {
    const slides = fleetSlides(car);
    if (slides.length < 2) return "";
    const dots = slides.map(function (pair, idx) {
      return `<button type="button" data-slide="${idx}" aria-label="Photo ${idx + 1} of ${slides.length}"></button>`;
    }).join("");
    return `
          <div class="car-carousel-nav">
            <button type="button" class="car-carousel-prev" data-slide-nav="-1" aria-label="Previous photo">‹</button>
            <button type="button" class="car-carousel-next" data-slide-nav="1" aria-label="Next photo">›</button>
          </div>
          <div class="car-carousel-dots">${dots}</div>`;
  }

  function wireCarCarousel(card) {
    if (!card) return;
    const slides = $$(".vehicle-slide-photo", card);
    if (slides.length < 2) return;
    const stage = $(".vehicle-stage", card);
    const video = $(".vehicle-video", card);
    let current = 0;
    const show = (index) => {
      current = ((index % slides.length) + slides.length) % slides.length;
      slides.forEach((s, idx) => s.classList.toggle("is-active", idx === current));
      $$(".car-carousel-dots button", card).forEach((d, idx) => {
        d.classList.toggle("is-active", idx === current);
        d.setAttribute("aria-current", idx === current ? "true" : "false");
      });
      const showVideo = current === 0;
      if (stage) {
        stage.classList.toggle("show-video", showVideo);
        const cap = slides[current] ? slides[current].dataset.captionKey : null;
        if (cap) stage.dataset.captionKey = cap;
      }
      if (video) { if (showVideo) video.play().catch(() => {}); else video.pause(); }
    };
    $$("[data-slide-nav]", card).forEach(btn => {
      btn.addEventListener("click", event => { event.stopPropagation(); show(current + parseInt(btn.dataset.slideNav, 10)); });
    });
    $$(".car-carousel-dots button", card).forEach(btn => {
      btn.addEventListener("click", event => { event.stopPropagation(); show(parseInt(btn.dataset.slide, 10)); });
    });
  }

  function setProductPreview(stage, car) {
    const previousVideo = $(".vehicle-video", stage);
    if (previousVideo) previousVideo.pause();
    stage.classList.remove("video-ready");
    stage.innerHTML = vehiclePreviewMarkup(car);
    setupVehicleVideo($(".vehicle-video", stage));
  }

  function renderFleet() {
    $$(".vehicle-stage", $("#fleet-grid")).forEach(stage => {
      const video = $(".vehicle-video", stage);
      if (video) video.pause();
    });
    $("#fleet-grid").innerHTML = CARS.map(car => `
      <article class="car-card reveal">
        <div class="vehicle-media">
          <button class="vehicle-stage show-video" type="button" data-caption-key="${car.id === "revo" ? "photoDesertSide" : car.id === "vigo" ? "photoVigoFront" : "photoJimnyFront"}" data-product-car="${esc(car.name)}" aria-label="${esc(t(car.nameKey))}: ${esc(t("inspectImage"))}">
            ${fleetStageMarkup(car)}
            <span class="availability-tag">${esc(t("availability"))}</span>
            <span class="card-inspect" aria-hidden="true">⌕</span>
          </button>
          ${carouselControlsMarkup(car)}
        </div>
        <div class="car-copy">
          <span class="car-category">${esc(t(car.categoryKey))}</span>
          <h3>${esc(t(car.nameKey))}</h3>
          <p class="car-description">${esc(t(car.textKey))}</p>
          <div class="spec-list">
            <span>♙ ${car.seats} ${esc(t("seats"))}</span>
            <span>⚙ ${esc(t(car.transmissionKey))}</span>
            <span>◉ ${esc(t(car.fuelKey))}</span>
          </div>
          <div class="card-bottom">
            <span class="rate-note"><strong>${esc(car.startingRate)}</strong> · ${esc(t("callForRates"))} — ${esc(t("dailyMonthly"))}</span>
            <a class="button button-small" href="#booking" data-book-car="${esc(car.name)}">${esc(t("bookNow"))} <span class="btn-arrow" aria-hidden="true">↗</span></a>
          </div>
        </div>
      </article>`).join("");
    $$(".vehicle-stage", $("#fleet-grid")).forEach(stage => {
      setupVehicleVideo($(".vehicle-video", stage));
      wireCarCarousel(stage.closest(".car-card"));
    });
    observeReveals();
  }

  function renderServices() {
    const monthlyTags = COPY[language]?.serviceMonthlyTags || COPY.en.serviceMonthlyTags;
    const contractTags = COPY[language]?.serviceContractTags || COPY.en.serviceContractTags;

    $("#services-grid").innerHTML = `
      <div class="services-featured-grid">
        <article class="service-featured-card is-rust reveal">
          <div class="service-featured-top">
            <span class="service-badge">${esc(t("badgeMostRequested"))}</span>
            <span class="service-icon-box" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/></svg>
            </span>
          </div>
          <h3>${esc(t("serviceMonthly"))}</h3>
          <p>${esc(t("serviceMonthlyText"))}</p>
          <div class="service-tags">
            ${monthlyTags.map(tag => `<span>${esc(tag)}</span>`).join("")}
          </div>
          <a class="service-cta-pill" href="#contact" data-select-service="Monthly rental">${esc(t("serviceMonthlyLink"))} <span class="btn-arrow" aria-hidden="true">↗</span></a>
          <svg class="service-watermark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/></svg>
        </article>

        <article class="service-featured-card is-light reveal">
          <div class="service-featured-top">
            <span class="service-badge">${esc(t("badgeBestOption"))}</span>
            <span class="service-icon-box" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="12" y2="17"/><circle cx="15.5" cy="17.5" r="2"/></svg>
            </span>
          </div>
          <h3>${esc(t("serviceContract"))}</h3>
          <p>${esc(t("serviceContractText"))}</p>
          <div class="service-tags">
            ${contractTags.map(tag => `<span>${esc(tag)}</span>`).join("")}
          </div>
          <a class="service-cta-pill" href="#contact" data-select-service="Contract-based rental">${esc(t("serviceContractLink"))} <span class="btn-arrow" aria-hidden="true">↗</span></a>
          <svg class="service-watermark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="12" y2="17"/><circle cx="15.5" cy="17.5" r="2"/></svg>
        </article>
      </div>

      <div class="services-standard-grid">
        <article class="service-card reveal">
          <span class="service-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>
          </span>
          <h3>${esc(t("serviceDaily"))}</h3>
          <p>${esc(t("serviceDailyText"))}</p>
          <a class="service-link" href="#contact" data-select-service="Daily rental">${esc(t("serviceDailyLink"))} <span class="btn-arrow" aria-hidden="true">↗</span></a>
        </article>

        <article class="service-card reveal">
          <span class="service-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="14.5" r="4.5"/><circle cx="14.5" cy="14.5" r="4.5"/><path d="M12 5l1.5 2L12 9l-1.5-2z"/></svg>
          </span>
          <h3>${esc(t("serviceWedding"))}</h3>
          <p>${esc(t("serviceWeddingText"))}</p>
          <a class="service-link" href="#contact" data-select-service="Wedding & baraat cars">${esc(t("serviceWeddingLink"))} <span class="btn-arrow" aria-hidden="true">↗</span></a>
        </article>

        <article class="service-card reveal">
          <span class="service-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18l5-7 4 5 3-4 6 6H3z"/><circle cx="17" cy="7" r="2"/></svg>
          </span>
          <h3>${esc(t("serviceTour"))}</h3>
          <p>${esc(t("serviceTourText"))}</p>
          <a class="service-link" href="#contact" data-select-service="Tour packages">${esc(t("serviceTourLink"))} <span class="btn-arrow" aria-hidden="true">↗</span></a>
        </article>

        <article class="service-card reveal">
          <span class="service-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6.5M3.5 14l6-2M20.5 14l-6-2"/></svg>
          </span>
          <h3>${esc(t("serviceDriverOnly"))}</h3>
          <p>${esc(t("serviceDriverOnlyText"))}</p>
          <a class="service-link" href="#contact" data-select-service="Driver-only service">${esc(t("serviceDriverOnlyLink"))} <span class="btn-arrow" aria-hidden="true">↗</span></a>
        </article>
      </div>`;
    observeReveals();
  }

  function renderGallery() {
    $("#gallery-groups").innerHTML = GALLERY.map(group => `
      <section class="gallery-group reveal">
        <div class="gallery-group-heading">
          <h3>${esc(t(group.heading))}</h3>
          <p>${esc(t(group.intro))}</p>
        </div>
        <div class="gallery-grid">${group.photos.map(([src, caption]) => `
          <article class="gallery-card reveal">
            <button type="button" class="gallery-image-button" data-image="${esc(src)}" data-caption-key="${esc(caption)}" aria-label="${esc(t(caption))}">
              <picture><source media="(max-width: 767px)" srcset="${esc(src.replace("assets/", "assets/gallery-small/"))}"><img class="photo-enhanced" src="${esc(src)}" alt="${esc(t(caption))} — AD Rent a Car Sukkur" loading="lazy" decoding="async"></picture>
            </button>
            <div class="gallery-caption">${esc(t(caption))}</div>
          </article>`).join("")}
        </div>
      </section>`).join("");

    $$("[data-lightbox]").forEach(image => {
      image.dataset.image = image.getAttribute("src");
      image.dataset.captionKey = "toyotaLogo";
    });
    $$("[data-image]").forEach(element => {
      if (element.dataset.captionKey) element.setAttribute("aria-label", t(element.dataset.captionKey));
    });
    observeReveals();
  }

  const BOOKING_STEPS = ["stepVehicle", "stepTrip", "stepService", "stepDetails", "stepReview"];

  function updateSummaryVehicle() {
    const summaryCar = CARS.find(car => car.name === bookingState.car);
    const selectedCar = summaryCar ?? CARS[0];
    $("#summary-car").textContent = summaryCar ? t(summaryCar.nameKey) : t("chooseVehicle");
    setProductPreview($("#summary-stage"), selectedCar);
  }

  function selectVehicle(name) {
    bookingState.car = CARS.some(car => car.name === name) ? name : "";
    $("#quick-car").value = bookingState.car;
    $$('input[name="car"]', $("#step-content")).forEach(input => { input.checked = input.value === bookingState.car; });
    updateSummaryVehicle();
  }

  function renderBooking() {
    const step = bookingState.step;
    $("#steps").innerHTML = BOOKING_STEPS.map((key, index) => `<div class="step ${index === step ? "active" : index < step ? "done" : ""}"><span class="step-number">${index < step ? "✓" : index + 1}</span>${esc(t(key))}</div>`).join("");
    $("#back").disabled = step === 0;
    $("#back").style.visibility = step === 0 ? "hidden" : "visible";
    $("#next").innerHTML = step === 4 ? esc(t("requestPrepared")) : esc(t("continue"));
    $("#booking-notice").className = "notice";
    const value = key => esc(bookingState[key]);
    let markup = "";
    if (step === 0) {
      markup = `<h3>${esc(t("stepChooseVehicle"))}</h3><p>${esc(t("stepVehicleHint"))}</p>${CARS.map(car => `<label class="choice"><input type="radio" name="car" value="${esc(car.name)}" ${bookingState.car === car.name ? "checked" : ""}><span><strong>${esc(t(car.nameKey))}</strong><small>${esc(t(car.categoryKey))} · ${car.seats} ${esc(t("seats"))}</small></span></label>`).join("")}`;
    } else if (step === 1) {
      markup = `<h3>${esc(t("stepTripHeading"))}</h3><div class="form-grid">
        <div class="field"><label for="booking-pickup">${esc(t("pickupLocation"))}</label><input id="booking-pickup" name="pickup" required value="${value("pickup")}" placeholder="${esc(t("pickupPlaceholder"))}"></div>
        <div class="field"><label for="booking-dropoff">${esc(t("dropoffLocation"))}</label><input id="booking-dropoff" name="dropoff" required value="${value("dropoff")}" placeholder="${esc(t("dropoffPlaceholder"))}"></div>
        <div class="field"><label for="booking-start">${esc(t("startDate"))}</label><input id="booking-start" name="start" type="date" required value="${value("start")}"></div>
        <div class="field"><label for="booking-end">${esc(t("endDate"))}</label><input id="booking-end" name="end" type="date" required min="${value("start")}" value="${value("end")}"></div>
      </div>`;
    } else if (step === 2) {
      markup = `<h3>${esc(t("stepServiceHeading"))}</h3><label class="choice"><input type="radio" name="mode" value="self" ${bookingState.mode === "self" ? "checked" : ""}><span>${esc(t("selfDrive"))}</span></label><label class="choice"><input type="radio" name="mode" value="driver" ${bookingState.mode === "driver" ? "checked" : ""}><span>${esc(t("withDriver"))}</span></label>`;
    } else if (step === 3) {
      markup = `<h3>${esc(t("stepDetailsHeading"))}</h3><div class="form-grid">
        <div class="field"><label for="booking-name">${esc(t("fullName"))}</label><input id="booking-name" name="name" required autocomplete="name" value="${value("name")}"></div>
        <div class="field"><label for="booking-phone">${esc(t("phone"))}</label><input id="booking-phone" name="phone" required autocomplete="tel" placeholder="${esc(BUSINESS_PHONE_DISPLAY)}" value="${value("phone")}"></div>
        <div class="field full"><label for="booking-email">${esc(t("email"))}</label><input id="booking-email" name="email" type="email" required autocomplete="email" value="${value("email")}"></div>
      </div>`;
    } else {
      const car = CARS.find(item => item.name === bookingState.car);
      const days = bookingState.start && bookingState.end ? Math.max(1, Math.ceil((new Date(`${bookingState.end}T00:00:00`) - new Date(`${bookingState.start}T00:00:00`)) / 86400000)) : 0;
      markup = `<h3>${esc(t("stepReviewHeading"))}</h3><p>${esc(t("reviewIntro"))}</p><div class="confirm-card"><strong>${esc(car ? t(car.nameKey) : bookingState.car)}</strong><br>${value("start")} → ${value("end")} · ${days} ${esc(t("dayCount"))}<br>${value("pickup")} → ${value("dropoff")}<br>${esc(t(bookingState.mode === "driver" ? "withDriver" : "selfDrive"))}<br>${value("name")} · ${value("phone")} · ${value("email")}</div>`;
    }
    $("#step-content").innerHTML = markup;
    $("#summary-pickup").textContent = bookingState.pickup || t("notSet");
    $("#summary-dates").textContent = bookingState.start && bookingState.end ? `${bookingState.start} – ${bookingState.end}` : t("notSet");
    $("#summary-days").textContent = bookingState.start && bookingState.end
      ? `${Math.max(1, Math.ceil((new Date(`${bookingState.end}T00:00:00`) - new Date(`${bookingState.start}T00:00:00`)) / 86400000))} ${t("dayCount")}` : "—";
    updateSummaryVehicle();
  }

  function showNotice(element, message, error = false) {
    element.textContent = message;
    element.className = `notice show${error ? " error" : ""}`;
  }

  function openComposerWithFallback(primaryUrl, fallbackUrl, fallbackLabel, notice, message) {
    window.open(primaryUrl, "_blank", "noopener,noreferrer");
    notice.replaceChildren(document.createTextNode(message));

    const row = document.createElement("div");
    row.className = "wa-row";
    const fallbackLink = document.createElement("a");
    fallbackLink.className = "button button-small button-muted";
    fallbackLink.href = fallbackUrl;
    fallbackLink.textContent = fallbackLabel;
    if (fallbackUrl.startsWith("https://")) {
      fallbackLink.target = "_blank";
      fallbackLink.rel = "noopener noreferrer";
    }
    row.append(fallbackLink);
    notice.append(row);
    notice.className = "notice show";
  }

  function updateWhatsAppHref() {
    updateWaContinueLink();
  }

  function observeReveals() {
    const elements = $$(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window) || prefersReducedMotion.matches) {
      elements.forEach(element => element.classList.add("visible"));
      return;
    }
    const revealWithStagger = (element, index) => {
      element.style.transitionDelay = (Math.min(index, 3) * 90) + "ms";
      element.classList.add("visible");
      window.setTimeout(() => { element.style.transitionDelay = ""; }, 1300);
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          revealWithStagger(entry.target, i);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -24px 0px" });

    elements.forEach((element, i) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        revealWithStagger(element, i);
      } else if (!element.dataset.observed) {
        element.dataset.observed = "true";
        observer.observe(element);
      }
    });
  }


  /* Masked headline rise (Spyker): each line rises from behind its own mask;
     eyebrow / copy / actions / points follow after the headline. */
  function initHeroIntro() {
    var hero = $(".hero");
    if (!hero || prefersReducedMotion.matches) return;
    var h1 = $("h1", hero);
    $$(".hero-stagger", hero).forEach(function (el) {
      var m = el.className.match(/hero-stagger-(\d)/);
      var delays = { "1": 1.05, "3": 1.15, "4": 1.25, "5": 1.4 };
      if (m && delays[m[1]]) el.style.animationDelay = delays[m[1]] + "s";
    });
    if (!h1) return;
    h1.classList.remove("hero-stagger", "hero-stagger-2");
    var parts;
    var existing = $$(".hero-line-inner", h1);
    if (existing.length) {
      parts = Array.prototype.map.call(existing, function (el) { return el.textContent; });
    } else {
      parts = h1.innerHTML.split(/<br\s*\/?>/i).map(function (s) { return s.trim(); }).filter(Boolean);
    }
    if (!parts.length) return;
    h1.innerHTML = parts.map(function (part, i) {
      return '<span class="hero-line"><span class="hero-line-inner" style="animation-delay:' + (i * 0.1).toFixed(2) + 's">' + part + "</span></span>";
    }).join("");
    h1.classList.add("hero-lines-ready");
  }

  /* Hero showcase (Awwwards): 3 AD fleet panels sliding sideways, with a
     progress bar (left edge) + dots (right edge). Pauses on hover. */
  function initHeroShowcase() {
    var heroBg = $(".hero-background");
    var hero = $(".hero");
    if (!heroBg || !hero || prefersReducedMotion.matches) return;
    var panels = [
      { src: "/assets/revo-side-front.webp", label: "Toyota Hilux Revo" },
      { src: "/assets/vigo-front.webp", label: "Toyota Hilux Vigo" },
      { src: "/assets/jimny-front-lawn.webp", label: "Suzuki Jimny" }
    ];
    var showcase = document.createElement("div");
    showcase.className = "hero-showcase";
    showcase.setAttribute("aria-hidden", "true");
    panels.forEach(function (p, i) {
      var d = document.createElement("div");
      d.className = "hero-panel" + (i === 0 ? " is-active" : "");
      d.style.backgroundImage = "url('" + p.src + "')";
      showcase.appendChild(d);
    });
    heroBg.appendChild(showcase);
    var hv = $("#heroBgVideo");
    if (hv) hv.pause();
    var progress = document.createElement("div");
    progress.className = "hero-progress";
    progress.setAttribute("aria-hidden", "true");
    progress.innerHTML = '<span class="hero-progress-fill"></span>';
    hero.appendChild(progress);
    var dots = document.createElement("div");
    dots.className = "hero-dots";
    panels.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "hero-dot" + (i === 0 ? " is-active" : "");
      b.setAttribute("aria-label", "Show " + p.label);
      dots.appendChild(b);
    });
    hero.appendChild(dots);
    var cue = document.createElement("div");
    cue.className = "hero-scroll-cue";
    cue.setAttribute("aria-hidden", "true");
    cue.textContent = "Scroll";
    hero.appendChild(cue);
    var sp = document.createElement("div");
    sp.id = "scroll-progress";
    sp.className = "scroll-progress";
    sp.setAttribute("aria-hidden", "true");
    document.body.appendChild(sp);
    var panelEls = $$(".hero-panel", showcase);
    var dotEls = $$(".hero-dot", dots);
    var fill = $(".hero-progress-fill", progress);
    var current = 0, elapsed = 0, last = null, paused = false;
    var DURATION = 6000;
    function show(i) {
      current = ((i % panelEls.length) + panelEls.length) % panelEls.length;
      panelEls.forEach(function (el, idx) {
        el.classList.toggle("is-active", idx === current);
        el.style.zIndex = idx === current ? "2" : "1";
      });
      dotEls.forEach(function (el, idx) { el.classList.toggle("is-active", idx === current); });
      elapsed = 0; last = null;
      if (fill) fill.style.height = "0%";
    }
    dotEls.forEach(function (b, idx) {
      b.addEventListener("click", function () { show(idx); });
    });
    hero.addEventListener("mouseenter", function () { paused = true; });
    hero.addEventListener("mouseleave", function () { paused = false; });
    show(0);
    (function tick(ts) {
      requestAnimationFrame(tick);
      if (document.hidden) { last = null; return; }
      if (last === null) last = ts;
      var dt = ts - last; last = ts;
      if (dt < 0 || dt > 1000) dt = 0;
      if (paused) return;
      elapsed += dt;
      if (elapsed >= DURATION) { show(current + 1); return; }
      if (fill) fill.style.height = (elapsed / DURATION * 100).toFixed(1) + "%";
    })(0);
  }

  /* Premium motion: hero parallax + scroll zoom, masked headline, showcase,
     side-slide story sections, animated counters. Transform/opacity only. */
  function initPremiumMotion() {
    initHeroIntro();
    initHeroShowcase();
    /* Scroll journey: story sections slide in from their own side */
    var aboutStage = $(".about-stage");
    if (aboutStage) aboutStage.classList.add("reveal-x-left");
    var aboutCopy = $(".about-copy");
    if (aboutCopy) aboutCopy.classList.add("reveal-x-right");
    var trustHeading = $("#trust .section-heading");
    if (trustHeading) trustHeading.classList.add("reveal-x-left");
    var trustStats = $("#trust .stats-row");
    if (trustStats) trustStats.classList.add("reveal-x-right");
    if (prefersReducedMotion.matches) return;
    var hero = $(".hero");
    var heroBg = $(".hero-background");
    if (hero && heroBg && "requestAnimationFrame" in window) {
      var ticking = false;
      var onScroll = function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var y = window.scrollY || 0;
          var heroH = hero.offsetHeight || 0;
          var shift = heroH ? Math.max(0, Math.min(heroH * 0.5, y * 0.5)) : 0;
          var prog = heroH ? Math.max(0, Math.min(1, y / heroH)) : 0;
          document.documentElement.style.setProperty("--hero-parallax", shift.toFixed(1));
          document.documentElement.style.setProperty("--hero-zoom", (1 + prog * 0.08).toFixed(3));
          var sp = $("#scroll-progress");
          if (sp) {
            sp.style.width = (prog * 100).toFixed(1) + "%";
            sp.classList.toggle("is-hidden", prog >= 1);
          }
          var cue = $(".hero-scroll-cue");
          if (cue) cue.classList.toggle("is-hidden", y > 40);
          ticking = false;
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    var counters = $$(".stats-row strong");
    if (!counters.length || !("IntersectionObserver" in window)) return;
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        cio.unobserve(el);
        var text = (el.textContent || "").trim();
        var m = text.match(/^(\d+(?:\.\d+)?)([^\d]*)$/);
        if (!m || /[0-9/]/.test(m[2])) return;
        var target = parseFloat(m[1]);
        var dec = m[1].indexOf(".") > -1 ? m[1].split(".")[1].length : 0;
        var suffix = m[2];
        var dur = 1100, start = null;
        var step = function (ts) {
          if (start === null) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var v = target * (1 - Math.pow(1 - p, 3));
          el.textContent = v.toFixed(dec) + suffix;
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = target.toFixed(dec) + suffix;
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  // Fallback local assistant when Gemini API key is not configured yet
  function detectIntent(message) {
    const value = message.toLocaleLowerCase();
    const has = words => words.some(word => value.includes(word));
    if (has(["monthly", "contract", "office", "corporate", "business", "mahana", "ماہانہ", "ماهوار"])) return "monthly";
    if (has(["wedding", "baraat", "shadi", "bride", "groom", "شادی", "برات", "شادي"])) return "wedding";
    if (has(["tour", "murree", "naran", "hunza", "lahore", "islamabad", "northern", "مري", "مری", "ناران", "ہنزہ"])) return "tour";
    if (has(["driver-only", "driver only", "own car", "hire a driver", "ڈرائیور", "ڊرائيور"])) return "driver";
    if (has(["rate", "rates", "price", "cost", "قیمت", "کرایہ", "ڪرايو", "kiraya", "qeemat"])) return "rates";
    if (has(["revo", "ریوو", "ريوو"])) return "revo";
    if (has(["vigo", "ویگو", "ويگو"])) return "vigo";
    if (has(["jimny", "sierra", "jeep", "compact", "جمنی", "سيرا", "جمني"])) return "compact";
    if (has(["contact", "phone", "call", "whatsapp", "gmail", "email", "address", "location", "sukkur", "hours", "رابطہ", "رابطو", "فون", "پتو", "پتہ"])) return "contact";
    return "fallback";
  }

  function appendChatBubble(text, speaker, { withLinks = false, isError = false } = {}) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${speaker}${isError ? " is-error" : ""}`;
    bubble.textContent = text;
    if (withLinks) {
      const waLink = document.createElement("a");
      waLink.href = whatsappUrl(t("waPrefill"));
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.textContent = t("chatLink");

      const emailLink = document.createElement("a");
      emailLink.href = gmailComposeUrl(`Booking Inquiry - ${BUSINESS_NAME}`, t("waPrefill"));
      emailLink.target = "_blank";
      emailLink.rel = "noopener noreferrer";
      emailLink.textContent = t("chatEmailLink");

      bubble.append(document.createElement("br"), waLink, document.createElement("br"), emailLink);
    }
    $("#chat-messages").append(bubble);
    $("#chat-messages").scrollTop = $("#chat-messages").scrollHeight;
    return bubble;
  }

  function appendTypingIndicator() {
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble assistant is-loading";
    bubble.setAttribute("aria-label", "Thinking...");
    bubble.innerHTML = `<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>`;
    $("#chat-messages").append(bubble);
    $("#chat-messages").scrollTop = $("#chat-messages").scrollHeight;
    return bubble;
  }

  function renderChat() {
    const messages = $("#chat-messages");
    if (!chatHasUserMessage) {
      messages.replaceChildren();
      chatHistory = [];
      appendChatBubble(t("chatGreeting"), "assistant");
    }
    const chips = [
      ["chipFleet", "Monthly & contract rental rates?"],
      ["chipRates", "Tell me about Pakistan tour packages"],
      ["chipRoute", "Do you offer wedding & baraat cars?"],
      ["chipContact", "What is your address, hours & contact?"]
    ];
    $("#quick-replies").innerHTML = chips.map(([labelKey, promptText]) => `<button type="button" data-chat-prompt="${esc(promptText)}">${esc(t(labelKey))}</button>`).join("");
  }

  async function callGeminiServerless(userMessage) {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: userMessage,
        history: chatHistory.slice(-10),
        language
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const err = new Error(data?.message || data?.error || "Server error");
      err.status = response.status;
      err.code = data?.error;
      throw err;
    }
    return data.reply;
  }

  async function replyToChat(message) {
    if (chatBusy) return;
    chatBusy = true;
    chatHasUserMessage = true;
    const chatSubmit = $("#chat-submit");
    if (chatSubmit) chatSubmit.disabled = true;

    appendChatBubble(message, "user");
    const loader = appendTypingIndicator();

    try {
      const replyText = await callGeminiServerless(message);
      loader.remove();
      chatHistory.push({ role: "user", text: message });
      chatHistory.push({ role: "model", text: replyText });
      appendChatBubble(replyText, "assistant", { withLinks: true });
    } catch (error) {
      loader.remove();
      if (error.status === 429) {
        appendChatBubble(
          `Our AI assistant is temporarily busy (rate limit reached). Please contact our 24/7 team directly on WhatsApp (${BUSINESS_PHONE_DISPLAY}) or Email (${BUSINESS_EMAIL}).`,
          "assistant",
          { withLinks: true, isError: true }
        );
      } else if (error.code === "missing_api_key" || error.status === 503 || error.status === 404) {
        // Fallback smoothly to accurate local AD Rent a Car assistant if GEMINI_API_KEY is not set yet
        const intent = detectIntent(message);
        const keyMap = {
          monthly: "chatMonthly",
          wedding: "chatWedding",
          tour: "chatTour",
          driver: "chatDriver",
          rates: "chatRates",
          revo: "chatRevo",
          vigo: "chatVigo",
          compact: "chatCompact",
          contact: "chatContact",
          fallback: "chatFallback"
        };
        appendChatBubble(t(keyMap[intent] || "chatFallback"), "assistant", { withLinks: true });
      } else {
        appendChatBubble(
          `Unable to reach Gemini AI right now. You can still message our 24/7 team directly on WhatsApp (${BUSINESS_PHONE_DISPLAY}) or Gmail (${BUSINESS_EMAIL}).`,
          "assistant",
          { withLinks: true, isError: true }
        );
      }
    } finally {
      chatBusy = false;
      if (chatSubmit) chatSubmit.disabled = false;
    }
  }

  // Lightbox Zoom & Pan
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightbox-image");
  const lightboxPhotoStage = $("#lightbox-photo-stage");
  const lightboxPan = { x: 0, y: 0, pointerId: null, startX: 0, startY: 0, startPanX: 0, startPanY: 0 };

  function getLightboxPanLimits() {
    const zoom = lightboxPhotoStage.classList.contains("is-inspecting")
      ? Number.parseFloat(getComputedStyle(lightboxPhotoStage).getPropertyValue("--lightbox-zoom")) || 1.8
      : 1;
    const imageStyle = getComputedStyle(lightboxImage);
    const imageWidth = Number.parseFloat(imageStyle.width) || lightboxImage.offsetWidth;
    const imageHeight = Number.parseFloat(imageStyle.height) || lightboxImage.offsetHeight;
    const stageBounds = lightboxPhotoStage.getBoundingClientRect();
    return {
      x: Math.max(0, (imageWidth * zoom - stageBounds.width) / 2),
      y: Math.max(0, (imageHeight * zoom - stageBounds.height) / 2)
    };
  }

  function setLightboxPan(x, y) {
    const limits = getLightboxPanLimits();
    lightboxPan.x = Math.max(-limits.x, Math.min(limits.x, x));
    lightboxPan.y = Math.max(-limits.y, Math.min(limits.y, y));
    lightboxImage.style.setProperty("--pan-x", `${lightboxPan.x.toFixed(2)}px`);
    lightboxImage.style.setProperty("--pan-y", `${lightboxPan.y.toFixed(2)}px`);
  }

  function resetLightboxPointer() {
    const pointerId = lightboxPan.pointerId;
    lightboxPan.pointerId = null;
    lightboxPhotoStage.classList.remove("is-inspecting", "is-dragging");
    setLightboxPan(0, 0);
    if (pointerId !== null && lightboxPhotoStage.hasPointerCapture(pointerId)) {
      lightboxPhotoStage.releasePointerCapture(pointerId);
    }
  }

  lightboxPhotoStage.addEventListener("pointermove", event => {
    if (lightboxPan.pointerId === event.pointerId) {
      setLightboxPan(lightboxPan.startPanX + event.clientX - lightboxPan.startX, lightboxPan.startPanY + event.clientY - lightboxPan.startY);
      return;
    }
    if (event.pointerType === "mouse") {
      lightboxPhotoStage.classList.add("is-inspecting");
      const limits = getLightboxPanLimits();
      const bounds = lightboxPhotoStage.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      setLightboxPan((0.5 - x) * 2 * limits.x, (0.5 - y) * 2 * limits.y);
    }
  });

  lightboxPhotoStage.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    lightboxPhotoStage.classList.add("is-inspecting", "is-dragging");
    setLightboxPan(lightboxPan.x, lightboxPan.y);
    lightboxPan.pointerId = event.pointerId;
    lightboxPan.startX = event.clientX;
    lightboxPan.startY = event.clientY;
    lightboxPan.startPanX = lightboxPan.x;
    lightboxPan.startPanY = lightboxPan.y;
    lightboxPhotoStage.setPointerCapture(event.pointerId);
  });

  function finishLightboxPan(event) {
    if (lightboxPan.pointerId !== event.pointerId) return;
    const pointerId = lightboxPan.pointerId;
    lightboxPan.pointerId = null;
    lightboxPhotoStage.classList.remove("is-dragging");
    if (lightboxPhotoStage.hasPointerCapture(pointerId)) lightboxPhotoStage.releasePointerCapture(pointerId);
  }

  lightboxPhotoStage.addEventListener("pointerup", finishLightboxPan);
  lightboxPhotoStage.addEventListener("pointercancel", finishLightboxPan);
  lightboxPhotoStage.addEventListener("lostpointercapture", finishLightboxPan);
  lightboxPhotoStage.addEventListener("pointerleave", event => {
    if (lightboxPan.pointerId === null && event.pointerType === "mouse") {
      lightboxPhotoStage.classList.remove("is-inspecting");
      setLightboxPan(0, 0);
    }
  });
  lightbox.addEventListener("close", resetLightboxPointer);
  window.addEventListener("resize", resetLightboxPointer);

  function showLightbox(src, captionKey, product = null) {
    resetLightboxPointer();
    lightbox.classList.toggle("is-product", Boolean(product));
    const productStage = $("#lightbox-product-stage");
    const photoStage = $("#lightbox-photo-stage");
    const previousVideo = $(".vehicle-video", productStage);
    if (previousVideo) previousVideo.pause();
    productStage.classList.remove("video-ready");
    productStage.replaceChildren();
    if (product) {
      productStage.hidden = false;
      photoStage.hidden = true;
      setProductPreview(productStage, product);
    } else {
      productStage.hidden = true;
      photoStage.hidden = false;
      lightboxImage.src = src;
      lightboxImage.alt = t(captionKey);
    }
    $("#lightbox-caption").textContent = t(captionKey);
    if (typeof lightbox.showModal === "function") lightbox.showModal();
    else lightbox.setAttribute("open", "");
  }

  function captureBookingStep() {
    const step = bookingState.step;
    const root = $("#step-content");
    if (step === 0) {
      const selected = $('input[name="car"]:checked', root);
      if (!selected) return t("chooseCarError");
      bookingState.car = selected.value;
    } else if (step === 1) {
      bookingState.pickup = $('input[name="pickup"]', root).value.trim();
      bookingState.dropoff = $('input[name="dropoff"]', root).value.trim();
      bookingState.start = $('input[name="start"]', root).value;
      bookingState.end = $('input[name="end"]', root).value;
      if (!bookingState.pickup || !bookingState.dropoff || !bookingState.start || !bookingState.end || bookingState.end < bookingState.start) return t("enterLocations");
    } else if (step === 2) {
      bookingState.mode = $('input[name="mode"]:checked', root)?.value ?? "";
      if (!bookingState.mode) return t("chooseRentalError");
    } else if (step === 3) {
      bookingState.name = $('input[name="name"]', root).value.trim();
      bookingState.phone = $('input[name="phone"]', root).value.trim();
      bookingState.email = $('input[name="email"]', root).value.trim();
      if (!bookingState.name || !bookingState.phone || !bookingState.email) return t("enterDetailsError");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingState.email)) return t("validEmailError");
    }
    return "";
  }

  // Compact Floating WhatsApp Mini Chat Popup (100% Free + 2-Way Ready)
  const WA_STORAGE_THREAD = "ad-rent-wa-thread-id";
  const WA_STORAGE_MESSAGES = "ad-rent-wa-messages";
  const WA_STORAGE_NAME = "ad-rent-wa-name";
  const WA_STORAGE_PHONE = "ad-rent-wa-phone";
  const WA_STORAGE_OPEN = "ad-rent-wa-open";

  let waThreadId = "";
  let waMessages = [];
  let waPollTimer = 0;

  function initWhatsAppState() {
    try {
      waThreadId = localStorage.getItem(WA_STORAGE_THREAD) || "";
      if (!waThreadId) {
        waThreadId = `wa_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
        localStorage.setItem(WA_STORAGE_THREAD, waThreadId);
      }
      const saved = JSON.parse(localStorage.getItem(WA_STORAGE_MESSAGES) || "[]");
      waMessages = Array.isArray(saved) ? saved : [];
      const waNameInput = $("#wa-name");
      const waPhoneInput = $("#wa-phone");
      if (waNameInput) waNameInput.value = localStorage.getItem(WA_STORAGE_NAME) || "";
      if (waPhoneInput) waPhoneInput.value = localStorage.getItem(WA_STORAGE_PHONE) || "";
    } catch {
      waThreadId = `wa_${Date.now().toString(36)}`;
      waMessages = [];
    }
  }

  function persistWaMessages() {
    try {
      localStorage.setItem(WA_STORAGE_MESSAGES, JSON.stringify(waMessages.slice(-50)));
    } catch {}
  }

  function formatWaTime(ts) {
    try {
      return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch {
      return "";
    }
  }

  function updateWaContinueLink(overrideMessage = "") {
    const link = $("#wa-continue-link");
    if (!link) return;
    const name = ($("#wa-name")?.value || "").trim();
    const phone = ($("#wa-phone")?.value || "").trim();
    const lastUserMsg = [...waMessages].reverse().find(m => m.sender === "user")?.text || "";
    const textBody = overrideMessage || lastUserMsg || t("waPrefill");
    const composed = [
      name ? `Name: ${name}` : null,
      phone ? `Phone: ${phone}` : null,
      textBody
    ].filter(Boolean).join("\n");
    link.href = whatsappUrl(composed);
  }

  function renderWaMessages() {
    const container = $("#wa-messages");
    if (!container) return;
    container.replaceChildren();

    const greeting = document.createElement("div");
    greeting.className = "wa-bubble owner";
    greeting.textContent = t("waGreeting");
    container.append(greeting);

    waMessages.forEach(msg => {
      const bubble = document.createElement("div");
      bubble.className = `wa-bubble ${msg.sender === "user" ? "user" : msg.sender === "system" ? "system" : "owner"}`;
      bubble.textContent = msg.text;
      if (msg.timestamp) {
        const timeEl = document.createElement("span");
        timeEl.className = "wa-bubble-time";
        timeEl.textContent = formatWaTime(msg.timestamp);
        bubble.append(timeEl);
      }
      container.append(bubble);
    });

    container.scrollTop = container.scrollHeight;
    updateWaContinueLink();
  }

  async function pollWhatsAppReplies() {
    if (!waThreadId || $("#whatsapp-panel")?.hidden) return;
    try {
      const lastOwnerTs = waMessages.reduce((max, m) => (m.sender === "owner" && m.timestamp > max ? m.timestamp : max), 0);
      const res = await fetch(`/api/whatsapp?threadId=${encodeURIComponent(waThreadId)}&since=${lastOwnerTs}`);
      if (!res.ok) return;
      const data = await res.json().catch(() => null);
      if (!data || !Array.isArray(data.messages)) return;
      const existingIds = new Set(waMessages.map(m => m.id));
      const newOwnerMsgs = data.messages.filter(m => m.sender === "owner" && !existingIds.has(m.id));
      if (newOwnerMsgs.length > 0) {
        waMessages.push(...newOwnerMsgs);
        persistWaMessages();
        renderWaMessages();
      }
    } catch {}
  }

  function startWaPolling() {
    window.clearInterval(waPollTimer);
    waPollTimer = window.setInterval(pollWhatsAppReplies, 5000);
    pollWhatsAppReplies();
  }

  function stopWaPolling() {
    window.clearInterval(waPollTimer);
    waPollTimer = 0;
  }

  function setWhatsAppPopupOpen(open, focusInput = true) {
    const panel = $("#whatsapp-panel");
    const toggle = $("#whatsapp-toggle");
    if (!panel || !toggle) return;
    if (open) {
      // Close AI assistant if open so compact popups never overlap
      const aiPanel = $("#assistant-panel");
      if (aiPanel && !aiPanel.hidden) {
        aiPanel.hidden = true;
        $("#assistant-toggle")?.setAttribute("aria-expanded", "false");
      }
      panel.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      renderWaMessages();
      startWaPolling();
      if (focusInput) $("#wa-input")?.focus();
    } else {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      stopWaPolling();
    }
    persist(WA_STORAGE_OPEN, open ? "true" : "false");
  }

  async function sendWhatsAppMessage(messageText, nameOverride = null, phoneOverride = null) {
    const text = String(messageText || "").trim();
    if (!text) return;

    const waNameInput = $("#wa-name");
    const waPhoneInput = $("#wa-phone");
    if (nameOverride !== null && waNameInput) {
      waNameInput.value = nameOverride;
      persist(WA_STORAGE_NAME, nameOverride);
    }
    if (phoneOverride !== null && waPhoneInput) {
      waPhoneInput.value = phoneOverride;
      persist(WA_STORAGE_PHONE, phoneOverride);
    }

    const name = (waNameInput?.value || "").trim();
    const phone = (waPhoneInput?.value || "").trim();

    const userEntry = {
      id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      sender: "user",
      name,
      phone,
      text,
      timestamp: Date.now()
    };
    waMessages.push(userEntry);
    persistWaMessages();
    renderWaMessages();
    updateWaContinueLink(text);

    try {
      const res = await fetch("/api/whatsapp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ threadId: waThreadId, name, phone, message: text })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.deliveredVia === "cloud_api") {
        waMessages.push({
          id: `sys_${Date.now()}`,
          sender: "system",
          text: `✓ Sent directly to AD Rent a Car WhatsApp (${BUSINESS_PHONE_DISPLAY}). Any reply will appear right here.`,
          timestamp: Date.now()
        });
        persistWaMessages();
        renderWaMessages();
        startWaPolling();
      } else {
        waMessages.push({
          id: `sys_${Date.now()}`,
          sender: "system",
          text: `✓ Message saved! Tap "Continue on WhatsApp (${BUSINESS_PHONE_DISPLAY})" below to send directly in WhatsApp.`,
          timestamp: Date.now()
        });
        persistWaMessages();
        renderWaMessages();
      }
    } catch {
      waMessages.push({
        id: `sys_${Date.now()}`,
        sender: "system",
        text: `Saved locally. Tap "Continue on WhatsApp (${BUSINESS_PHONE_DISPLAY})" below to open WhatsApp directly.`,
        timestamp: Date.now()
      });
      persistWaMessages();
      renderWaMessages();
    }
  }

  // Dual Contact & Booking Form Handler (In-Page Gmail via /api/contact + WhatsApp Popup via /api/whatsapp)
  function validateAndBuildContactPayload() {
    const form = $("#contact-form");
    const notice = $("#contact-notice");
    const name = $("#contact-name").value.trim();
    const phone = $("#contact-phone").value.trim();
    const service = $("#contact-service").value.trim();
    const pickup = $("#contact-pickup").value.trim();
    const date = $("#contact-date").value.trim();
    const notes = $("#contact-notes").value.trim();

    if (!name || !phone || !service || !pickup || !date) {
      showNotice(notice, t("contactValidationError"), true);
      form.reportValidity();
      return null;
    }

    const structuredMessage = [
      `Hello ${BUSINESS_NAME},`,
      `I would like to request a booking / quote:`,
      ``,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• Service Type: ${service}`,
      `• Pickup City / Location: ${pickup}`,
      `• Preferred Date: ${date}`,
      `• Notes: ${notes || "None provided"}`,
      ``,
      `Sent via https://adrentacar-olive.vercel.app/`
    ].join("\n");

    const emailSubject = `Booking Request: ${service} - ${name} | ${BUSINESS_NAME}`;
    return { name, phone, service, pickup, date, notes, structuredMessage, emailSubject };
  }

  function handleDualSend(channel) {
    const payload = validateAndBuildContactPayload();
    if (!payload) return;
    const notice = $("#contact-notice");

    if (channel === "whatsapp") {
      const url = whatsappUrl(payload.structuredMessage);
      openComposerWithFallback(url, url, t("whatsappSendBtn"), notice, t("whatsappOpenedNote"));
    } else {
      openComposerWithFallback(
        gmailComposeUrl(payload.emailSubject, payload.structuredMessage),
        mailtoUrl(payload.emailSubject, payload.structuredMessage),
        t("mailtoFallbackBtn"),
        notice,
        t("gmailOpenedNote")
      );
    }
  }

  function preselectServiceAndScroll(serviceName) {
    const serviceSelect = $("#contact-service");
    const contactForm = $("#contact-form");
    if (serviceSelect && SERVICE_OPTIONS.includes(serviceName)) {
      serviceSelect.value = serviceName;
      serviceSelect.classList.remove("is-highlighted");
      void serviceSelect.offsetWidth;
      serviceSelect.classList.add("is-highlighted");
      window.setTimeout(() => serviceSelect.classList.remove("is-highlighted"), 1800);
    }
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", block: "center" });
      window.setTimeout(() => {
        const nameInput = $("#contact-name");
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 450);
    }
  }

  // Initialization
  $("#year").textContent = new Date().getFullYear();
  currentTheme = readPreference("ad-rent-theme", THEME_KEYS, "desert");
  language = readPreference("ad-rent-language", Object.keys(LANGUAGES), "en");
  initWhatsAppState();
  setTheme(currentTheme, false);
  setLanguage(language, false);
  updateWhatsAppHref();
  observeReveals();
  initPremiumMotion();

  if (readPreference(WA_STORAGE_OPEN, ["true", "false"], "false") === "true") {
    setWhatsAppPopupOpen(true, false);
  }

  // Safety reveal pass on scroll & load
  window.addEventListener("scroll", observeReveals, { passive: true });
  window.setTimeout(() => $$(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 1.15) el.classList.add("visible");
  }), 500);

  // Hero background video guard
  const heroVideo = $("#heroBgVideo");
  const MAX_SECONDS = 5.0;
  const HERO_LOOP_RESET_SECONDS = MAX_SECONDS - 0.05;
  let heroVideoFrame = 0;
  ensureVideoLoop(heroVideo);
  const mobileViewport = window.matchMedia("(max-width: 767px)");
  let heroStartTimer = 0;
  let mobileVideoActivated = false;
  function startHeroVideo() {
    if (reducedMotion || document.hidden) return;
    if (document.querySelector(".hero-showcase")) return;
    heroVideo.poster = mobileViewport.matches ? "assets/fleet-lineup-mobile.webp" : "assets/fleet-lineup.webp";
    heroVideo.preload = "metadata";
    if (heroVideo.readyState === HTMLMediaElement.HAVE_NOTHING) heroVideo.load();
    heroVideo.play().catch(() => {});
  }
  function scheduleHeroVideo() {
    window.clearTimeout(heroStartTimer);
    if (reducedMotion) return;
    if (mobileViewport.matches) {
      heroVideo.pause();
      heroVideo.preload = "none";
      if (mobileVideoActivated) startHeroVideo();
      return;
    } else startHeroVideo();
  }
  ["pointerdown", "touchstart", "keydown", "wheel"].forEach(eventName => {
    window.addEventListener(eventName, () => {
      if (!mobileViewport.matches || mobileVideoActivated || reducedMotion) return;
      mobileVideoActivated = true;
      heroStartTimer = window.setTimeout(startHeroVideo, 120);
    }, { once: true, passive: true });
  });

  function enforceHeroVideoLimit() {
    if (heroVideo.currentTime >= HERO_LOOP_RESET_SECONDS) heroVideo.currentTime = 0;
  }
  function checkHeroVideoFrame() {
    heroVideoFrame = 0;
    if (reducedMotion) return;
    enforceHeroVideoLimit();
    if (!heroVideo.paused && !heroVideo.ended) heroVideoFrame = requestAnimationFrame(checkHeroVideoFrame);
  }
  function startHeroVideoGuard() {
    if (!heroVideoFrame && !reducedMotion && !heroVideo.paused) {
      heroVideoFrame = requestAnimationFrame(checkHeroVideoFrame);
    }
  }
  function stopHeroVideoGuard() {
    if (heroVideoFrame) cancelAnimationFrame(heroVideoFrame);
    heroVideoFrame = 0;
  }

  heroVideo.addEventListener("timeupdate", enforceHeroVideoLimit);
  heroVideo.addEventListener("seeking", () => { if (heroVideo.currentTime >= MAX_SECONDS) heroVideo.currentTime = 0; });
  heroVideo.addEventListener("play", startHeroVideoGuard);
  heroVideo.addEventListener("playing", startHeroVideoGuard);
  heroVideo.addEventListener("pause", stopHeroVideoGuard);

  const handleMotionPreferenceChange = event => {
    reducedMotion = event.matches;
    if (reducedMotion) {
      heroVideo.pause();
      stopHeroVideoGuard();
      $$(".vehicle-video").forEach(video => video.pause());
    } else {
      scheduleHeroVideo();
      if (!mobileViewport.matches) $$(".vehicle-video").forEach(video => video.play().catch(() => {}));
    }
  };
  if (typeof prefersReducedMotion.addEventListener === "function") {
    prefersReducedMotion.addEventListener("change", handleMotionPreferenceChange);
  }
  if (reducedMotion) heroVideo.pause();
  else scheduleHeroVideo();
  mobileViewport.addEventListener?.("change", scheduleHeroVideo);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) heroVideo.pause();
    else if (!reducedMotion && (!mobileViewport.matches || mobileVideoActivated)) scheduleHeroVideo();
  });

  // Event Listeners
  $("#language-select").addEventListener("change", event => { setLanguage(event.target.value); initHeroIntro(); });
  $("#theme-select").addEventListener("change", event => setTheme(event.target.value));

  const menuButton = $(".menu-toggle");
  const nav = $(".nav-links");
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", t(open ? "closeNav" : "openNav"));
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", t("openNav"));
    }
  });

  let offlineNoticeTimer = 0;
  document.addEventListener("click", event => {
    const outboundLink = event.target.closest('a[href^="https://"]');
    if (outboundLink && !navigator.onLine) {
      event.preventDefault();
      const notice = $("#offline-notice");
      notice.textContent = t("offlineAction");
      notice.hidden = false;
      window.clearTimeout(offlineNoticeTimer);
      offlineNoticeTimer = window.setTimeout(() => { notice.hidden = true; }, 6000);
      return;
    }

    const serviceTrigger = event.target.closest("[data-select-service]");
    if (serviceTrigger) {
      event.preventDefault();
      preselectServiceAndScroll(serviceTrigger.dataset.selectService);
      return;
    }

    const productButton = event.target.closest("[data-product-car]");
    if (productButton) {
      const product = CARS.find(car => car.name === productButton.dataset.productCar);
      if (product) {
        selectVehicle(product.name);
        showLightbox("", productButton.dataset.captionKey || "toyotaLogo", product);
      }
      return;
    }

    const imageButton = event.target.closest("[data-image]");
    if (imageButton) {
      showLightbox(imageButton.dataset.image, imageButton.dataset.captionKey || "toyotaLogo");
      return;
    }

    const bookLink = event.target.closest("[data-book-car]");
    if (bookLink) {
      bookingState.car = bookLink.dataset.bookCar;
      renderBooking();
    }
  });

  $("#lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("close", () => {
    const productStage = $("#lightbox-product-stage");
    const video = $(".vehicle-video", productStage);
    if (video) video.pause();
    productStage.replaceChildren();
    productStage.hidden = true;
    productStage.classList.remove("video-ready");
    lightbox.classList.remove("is-product");
    $("#lightbox-photo-stage").hidden = false;
  });
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) lightbox.close();
  });

  $("#quick-booking").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    bookingState.pickup = String(data.get("pickup") || "");
    bookingState.start = String(data.get("start") || "");
    bookingState.end = String(data.get("end") || "");
    bookingState.car = String(data.get("car") || "");
    bookingState.step = bookingState.car ? 1 : 0;
    renderBooking();
    $("#booking").scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
  });

  $("#quick-car").addEventListener("change", event => selectVehicle(event.target.value));
  $("#booking-form").addEventListener("change", event => {
    if (event.target.name === "car") {
      selectVehicle(event.target.value);
    } else if (event.target.name === "start") {
      const endDate = $('input[name="end"]', $("#step-content"));
      if (endDate) {
        endDate.min = event.target.value;
        if (endDate.value && endDate.value < event.target.value) endDate.value = "";
      }
    }
  });

  $("#back").addEventListener("click", () => {
    if (bookingState.step > 0) {
      bookingState.step -= 1;
      renderBooking();
    }
  });

  $("#next").addEventListener("click", () => {
    const error = captureBookingStep();
    if (error) {
      showNotice($("#booking-notice"), error, true);
      return;
    }
    if (bookingState.step < 4) {
      bookingState.step += 1;
      renderBooking();
      return;
    }
    const bookingCar = CARS.find(car => car.name === bookingState.car);
    const carLabel = bookingCar ? t(bookingCar.nameKey) : bookingState.car;
    const modeLabel = t(bookingState.mode === "driver" ? "withDriver" : "selfDrive");
    const message = [
      `Hello ${BUSINESS_NAME},`,
      `Booking Request Summary:`,
      `• Name: ${bookingState.name}`,
      `• Phone: ${bookingState.phone}`,
      `• Email: ${bookingState.email}`,
      `• Vehicle: ${carLabel}`,
      `• Route: ${bookingState.pickup} to ${bookingState.dropoff}`,
      `• Dates: ${bookingState.start} to ${bookingState.end}`,
      `• Option: ${modeLabel}`
    ].join("\n");
    const subject = `Booking Request: ${carLabel} - ${bookingState.name} | ${BUSINESS_NAME}`;
    const notice = $("#booking-notice");
    notice.innerHTML = `${esc(t("requestReady"))}
      <div class="wa-row">
        <button type="button" class="button button-small button-whatsapp" id="booking-send-wa">${esc(t("sendViaWhatsApp"))} ↗</button>
        <button type="button" class="button button-small button-gmail" id="booking-send-gmail">${esc(t("sendViaGmail"))} ↗</button>
      </div>`;
    notice.className = "notice show";
    $("#next").textContent = t("requestPrepared");

    $("#booking-send-wa")?.addEventListener("click", () => {
      const url = whatsappUrl(message);
      openComposerWithFallback(url, url, t("whatsappSendBtn"), notice, t("whatsappOpenedNote"));
    });
    $("#booking-send-gmail")?.addEventListener("click", () => {
      openComposerWithFallback(
        gmailComposeUrl(subject, message),
        mailtoUrl(subject, message),
        t("mailtoFallbackBtn"),
        notice,
        t("gmailOpenedNote")
      );
    });
  });

  $("#send-whatsapp-btn").addEventListener("click", () => handleDualSend("whatsapp"));
  $("#send-gmail-btn").addEventListener("click", () => handleDualSend("gmail"));
  $("#contact-form").addEventListener("submit", event => {
    event.preventDefault();
    handleDualSend("whatsapp");
  });

  document.addEventListener("change", event => {
    if (event.target.matches('input[type="date"][name="start"]')) {
      const endDate = $('input[type="date"][name="end"]', event.target.form);
      if (endDate) endDate.min = event.target.value;
    }
  });

  $("#whatsapp-toggle").addEventListener("click", () => {
    const panel = $("#whatsapp-panel");
    setWhatsAppPopupOpen(panel.hidden);
  });

  $("#whatsapp-close").addEventListener("click", () => {
    setWhatsAppPopupOpen(false, false);
    $("#whatsapp-toggle").focus();
  });

  $("#wa-name").addEventListener("input", event => {
    persist(WA_STORAGE_NAME, event.target.value.trim());
    updateWaContinueLink();
  });

  $("#wa-phone").addEventListener("input", event => {
    persist(WA_STORAGE_PHONE, event.target.value.trim());
    updateWaContinueLink();
  });

  $("#wa-form").addEventListener("submit", async event => {
    event.preventDefault();
    const input = $("#wa-input");
    const message = input.value.trim();
    if (!message) return;
    input.value = "";
    await sendWhatsAppMessage(message);
  });

  $("#assistant-toggle").addEventListener("click", () => {
    const panel = $("#assistant-panel");
    const open = panel.hidden;
    if (open) setWhatsAppPopupOpen(false, false);
    panel.hidden = !open;
    $("#assistant-toggle").setAttribute("aria-expanded", String(open));
    if (open) $("#chat-input").focus();
  });

  $("#assistant-close").addEventListener("click", () => {
    $("#assistant-panel").hidden = true;
    $("#assistant-toggle").setAttribute("aria-expanded", "false");
    $("#assistant-toggle").focus();
  });

  $("#chat-form").addEventListener("submit", event => {
    event.preventDefault();
    const input = $("#chat-input");
    const message = input.value.trim();
    if (!message || chatBusy) return;
    input.value = "";
    replyToChat(message);
  });

  $("#quick-replies").addEventListener("click", event => {
    const chip = event.target.closest("[data-chat-prompt]");
    if (chip && !chatBusy) replyToChat(chip.dataset.chatPrompt);
  });

  const todayStr = new Date().toISOString().slice(0, 10);
  $$('input[type="date"]').forEach(input => { input.min = todayStr; });
  const contactDate = $("#contact-date");
  if (contactDate && !contactDate.value) contactDate.value = todayStr;
  document.documentElement.classList.add("js-ready");

})();
