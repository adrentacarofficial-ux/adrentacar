(() => {
  "use strict";

  const WHATSAPP_NUMBERS = ["923040537000", "923023170000"];
  const THEME_KEYS = ["desert", "midnight", "alpine", "crimson", "cobalt", "terracotta", "teal", "espresso"];
  const LANGUAGES = {
    roman: { html: "ur-Latn", dir: "ltr" },
    sd: { html: "sd", dir: "rtl" },
    en: { html: "en", dir: "ltr" },
    ur: { html: "ur", dir: "rtl" }
  };
  const COPY = {
    en: {
      topline:"Premium car rental · Salehpur, Sukkur",callWhatsApp:"Call / WhatsApp",brandTag:"Your road, your way",navHome:"Home",navFleet:"Fleet",navAbout:"About",navServices:"Services",navBooking:"Booking",navGallery:"Gallery",navContact:"Contact",bookVehicle:"Book a vehicle ↗",
      languageLabel:"Language",themeLabel:"Color theme",openNav:"Open navigation",closeNav:"Close navigation",closeAssistant:"Close assistant",closeImage:"Close image",langRoman:"Roman Urdu",langSindhi:"Sindhi",langEnglish:"English",langUrdu:"Urdu",
      themeDesert:"Desert Sand & Charcoal",themeMidnight:"Midnight Onyx & Gold",themeAlpine:"Alpine Emerald & Ivory",themeCrimson:"Crimson Rally & Slate",themeCobalt:"Royal Cobalt & Silver",themeTerracotta:"Sunset Terracotta & Cream",themeTeal:"Cyber Teal & Carbon",themeEspresso:"Warm Espresso & Champagne",
      heroEyebrow:"Salehpur, Sukkur · Ready for the road",heroTitle:"The right ride.<br>For every road.",heroText:"From city plans to open desert tracks, find a capable vehicle and friendly local help for the journey ahead.",exploreFleet:"Explore the fleet ↗",ourServices:"Discover our services",pointDaily:"Daily & monthly rentals",pointDriver:"Self-drive or with driver",pointSupport:"Local support",fleetLineup:"The A.D. fleet",inspectImage:"Tap to inspect image",
      quickTitle:"Plan your next trip",quickSub:"A few details to get started",pickupLocation:"Pick-up location",pickupPlaceholder:"Salehpur, Sukkur",startDate:"Pick-up date",endDate:"Return date",vehicle:"Vehicle",chooseVehicle:"Choose a vehicle",planBooking:"Plan a booking →",
      fleetEyebrow:"Made for your kind of miles",fleetHeading:"A great ride for every road.",fleetIntro:"Choose a vehicle, share your dates, and our local team will help arrange a suitable daily or monthly rental.",ratesTitle:"Clear plans, confirmed by our team.",ratesText:"Rates depend on your dates and route. Call or message us for current availability and pricing.",askRates:"Ask about rates ↗",availability:"Available for booking",seats:"seats",automatic:"Automatic",manual:"Manual",diesel:"Diesel",petrol:"Petrol",callForRates:"Call for best rates",dailyMonthly:"Daily · Monthly",bookNow:"Book now ↗",
      nameRevo:"Toyota Hilux Revo",nameVigo:"Toyota Hilux Vigo",nameCompact:"Suzuki / Jeep Sierra / Jimny",carRevoType:"Double-cab pickup · 4×4",carRevoText:"Spacious double cabin, confident road presence and an all-terrain character for longer routes and open country.",carVigoType:"Classic double-cab pickup · 4×4",carVigoText:"A practical classic Hilux with a roomy cabin for family visits, work trips and everyday travel.",carCompactType:"Compact 4×4 · Jimny, Sierra & Jeep",carCompactText:"Compact proportions and rugged 4×4 character for tighter roads, city journeys and adventurous routes.",
      aboutPhoto:"Hilux Revo on a sandy track",aboutEyebrow:"Local roots, thoughtful service",aboutHeading:"We make the road feel closer.",aboutText1:"M/S A.D. Rent a Car makes getting around simple. We listen to your plans, help you choose a suitable vehicle, and make the arrangements clear from the start.",aboutText2:"Planning a family visit, a work trip or a weekend off-road? Our Salehpur team is a call away.",statLocal:"Local",statLocation:"Salehpur, Sukkur",statPersonal:"Personal",statSupport:"Friendly support",statFlexible:"Flexible",statPlans:"Daily or monthly",featureReady:"Road-ready vehicles",featureReadyText:"A capable match for your trip.",featureClear:"Clear arrangements",featureClearText:"Talk through your plan with us.",
      servicesEyebrow:"Travel, your way",servicesHeading:"Choose the support you need.",servicesIntro:"Flexible vehicle rental for everyday journeys, business travel and longer plans.",serviceDaily:"Daily rental",serviceDailyText:"A vehicle for a day out, a few appointments or a weekend drive.",serviceDailyLink:"Plan a daily rental ↗",serviceMonthly:"Monthly rental",serviceMonthlyText:"Longer-term access with a rental plan arranged around your dates.",serviceMonthlyLink:"Ask for monthly rates ↗",serviceCorporate:"Corporate packages",serviceCorporateText:"Practical transport for teams and business requirements.",serviceCorporateLink:"Discuss a business plan ↗",serviceAirport:"Airport transfers",serviceAirportText:"Arrange a pickup or drop-off in advance and travel with less to think about.",serviceAirportLink:"Arrange a transfer ↗",serviceSelf:"Self-drive",serviceSelfText:"Take the keys and follow the route that works for you.",serviceSelfLink:"Choose self-drive ↗",serviceDriver:"With-driver service",serviceDriverText:"Sit back and leave the drive to a professional driver.",serviceDriverLink:"Request a driver ↗",
      bookingEyebrow:"Five simple steps",bookingHeading:"Let’s plan your ride.",bookingIntro:"Share a few details. Our team will confirm availability and the best rate. No payment is taken on this website.",back:"← Back",continue:"Continue →",journeySummary:"Your journey",pickupShort:"Pick-up",notSet:"Not set",dates:"Dates",rentalPeriod:"Rental period",rate:"Rate",bookingConfirmed:"Booking requests are confirmed by our team.",
      stepVehicle:"Vehicle",stepTrip:"Journey",stepService:"Rental style",stepDetails:"Your details",stepReview:"Review",stepChooseVehicle:"Choose your vehicle",stepVehicleHint:"Rates are confirmed personally by our team.",stepTripHeading:"Where and when?",dropoffLocation:"Drop-off location",dropoffPlaceholder:"Destination",stepServiceHeading:"Choose your rental style",selfDrive:"Self-drive",withDriver:"With driver",stepDetailsHeading:"Your contact details",fullName:"Full name",phone:"Phone",email:"Email",stepReviewHeading:"Review your request",reviewIntro:"Our team will confirm availability and the final rate.",enterLocations:"Enter locations and valid dates.",chooseCarError:"Choose a vehicle to continue.",chooseRentalError:"Choose a rental style.",enterDetailsError:"Enter your name, phone and email.",validEmailError:"Enter a valid email.",requestReady:"Your request is ready. Choose a WhatsApp contact below to send it.",whatsappFirst:"WhatsApp 03040-537000 ↗",whatsappSecond:"WhatsApp 03023-170000 ↗",requestPrepared:"Request prepared ✓",dayCount:"day(s)",
      galleryEyebrow:"Closer look, full detail",galleryHeading:"Meet the collection.",galleryIntro:"Every image fits inside its frame. Tap any photo to inspect the full-size original.",groupRevo:"Toyota Hilux Revo",groupRevoIntro:"Exterior views, cabin details and desert-ready angles of the 2026 Revo.",groupVigo:"Toyota Hilux Vigo",groupVigoIntro:"Front and rear views of the classic Hilux Vigo.",groupCompact:"Compact 4×4s",groupCompactIntro:"Jimny, Jeep Sierra and compact 4×4 photos from the collection.",photoBuilding:"2026 Revo · Three-quarter view",photoDashboard:"2026 Revo · Dashboard & cockpit",photoDesertRear:"2026 Revo · Desert rear view",photoDesertSide:"2026 Revo · Desert side view",photoFrontSeats:"2026 Revo · Front seats",photoFront:"2026 Revo · Front view",photoRearAngle:"2026 Revo · Rear three-quarter view",photoRearExterior:"2026 Revo · Exterior",photoRearSeat:"2026 Revo · Rear seats",photoWheel:"2026 Revo · Wheel detail",photoRevoFrontSand:"Revo · Front view on sand",photoRevoRearHouse:"Revo · Rear view at the office",photoRevoRearSand:"Revo · Rear view on sand",photoRevoSideFront:"Revo · Side profile",photoVigoFront:"Hilux Vigo · Front view",photoVigoRear:"Hilux Vigo · Rear view",photoJimnyFront:"Jimny · Front view",photoJimnySide:"Jimny · Side profile",photoSierra:"Jeep Sierra · Front view",photoJeepCity:"Jeep · City view",toyotaLogo:"Toyota logo",
      calloutEyebrow:"A little more room to roam",calloutHeading:"Ask us about monthly packages.",calloutText:"Tell us your route and dates. We’ll help you find a comfortable rental plan.",talkTeam:"Talk to our team ↗",
      contactEyebrow:"We’re easy to reach",contactHeading:"Let’s talk about your trip.",contactIntro:"Call, email or send a note. We’ll help with the details.",office:"Office",officeMap:"Salehpur Sukkur Office · Open map ↗",email:"Email",mapText:"Open the supplied map location.",viewMap:"View map ↗",contactFormEyebrow:"Get in touch",sendMessage:"Send a message",formWhatsAppNote:"This form prepares a message for WhatsApp. It does not send email.",yourName:"Your name",emailAddress:"Email address",yourMessage:"Your message",messagePlaceholder:"How can we help?",continueWhatsApp:"Continue on WhatsApp ↗",
      explore:"Explore",planJourney:"Plan a journey",footerIntro:"Thoughtful local service and capable vehicles for the road ahead.",footerPlan:"Find a vehicle for your dates.",startBooking:"Start booking ↗",
      assistantButton:"Ask A.D.",assistantName:"A.D. Assistant",assistantLocal:"Local website guide · no live AI connection",chatPlaceholder:"Ask about vehicles or bookings",chatGreeting:"Hello! I can help you compare our Revo, Vigo and compact 4×4s, plan a rental, or find the right contact. I’m a built-in website guide, not a live AI service.",chipFleet:"Compare vehicles",chipRates:"Rates & booking",chipRoute:"City or off-road?",chipContact:"Contact the team",chatRevo:"The Toyota Hilux Revo is our spacious double-cab 4×4 pickup, listed as automatic diesel with 5 seats. Its roomy cabin and all-terrain character make it a good fit for longer highway trips, family luggage and desert routes. Confirm the exact vehicle and conditions with our team.",chatVigo:"The Toyota Hilux Vigo is a classic double-cab 4×4 pickup, listed as manual diesel with 5 seats. It is a practical option for work, family visits and longer journeys. Ask our team to confirm availability and rental conditions.",chatCompact:"The compact 4×4 collection includes Suzuki Jimny, Jeep Sierra and other compact Jeep photos. Their smaller footprint suits city streets and tighter routes; ask the team which specific vehicle is available for your dates and whether your planned off-road route is suitable.",chatRates:"The website does not list fixed rental prices. Rates depend on dates and route, and are confirmed by the team. Call 03040-537000 or 03023-170000, or use the booking form to prepare a WhatsApp request.",chatBooking:"Use the booking form to choose a vehicle, pick-up and drop-off places, dates, driver preference and contact details. Review your request, then choose a WhatsApp number to send it. The site does not take payment or confirm availability automatically.",chatFamily:"For family trips or luggage, start by asking about the Hilux Revo or Vigo double-cab pickups (both listed with 5 seats). Seat and luggage needs vary, so confirm the exact vehicle, passenger capacity and luggage space before booking.",chatRoute:"For city trips and tighter roads, ask about the compact 4×4s such as Jimny or Jeep Sierra. For highway, desert or cargo journeys, compare the double-cab Revo and Vigo. Off-road suitability depends on route and conditions—confirm with the team.",chatFeatures:"Use the language selector for Roman Urdu, Sindhi, English or Urdu; Sindhi and Urdu switch the page to right-to-left. The palette selector offers eight saved themes. Tap a photo to inspect it. The booking form prepares a WhatsApp message; it does not accept payment.",chatContact:"Call or WhatsApp 03040-537000 or 03023-170000. The contact form also prepares a WhatsApp message. Official WhatsApp availability and number should be verified with the owner before launch.",chatFallback:"I can help with the Revo, Vigo, compact 4×4s, choosing a vehicle, booking steps, site features and contacting the team. Ask about rates, a route, or a specific vehicle and I’ll guide you.",chatLink:"Message us on WhatsApp ↗",
      waPrefill:"Hello, I’m interested in renting a vehicle. Please share current availability and rates.",
      offlineAction:"Internet is needed for maps and WhatsApp. For help offline, call 03040-537000 or 03023-170000."
    },
    roman: {
      topline:"Behtareen car rental · Salehpur, Sukkur",callWhatsApp:"Call / WhatsApp",brandTag:"Aap ka safar, aap ka andaaz",navHome:"Home",navFleet:"Gaariyan",navAbout:"Hamare baare mein",navServices:"Services",navBooking:"Booking",navGallery:"Gallery",navContact:"Raabta",bookVehicle:"Gaari book karein ↗",
      languageLabel:"Zabaan",themeLabel:"Rang theme",openNav:"Navigation kholein",closeNav:"Navigation band karein",closeAssistant:"Assistant band karein",closeImage:"Tasveer band karein",langRoman:"Roman Urdu",langSindhi:"Sindhi",langEnglish:"English",langUrdu:"Urdu",
      themeDesert:"Sehra ki rait aur charcoal",themeMidnight:"Midnight onyx aur sona",themeAlpine:"Alpine sabz aur ivory",themeCrimson:"Crimson rally aur slate",themeCobalt:"Royal cobalt aur silver",themeTerracotta:"Sunset terracotta aur cream",themeTeal:"Cyber teal aur carbon",themeEspresso:"Garam espresso aur champagne",
      heroEyebrow:"Salehpur, Sukkur · Safar ke liye tayyar",heroTitle:"Sahi gaari.<br>Har raaste ke liye.",heroText:"Shehar ke safar se khulay registani raaston tak, apne aglay safar ke liye bharosemand gaari aur dosti bhari maqami madad paayen.",exploreFleet:"Gaariyan dekhein ↗",ourServices:"Hamari services dekhein",pointDaily:"Rozana aur mahana kiraya",pointDriver:"Khud chalayein ya driver ke saath",pointSupport:"Maqami madad",fleetLineup:"A.D. ki gaariyan",inspectImage:"Tasveer dekhne ke liye tap karein",
      quickTitle:"Apna agla safar plan karein",quickSub:"Shuru karne ke liye chand tafseelat",pickupLocation:"Pick-up ki jagah",pickupPlaceholder:"Salehpur, Sukkur",startDate:"Pick-up ki tareekh",endDate:"Wapsi ki tareekh",vehicle:"Gaari",chooseVehicle:"Gaari chunein",planBooking:"Booking plan karein →",
      fleetEyebrow:"Aap ke safar ke liye",fleetHeading:"Har raaste ke liye behtareen gaari.",fleetIntro:"Gaari aur tareekhein chunein; hamari maqami team munasib rozana ya mahana rental arrange karne mein madad karegi.",ratesTitle:"Wazeh plan, team se tasdeeq shuda.",ratesText:"Kiraya tareekh aur route par munhasir hai. Dastiyabi aur qeemat ke liye call ya paigham karein.",askRates:"Kiraye ki maloomat lein ↗",availability:"Booking ke liye dastiyab",seats:"seatein",automatic:"Automatic",manual:"Manual",diesel:"Diesel",petrol:"Petrol",callForRates:"Behtareen kiraye ke liye call karein",dailyMonthly:"Rozana · Mahana",bookNow:"Ab book karein ↗",
      nameRevo:"Toyota Hilux Revo",nameVigo:"Toyota Hilux Vigo",nameCompact:"Suzuki / Jeep Sierra / Jimny",carRevoType:"Double-cabin pickup · 4×4",carRevoText:"Kushada double cabin, mazboot road presence aur all-terrain andaaz—lambay safar aur khulay ilaqon ke liye.",carVigoType:"Classic double-cabin pickup · 4×4",carVigoText:"Family mulaqat, kaam aur rozmarra safar ke liye kushada cabin wali amli classic Hilux.",carCompactType:"Compact 4×4 · Jimny, Sierra aur Jeep",carCompactText:"Chhota size aur mazboot 4×4 andaaz—tang raaston, shehri safar aur adventure ke liye.",
      aboutPhoto:"Rait par Toyota Hilux Revo",aboutEyebrow:"Maqami talluq, sochi samjhi khidmat",aboutHeading:"Hum safar ko aur qareeb laate hain.",aboutText1:"M/S A.D. Rent a Car aap ka safar asaan banata hai. Hum aap ka plan samajh kar munasib gaari chunnay mein madad karte hain aur shuru se saaf arrangements karte hain.",aboutText2:"Khandani mulaqat, kaam ka safar ya weekend off-road? Salehpur ki hamari team se rabta karein.",statLocal:"Maqami",statLocation:"Salehpur, Sukkur",statPersonal:"Zaati",statSupport:"Dostana madad",statFlexible:"Lachakdar",statPlans:"Rozana ya mahana",featureReady:"Safar ke liye tayyar gaariyan",featureReadyText:"Aap ke safar ke liye munasib gaari.",featureClear:"Saaf arrangements",featureClearText:"Apna plan hamare saath discuss karein.",
      servicesEyebrow:"Apne andaaz mein safar",servicesHeading:"Apni zaroorat ki madad chunein.",servicesIntro:"Rozmarra safar, kaarobari safar aur lambay plans ke liye flexible rental.",serviceDaily:"Rozana rental",serviceDailyText:"Ek din ke kaam, chand mulaqaton ya weekend drive ke liye gaari.",serviceDailyLink:"Rozana rental plan karein ↗",serviceMonthly:"Mahana rental",serviceMonthlyText:"Aap ki tareekhon ke mutabiq lambay arsay ka rental plan.",serviceMonthlyLink:"Mahana kiraya poochein ↗",serviceCorporate:"Corporate packages",serviceCorporateText:"Teams aur kaarobari zarooriyat ke liye amli transport.",serviceCorporateLink:"Business plan discuss karein ↗",serviceAirport:"Airport transfers",serviceAirportText:"Pick-up ya drop-off pehle se arrange karein aur be-fikr safar karein.",serviceAirportLink:"Transfer arrange karein ↗",serviceSelf:"Khud drive karein",serviceSelfText:"Chaabi lein aur apne munasib raaste par niklein.",serviceSelfLink:"Self-drive chunein ↗",serviceDriver:"Driver ke saath",serviceDriverText:"Aaram se baithain aur drive professional driver par chhor dein.",serviceDriverLink:"Driver darkhwast karein ↗",
      bookingEyebrow:"Paanch asaan qadam",bookingHeading:"Apna safar plan karte hain.",bookingIntro:"Kuch tafseelat dein. Hamari team dastiyabi aur behtareen kiraye ki tasdeeq karegi. Website par payment nahi hoti.",back:"← Wapas",continue:"Aagay →",journeySummary:"Aap ka safar",pickupShort:"Pick-up",notSet:"Abhi nahi",dates:"Tareekhein",rentalPeriod:"Kiraye ki muddat",rate:"Kiraya",bookingConfirmed:"Booking ki tasdeeq hamari team karti hai.",
      stepVehicle:"Gaari",stepTrip:"Safar",stepService:"Rental qisam",stepDetails:"Tafseelat",stepReview:"Jaiza",stepChooseVehicle:"Apni gaari chunein",stepVehicleHint:"Kiraye ki tasdeeq hamari team karegi.",stepTripHeading:"Kahan aur kab?",dropoffLocation:"Drop-off ki jagah",dropoffPlaceholder:"Manzil",stepServiceHeading:"Rental ka andaaz chunein",selfDrive:"Khud drive karein",withDriver:"Driver ke saath",stepDetailsHeading:"Aap ki raabtay ki tafseelat",fullName:"Poora naam",phone:"Phone",email:"Email",stepReviewHeading:"Darkhwast ka jaiza",reviewIntro:"Hamari team dastiyabi aur aakhri kiraye ki tasdeeq karegi.",enterLocations:"Jagah aur durust tareekhein darj karein.",chooseCarError:"Aagay barhne ke liye gaari chunein.",chooseRentalError:"Rental ka andaaz chunein.",enterDetailsError:"Naam, phone aur email darj karein.",validEmailError:"Durust email darj karein.",requestReady:"Aap ki darkhwast tayyar hai. Bhejne ke liye WhatsApp number chunein.",whatsappFirst:"WhatsApp 03040-537000 ↗",whatsappSecond:"WhatsApp 03023-170000 ↗",requestPrepared:"Darkhwast tayyar ✓",dayCount:"din",
      galleryEyebrow:"Qareeb se, poori tafseel",galleryHeading:"Hamari gaariyon se miliye.",galleryIntro:"Har tasveer apne frame mein poori nazar aati hai. Bari tasveer dekhne ke liye tap karein.",groupRevo:"Toyota Hilux Revo",groupRevoIntro:"2026 Revo ke exterior, cabin aur desert safar ki tasaveer.",groupVigo:"Toyota Hilux Vigo",groupVigoIntro:"Classic Hilux Vigo ke aglay aur pichlay manazir.",groupCompact:"Compact 4×4 gaariyan",groupCompactIntro:"Collection mein Jimny, Jeep Sierra aur compact 4×4 tasaveer.",photoBuilding:"2026 Revo · Teen-chauthai view",photoDashboard:"2026 Revo · Dashboard aur cockpit",photoDesertRear:"2026 Revo · Sehra, pichla view",photoDesertSide:"2026 Revo · Sehra, side view",photoFrontSeats:"2026 Revo · Agli seats",photoFront:"2026 Revo · Agla view",photoRearAngle:"2026 Revo · Pichla teen-chauthai view",photoRearExterior:"2026 Revo · Exterior",photoRearSeat:"2026 Revo · Pichli seats",photoWheel:"2026 Revo · Tyre detail",photoRevoFrontSand:"Revo · Rait par agla view",photoRevoRearHouse:"Revo · Office par pichla view",photoRevoRearSand:"Revo · Rait par pichla view",photoRevoSideFront:"Revo · Side profile",photoVigoFront:"Hilux Vigo · Agla view",photoVigoRear:"Hilux Vigo · Pichla view",photoJimnyFront:"Jimny · Agla view",photoJimnySide:"Jimny · Side profile",photoSierra:"Jeep Sierra · Agla view",photoJeepCity:"Jeep · Shehri view",toyotaLogo:"Toyota logo",
      calloutEyebrow:"Safar ke liye kuch aur gunjaish",calloutHeading:"Mahana packages ke baare mein poochein.",calloutText:"Apna route aur tareekhein batayein. Hum munasib rental plan dhoondne mein madad karenge.",talkTeam:"Team se baat karein ↗",
      contactEyebrow:"Hum se rabta asaan hai",contactHeading:"Apne safar ke baare mein baat karein.",contactIntro:"Call, email ya paigham bhejein. Hum tafseelat mein madad karenge.",office:"Daftar",officeMap:"Salehpur Sukkur daftar · Map kholein ↗",email:"Email",mapText:"Di hui map location kholein.",viewMap:"Map dekhein ↗",contactFormEyebrow:"Raabta karein",sendMessage:"Paigham bhejein",formWhatsAppNote:"Yeh form WhatsApp paigham tayyar karta hai; email nahi bhejta.",yourName:"Aap ka naam",emailAddress:"Email address",yourMessage:"Aap ka paigham",messagePlaceholder:"Hum kis tarah madad karein?",continueWhatsApp:"WhatsApp par jaari rakhein ↗",
      explore:"Dekhein",planJourney:"Safar plan karein",footerIntro:"Raaste ke liye sochi samjhi maqami khidmat aur bharosemand gaariyan.",footerPlan:"Apni tareekhon ke liye gaari dhoondein.",startBooking:"Booking shuru karein ↗",
      assistantButton:"A.D. se poochein",assistantName:"A.D. Assistant",assistantLocal:"Maqami website guide · live AI service nahi",chatPlaceholder:"Gaari ya booking ke baare mein poochein",chatGreeting:"Salam! Main Revo, Vigo aur compact 4×4 gaariyon ka muqabla, rental plan ya raabta dhoondne mein madad kar sakta hoon. Yeh website ka built-in guide hai, live AI service nahi.",chipFleet:"Gaariyon ka muqabla",chipRates:"Kiraya aur booking",chipRoute:"Shehar ya off-road?",chipContact:"Team se raabta",chatRevo:"Toyota Hilux Revo kushada double-cab 4×4 pickup hai; is website par 5 seats, automatic aur diesel ke taur par di gayi hai. Is ka kushada cabin aur all-terrain andaaz lambay highway safar, khandani samaan aur registani raaston ke liye munasib hai. Gaari aur sharaait team se pakki karein.",chatVigo:"Toyota Hilux Vigo classic double-cab 4×4 pickup hai; website par 5 seats, manual aur diesel ke saath di gayi hai. Kaam, khandani mulaqat aur lambay safar ke liye amli intikhab hai. Dastiyabi aur sharaait team se poochein.",chatCompact:"Compact 4×4 collection mein Suzuki Jimny, Jeep Sierra aur doosri compact Jeep tasaveer hain. Chhota size shehri aur tang raaston ke liye mufeed hai; apni tareekhon mein kaunsi gaari mil sakti hai aur off-road route munasib hai ya nahi, team se poochein.",chatRates:"Website par muqarrar kiraye nahi diye gaye. Kiraya tareekh aur route par munhasir hai aur team tasdeeq karti hai. 03040-537000 ya 03023-170000 par call karein, ya WhatsApp darkhwast tayyar karne ke liye booking form istemal karein.",chatBooking:"Booking form mein gaari, pick-up/drop-off ki jagah, tareekhein, driver ki pasand aur raabtay ki tafseelat chunein. Jaiza le kar WhatsApp number par bhejein. Website payment nahi leti aur dastiyabi khud confirm nahi karti.",chatFamily:"Khandani safar ya samaan ke liye Revo ya Vigo double-cab pickup ke baare mein poochein (dono 5 seats ke saath listed hain). Asal gaari, sawariyon ki gunjaish aur samaan ki jagah booking se pehle pakki karein.",chatRoute:"Shehar aur tang raaston ke liye Jimny ya Jeep Sierra jaisi compact 4×4 ke baare mein poochein. Highway, sehra ya cargo ke liye Revo aur Vigo ka muqabla karein. Off-road suitability route aur haalat par munhasir hai; team se tasdeeq karein.",chatFeatures:"Roman Urdu, Sindhi, English ya Urdu ke liye language selector istemal karein; Sindhi aur Urdu mein page daein se baein ho jata hai. Theme selector mein aath themes hain. Tasveer ko tap kar ke dekhein. Booking form WhatsApp paigham tayyar karta hai, payment nahi leta.",chatContact:"03040-537000 ya 03023-170000 par call ya WhatsApp karein. Contact form bhi WhatsApp paigham tayyar karta hai. Live WhatsApp number ki dastiyabi launch se pehle owner se pakki karein.",chatFallback:"Main Revo, Vigo, compact 4×4, gaari chunnay, booking, website ke features aur team se raabtay mein madad kar sakta hoon. Kiraya, route ya gaari ke baare mein poochein.",chatLink:"WhatsApp par paigham bhejein ↗",
      waPrefill:"Salam, main gaari rent par lena chahta/chahti hoon. Meherbani kar ke dastiyabi aur kiraya batayein.",
      offlineAction:"Map aur WhatsApp ke liye internet zaroori hai. Offline madad ke liye 03040-537000 ya 03023-170000 par call karein."
    },
    sd: {
      topline:"سٺين گاڏين جو ڪرايو · صالح پور، سکر",callWhatsApp:"ڪال / واٽس ايپ",brandTag:"توهان جو سفر، توهان جي پسند",navHome:"گهر",navFleet:"گاڏيون",navAbout:"اسان بابت",navServices:"سهولتون",navBooking:"بڪنگ",navGallery:"تصويرون",navContact:"رابطو",bookVehicle:"گاڏي بڪ ڪريو ↗",
      languageLabel:"ٻولي",themeLabel:"رنگ",openNav:"مينيو کوليو",closeNav:"مينيو بند ڪريو",closeAssistant:"مددگار بند ڪريو",closeImage:"تصوير بند ڪريو",langRoman:"رومن اردو",langSindhi:"سنڌي",langEnglish:"انگريزي",langUrdu:"اردو",
      themeDesert:"ريت جهڙو ۽ ڪارو",themeMidnight:"رات جهڙو ڪارو ۽ سون",themeAlpine:"سائو ۽ ڪريم",themeCrimson:"ڳاڙهو ۽ ڀورو",themeCobalt:"نيرو ۽ چاندي",themeTerracotta:"مٽيءَ جهڙو نارنگي ۽ ڪريم",themeTeal:"فيروزي ۽ ڪارو",themeEspresso:"ڪافي رنگ ۽ هلڪو سونهري",
      heroEyebrow:"صالح پور، سکر · سفر لاءِ تيار",heroTitle:"سٺي گاڏي.<br>هر رستي لاءِ.",heroText:"شهر جي رستن کان ريگستان تائين، ايندڙ سفر لاءِ سٺي گاڏي ۽ مقامي مدد وٺو.",exploreFleet:"گاڏيون ڏسو ↗",ourServices:"سهولتون ڏسو",pointDaily:"روزانو ۽ ماهوار ڪرايو",pointDriver:"پاڻ هلائو يا ڊرائيور سان",pointSupport:"مقامي مدد",fleetLineup:"A.D. جون گاڏيون",inspectImage:"وڏي تصوير ڏسڻ لاءِ دٻايو",
      quickTitle:"ايندڙ سفر جو منصوبو ٺاهيو",quickSub:"شروع ڪرڻ لاءِ ٿوري ڄاڻ ڏيو",pickupLocation:"کڻڻ جي جاءِ",pickupPlaceholder:"صالح پور، سکر",startDate:"کڻڻ جي تاريخ",endDate:"واپسي جي تاريخ",vehicle:"گاڏي",chooseVehicle:"گاڏي چونڊيو",planBooking:"بڪنگ شروع ڪريو →",
      fleetEyebrow:"توهان جي سفر لاءِ",fleetHeading:"هر رستي لاءِ سٺي گاڏي.",fleetIntro:"گاڏي ۽ تاريخون چونڊيو. اسان جي ٽيم روزاني يا ماهوار ڪرايو وٺڻ ۾ مدد ڪندي.",ratesTitle:"صاف ڳالهه، ٽيم کان پڪي.",ratesText:"ڪرايو تاريخن ۽ رستي تي آهي. موجودگي ۽ قيمت لاءِ ڪال يا پيغام ڪريو.",askRates:"ڪرايو پڇو ↗",availability:"بڪنگ لاءِ موجود",seats:"سيٽون",automatic:"آٽوميٽڪ",manual:"مينوئل",diesel:"ڊيزل",petrol:"پيٽرول",callForRates:"ڪرايو پڇڻ لاءِ ڪال ڪريو",dailyMonthly:"روزانو · ماهوار",bookNow:"بڪ ڪريو ↗",
      nameRevo:"ٽويوٽا هيلڪس ريوو",nameVigo:"ٽويوٽا هيلڪس ويگو",nameCompact:"سوزوڪي / جيپ سيرا / جمني",carRevoType:"ڊبل ڪيبن پڪ اَپ · 4×4",carRevoText:"وڏي ڊبل ڪيبن ۽ مضبوط 4×4 گاڏي. ڊگهي سفر ۽ کليل رستن لاءِ سٺي.",carVigoType:"ڪلاسڪ ڊبل ڪيبن پڪ اَپ · 4×4",carVigoText:"خاندان، ڪم ۽ روزاني سفر لاءِ وڏي ڪيبن واري هيلڪس.",carCompactType:"ننڍي 4×4 · جمني، سيرا ۽ جيپ",carCompactText:"ننڍي گاڏي، جيڪا شهر ۽ سوڙهن رستن تي هلائڻ ۾ سولي آهي.",
      aboutPhoto:"واريءَ واري رستي تي هيلڪس ريوو",aboutEyebrow:"اسان هتي جا آهيون، مدد لاءِ تيار",aboutHeading:"اسان توهان جو سفر آسان ڪريون ٿا.",aboutText1:"M/S A.D. Rent a Car توهان جو سفر سولو بڻائي ٿي. اسان توهان جي ڳالهه ٻڌون ٿا، مناسب گاڏي چونڊڻ ۾ مدد ڪريون ٿا ۽ شروع کان سڀ ڳالهيون صاف رکون ٿا.",aboutText2:"خاندان سان ملڻ، ڪم يا آف روڊ سفر؟ صالح پور ۾ اسان کي ڪال ڪريو.",statLocal:"هتي جا",statLocation:"صالح پور، سکر",statPersonal:"سڌي ڳالهه",statSupport:"دوستانه مدد",statFlexible:"چونڊ",statPlans:"روزانو يا ماهوار",featureReady:"سفر لاءِ گاڏيون",featureReadyText:"پنهنجي سفر لاءِ گاڏي چونڊيو.",featureClear:"صاف بندوبست",featureClearText:"پنهنجي ڳالهه اسان سان ڪريو.",
      servicesEyebrow:"پنهنجي مرضيءَ سان سفر",servicesHeading:"ضرورت جي سهولت چونڊيو.",servicesIntro:"روزاني، ڪم ۽ ڊگهي سفر لاءِ گاڏيون ڪرايي تي.",serviceDaily:"روزانو ڪرايو",serviceDailyText:"هڪ ڏينهن جي ڪم، ملاقات يا گهمڻ لاءِ گاڏي.",serviceDailyLink:"روزاني ڪرايو پڇو ↗",serviceMonthly:"ماهوار ڪرايو",serviceMonthlyText:"توهان جي تاريخن لاءِ ڊگهي مدي جو ڪرايو.",serviceMonthlyLink:"ماهوار ڪرايو پڇو ↗",serviceCorporate:"ڪم لاءِ گاڏيون",serviceCorporateText:"ڪم جي ٽيم يا آفيس لاءِ گاڏيون.",serviceCorporateLink:"ڪم بابت ڳالهايو ↗",serviceAirport:"ايئرپورٽ اچ وڃ",serviceAirportText:"ايئرپورٽ تان کڻڻ يا ڇڏڻ اڳواٽ طئي ڪريو.",serviceAirportLink:"ايئرپورٽ سواري پڇو ↗",serviceSelf:"پاڻ هلائو",serviceSelfText:"گاڏي پاڻ هلائي پنهنجي رستي تي وڃو.",serviceSelfLink:"پاڻ هلائڻ چونڊيو ↗",serviceDriver:"ڊرائيور سان",serviceDriverText:"ڊرائيور گاڏي هلائيندو، توهان آرام سان ويهو.",serviceDriverLink:"ڊرائيور پڇو ↗",
      bookingEyebrow:"پنج آسان قدم",bookingHeading:"اچو، سفر جو منصوبو ٺاهيون.",bookingIntro:"ٿوري ڄاڻ ڏيو. اسان جي ٽيم گاڏي ۽ ڪرايو پڪو ڪندي. هن ويب سائيٽ تي پئسا نه ڏبا.",back:"← پوئتي",continue:"اڳتي →",journeySummary:"توهان جو سفر",pickupShort:"کڻڻ",notSet:"اڃا نه",dates:"تاريخون",rentalPeriod:"ڪرايي جا ڏينهن",rate:"ڪرايو",bookingConfirmed:"بڪنگ جي پڪ اسان جي ٽيم ڪندي.",
      stepVehicle:"گاڏي",stepTrip:"سفر",stepService:"هلائڻ جو طريقو",stepDetails:"توهان جي ڄاڻ",stepReview:"جائزو",stepChooseVehicle:"گاڏي چونڊيو",stepVehicleHint:"ڪرايو اسان جي ٽيم پڪو ڪندي.",stepTripHeading:"ڪٿي ۽ ڪڏهن؟",dropoffLocation:"ڇڏڻ جي جاءِ",dropoffPlaceholder:"منزل",stepServiceHeading:"هلائڻ جو طريقو چونڊيو",selfDrive:"پاڻ هلائيندس",withDriver:"ڊرائيور سان",stepDetailsHeading:"توهان سان رابطو ڪيئن ڪجي؟",fullName:"پورو نالو",phone:"فون",email:"اي ميل",stepReviewHeading:"درخواست ڏسو",reviewIntro:"ٽيم گاڏي ۽ آخري ڪرايو پڪو ڪندي.",enterLocations:"کڻڻ ۽ ڇڏڻ جي جاءِ ۽ صحيح تاريخون ڏيو.",chooseCarError:"اڳتي وڌڻ لاءِ گاڏي چونڊيو.",chooseRentalError:"هلائڻ جو طريقو چونڊيو.",enterDetailsError:"نالو، فون ۽ اي ميل ڏيو.",validEmailError:"صحيح اي ميل لکو.",requestReady:"توهان جي درخواست تيار آهي. موڪلڻ لاءِ واٽس ايپ نمبر چونڊيو.",whatsappFirst:"واٽس ايپ 03040-537000 ↗",whatsappSecond:"واٽس ايپ 03023-170000 ↗",requestPrepared:"درخواست تيار ✓",dayCount:"ڏينهن",
      galleryEyebrow:"تصويرون ويجهو ڏسو",galleryHeading:"اسان جون گاڏيون.",galleryIntro:"هر تصوير پوري ڏسڻ ۾ ايندي. وڏي تصوير کولڻ لاءِ ان تي دٻايو.",groupRevo:"ٽويوٽا هيلڪس ريوو",groupRevoIntro:"2026 ريوو جون ٻاهريون ۽ اندر جون تصويرون.",groupVigo:"ٽويوٽا هيلڪس ويگو",groupVigoIntro:"هيلڪس ويگو جون اڳيان ۽ پويان تصويرون.",groupCompact:"ننڍيون 4×4 گاڏيون",groupCompactIntro:"جمني، جيپ سيرا ۽ ننڍين 4×4 گاڏين جون تصويرون.",photoBuilding:"2026 ريوو · سامهون کان پاسيرو",photoDashboard:"2026 ريوو · ڊيش بورڊ ۽ ڪيبن",photoDesertRear:"2026 ريوو · ريگستان ۾ پويان کان",photoDesertSide:"2026 ريوو · ريگستان ۾ پاسي کان",photoFrontSeats:"2026 ريوو · اڳيون سيٽون",photoFront:"2026 ريوو · سامهون کان",photoRearAngle:"2026 ريوو · پويان کان پاسيرو",photoRearExterior:"2026 ريوو · ٻاهريون تصوير",photoRearSeat:"2026 ريوو · پويون سيٽون",photoWheel:"2026 ريوو · ڦيٿي جي ويجهي تصوير",photoRevoFrontSand:"ريوو · واريءَ تي سامهون کان",photoRevoRearHouse:"ريوو · آفيس وٽ پويان کان",photoRevoRearSand:"ريوو · واريءَ تي پويان کان",photoRevoSideFront:"ريوو · پاسي کان",photoVigoFront:"هيلڪس ويگو · سامهون کان",photoVigoRear:"هيلڪس ويگو · پويان کان",photoJimnyFront:"جمني · سامهون کان",photoJimnySide:"جمني · پاسي کان",photoSierra:"جيپ سيرا · سامهون کان",photoJeepCity:"جيپ · شهر ۾",toyotaLogo:"ٽويوٽا جو نشان",
      calloutEyebrow:"وڌيڪ ڏينهن لاءِ گاڏي",calloutHeading:"ماهوار ڪرايي بابت پڇو.",calloutText:"پنهنجو رستو ۽ تاريخون ٻڌايو. اسان مناسب ڪرايو ڳولڻ ۾ مدد ڪنداسين.",talkTeam:"ٽيم سان ڳالهايو ↗",
      contactEyebrow:"اسان سان رابطو سولو آهي",contactHeading:"پنهنجي سفر بابت ڳالهايو.",contactIntro:"ڪال، اي ميل يا پيغام ڪريو. اسان مدد ڪنداسين.",office:"آفيس",officeMap:"صالح پور، سکر آفيس · نقشو کوليو ↗",email:"اي ميل",mapText:"نقشي تي آفيس ڏسو.",viewMap:"نقشو ڏسو ↗",contactFormEyebrow:"رابطو ڪريو",sendMessage:"پيغام موڪليو",formWhatsAppNote:"هي فارم واٽس ايپ تي پيغام ٺاهي ٿو. اي ميل نٿو موڪلي.",yourName:"توهان جو نالو",emailAddress:"اي ميل پتو",yourMessage:"توهان جو پيغام",messagePlaceholder:"اسان ڪيئن مدد ڪريون؟",continueWhatsApp:"واٽس ايپ تي موڪليو ↗",
      explore:"ڏسو",planJourney:"سفر ٺاهيو",footerIntro:"سٺيون گاڏيون ۽ مقامي مدد، توهان جي سفر لاءِ.",footerPlan:"پنهنجين تاريخن لاءِ گاڏي ڳوليو.",startBooking:"بڪنگ شروع ڪريو ↗",
      assistantButton:"A.D. کان پڇو",assistantName:"A.D. مددگار",assistantLocal:"ويب سائيٽ جو مددگار · لائيو AI ناهي",chatPlaceholder:"گاڏي يا بڪنگ بابت پڇو",chatGreeting:"سلام! مان ريوو، ويگو ۽ ننڍين 4×4 گاڏين بابت ڄاڻ ڏئي سگهان ٿو. ڪرايو، سفر يا رابطو پڇو. هي ويب سائيٽ جو مددگار آهي، لائيو AI ناهي.",chipFleet:"گاڏيون ڀيٽيو",chipRates:"ڪرايو ۽ بڪنگ",chipRoute:"شهر يا آف روڊ؟",chipContact:"ٽيم سان رابطو",chatRevo:"ٽويوٽا هيلڪس ريوو وڏي ڪيبن واري 4×4 پڪ اَپ آهي. ويب سائيٽ تي 5 سيٽون، آٽوميٽڪ ۽ ڊيزل لکيل آهي. اها ڊگهي سفر، خاندان جي سامان ۽ ريگستاني رستي لاءِ سٺي آهي. صحيح گاڏي ۽ شرطون ٽيم کان پڪ ڪريو.",chatVigo:"ٽويوٽا هيلڪس ويگو ڊبل ڪيبن واري پراڻي ماڊل جي 4×4 پڪ اَپ آهي. ويب سائيٽ تي 5 سيٽون، مينوئل ۽ ڊيزل لکيل آهي. ڪم، خاندان ۽ ڊگهي سفر لاءِ سٺي آهي. موجودگي ۽ شرطون ٽيم کان پڇو.",chatCompact:"ننڍين 4×4 گاڏين ۾ سوزوڪي جمني ۽ جيپ سيرا جون تصويرون آهن. اهي شهر ۽ سوڙهن رستن لاءِ سٺيون آهن. پنهنجي تاريخن لاءِ ڪهڙي گاڏي ملي سگهي ٿي، ٽيم کان پڇو.",chatRates:"ويب سائيٽ تي ڪرايو لکيل ناهي. ڪرايو تاريخن ۽ رستي مطابق ٿيندو. 03040-537000 يا 03023-170000 تي ڪال ڪريو، يا واٽس ايپ درخواست لاءِ بڪنگ فارم ڀريو.",chatBooking:"بڪنگ فارم ۾ گاڏي، کڻڻ ۽ ڇڏڻ جي جاءِ، تاريخون ۽ ڊرائيور چونڊيو. پنهنجي ڄاڻ ڏيو، درخواست ڏسو ۽ واٽس ايپ تي موڪليو. ويب سائيٽ تي ادائيگي يا پاڻمرادو بڪنگ پڪي نٿي ٿئي.",chatFamily:"خاندان يا سامان لاءِ ريوو يا ويگو بابت پڇو. ٻنهي ۾ 5 سيٽون لکيل آهن. بڪنگ کان اڳ سيٽن ۽ سامان جي جاءِ ٽيم کان پڪ ڪريو.",chatRoute:"شهر ۽ سوڙهن رستن لاءِ جمني يا جيپ سيرا بابت پڇو. هاءِ وي يا ريگستاني سفر لاءِ ريوو ۽ ويگو ڏسو. رستي بابت ٽيم کان پڪ ڪريو.",chatFeatures:"ٻوليءَ مان رومن اردو، سنڌي، انگريزي يا اردو چونڊيو. سنڌي ۽ اردو ۾ لکڻي ساڄي کان کاٻي ايندي. رنگ جا اٺ انداز آهن. تصوير وڏي ڏسڻ لاءِ ان تي دٻايو. بڪنگ فارم واٽس ايپ تي پيغام ٺاهي ٿو، پئسا نٿو وٺي.",chatContact:"03040-537000 يا 03023-170000 تي ڪال يا واٽس ايپ ڪريو. رابطو فارم به واٽس ايپ پيغام ٺاهي ٿو. نمبر هلائڻ کان اڳ مالڪ کان پڪ ڪريو.",chatFallback:"ريوو، ويگو، ننڍين 4×4 گاڏين، ڪرايي، بڪنگ يا ٽيم سان رابطي بابت پڇو، مان مدد ڪندس.",chatLink:"واٽس ايپ تي پيغام ڪريو ↗",
      waPrefill:"سلام، مون کي گاڏي ڪرايي تي گهرجي. مهرباني ڪري موجود گاڏيون ۽ ڪرايو ٻڌايو.",
      offlineAction:"نقشي ۽ واٽس ايپ لاءِ انٽرنيٽ گهربل آهي. آف لائن مدد لاءِ 03040-537000 يا 03023-170000 تي ڪال ڪريو."
    },
    ur: {
      topline:"بہترین کار رینٹل · صالح پور، سکھر",callWhatsApp:"کال / واٹس ایپ",brandTag:"آپ کا سفر، آپ کا انداز",navHome:"ہوم",navFleet:"گاڑیاں",navAbout:"ہمارے بارے میں",navServices:"سہولیات",navBooking:"بکنگ",navGallery:"گیلری",navContact:"رابطہ",bookVehicle:"گاڑی بک کریں ↗",
      languageLabel:"زبان",themeLabel:"رنگوں کا انداز",openNav:"مینو کھولیں",closeNav:"مینو بند کریں",closeAssistant:"اسسٹنٹ بند کریں",closeImage:"تصویر بند کریں",langRoman:"رومن اردو",langSindhi:"سندھی",langEnglish:"انگریزی",langUrdu:"اردو",
      themeDesert:"صحرا کی ریت اور چارکول",themeMidnight:"مڈنائٹ اونکس اور سونا",themeAlpine:"الپائن زمرد اور آئیوری",themeCrimson:"کرمزن ریلی اور سلیٹ",themeCobalt:"رائل کوبالٹ اور سلور",themeTerracotta:"سن سیٹ ٹیراکوٹا اور کریم",themeTeal:"سائبر ٹیل اور کاربن",themeEspresso:"گرم ایسپریسو اور شیمپین",
      heroEyebrow:"صالح پور، سکھر · سفر کے لیے تیار",heroTitle:"درست گاڑی۔<br>ہر راستے کے لیے۔",heroText:"شہر سے کھلے صحرائی راستوں تک، اپنے اگلے سفر کے لیے قابلِ اعتماد گاڑی اور مقامی مدد حاصل کریں۔",exploreFleet:"گاڑیاں دیکھیں ↗",ourServices:"ہماری سہولیات دیکھیں",pointDaily:"روزانہ اور ماہانہ کرایہ",pointDriver:"خود چلائیں یا ڈرائیور کے ساتھ",pointSupport:"مقامی مدد",fleetLineup:"A.D. کی گاڑیاں",inspectImage:"تصویر دیکھنے کے لیے ٹیپ کریں",
      quickTitle:"اپنا اگلا سفر بنائیں",quickSub:"شروع کرنے کے لیے چند تفصیلات",pickupLocation:"پک اَپ کی جگہ",pickupPlaceholder:"صالح پور، سکھر",startDate:"پک اَپ کی تاریخ",endDate:"واپسی کی تاریخ",vehicle:"گاڑی",chooseVehicle:"گاڑی منتخب کریں",planBooking:"بکنگ کا منصوبہ →",
      fleetEyebrow:"آپ کے سفر کے لیے",fleetHeading:"ہر راستے کے لیے بہترین سواری۔",fleetIntro:"گاڑی اور تاریخیں منتخب کریں؛ ہماری مقامی ٹیم موزوں روزانہ یا ماہانہ کرایہ ترتیب دینے میں مدد کرے گی۔",ratesTitle:"واضح منصوبہ، ٹیم سے تصدیق شدہ۔",ratesText:"کرایہ تاریخوں اور راستے پر منحصر ہے۔ دستیابی اور قیمت کے لیے کال یا پیغام کریں۔",askRates:"کرایہ پوچھیں ↗",availability:"بکنگ کے لیے دستیاب",seats:"نشستیں",automatic:"آٹومیٹک",manual:"مینول",diesel:"ڈیزل",petrol:"پیٹرول",callForRates:"بہترین کرائے کے لیے کال کریں",dailyMonthly:"روزانہ · ماہانہ",bookNow:"ابھی بک کریں ↗",
      nameRevo:"ٹویوٹا ہائی لکس ریوو",nameVigo:"ٹویوٹا ہائی لکس ویگو",nameCompact:"سوزوکی / جیپ سیرا / جمنی",carRevoType:"ڈبل کیبن پک اَپ · 4×4",carRevoText:"کشادہ ڈبل کیبن، مضبوط سڑکی انداز اور ہر راستے کی صلاحیت؛ طویل سفر اور کھلے علاقوں کے لیے۔",carVigoType:"کلاسک ڈبل کیبن پک اَپ · 4×4",carVigoText:"خاندان، کام اور روزمرہ سفر کے لیے کشادہ کیبن والی عملی کلاسک ہائی لکس۔",carCompactType:"کمپیکٹ 4×4 · جمنی، سیرا اور جیپ",carCompactText:"چھوٹا سائز اور مضبوط 4×4 انداز؛ شہر، تنگ راستوں اور مہم جوئی کے لیے۔",
      aboutPhoto:"ریت پر ٹویوٹا ہائی لکس ریوو",aboutEyebrow:"مقامی تعلق، سوچ سمجھ کر خدمت",aboutHeading:"ہم سفر کو قریب تر بناتے ہیں۔",aboutText1:"M/S A.D. Rent a Car آپ کا سفر آسان بناتی ہے۔ ہم آپ کا منصوبہ سمجھتے ہیں، موزوں گاڑی چننے میں مدد دیتے ہیں اور ابتدا ہی سے انتظامات واضح رکھتے ہیں۔",aboutText2:"خاندانی ملاقات، کام کا سفر یا ویک اینڈ آف روڈ؟ صالح پور میں ہماری ٹیم سے رابطہ کریں۔",statLocal:"مقامی",statLocation:"صالح پور، سکھر",statPersonal:"ذاتی",statSupport:"دوستانہ مدد",statFlexible:"لچکدار",statPlans:"روزانہ یا ماہانہ",featureReady:"سفر کے لیے تیار گاڑیاں",featureReadyText:"آپ کے سفر کے لیے موزوں گاڑی۔",featureClear:"واضح انتظامات",featureClearText:"اپنا منصوبہ ہمارے ساتھ طے کریں۔",
      servicesEyebrow:"اپنے انداز میں سفر",servicesHeading:"اپنی ضرورت کی مدد منتخب کریں۔",servicesIntro:"روزمرہ سفر، کاروباری سفر اور طویل منصوبوں کے لیے لچکدار رینٹل۔",serviceDaily:"روزانہ رینٹل",serviceDailyText:"ایک دن، چند ملاقاتوں یا ویک اینڈ ڈرائیو کے لیے گاڑی۔",serviceDailyLink:"روزانہ رینٹل بنائیں ↗",serviceMonthly:"ماہانہ رینٹل",serviceMonthlyText:"آپ کی تاریخوں کے مطابق طویل مدت کا کرایہ۔",serviceMonthlyLink:"ماہانہ کرایہ پوچھیں ↗",serviceCorporate:"کارپوریٹ پیکجز",serviceCorporateText:"ٹیموں اور کاروباری ضرورت کے لیے عملی سواری۔",serviceCorporateLink:"کاروباری منصوبہ طے کریں ↗",serviceAirport:"ایئرپورٹ ٹرانسفر",serviceAirportText:"پک اَپ یا ڈراپ پہلے سے طے کریں اور بےفکر سفر کریں۔",serviceAirportLink:"ٹرانسفر طے کریں ↗",serviceSelf:"خود ڈرائیو کریں",serviceSelfText:"چابیاں لیں اور اپنے پسندیدہ راستے پر چلیں۔",serviceSelfLink:"سیلف ڈرائیو منتخب کریں ↗",serviceDriver:"ڈرائیور کے ساتھ",serviceDriverText:"آرام سے بیٹھیں اور ڈرائیونگ پیشہ ور ڈرائیور پر چھوڑیں۔",serviceDriverLink:"ڈرائیور کی درخواست کریں ↗",
      bookingEyebrow:"پانچ آسان مراحل",bookingHeading:"آئیے سفر کا منصوبہ بنائیں۔",bookingIntro:"چند تفصیلات دیں۔ ہماری ٹیم دستیابی اور بہترین کرائے کی تصدیق کرے گی۔ ویب سائٹ پر ادائیگی نہیں ہوتی۔",back:"← واپس",continue:"آگے →",journeySummary:"آپ کا سفر",pickupShort:"پک اَپ",notSet:"طے نہیں",dates:"تاریخیں",rentalPeriod:"کرائے کی مدت",rate:"کرایہ",bookingConfirmed:"بکنگ کی تصدیق ہماری ٹیم کرتی ہے۔",
      stepVehicle:"گاڑی",stepTrip:"سفر",stepService:"کرائے کی قسم",stepDetails:"تفصیلات",stepReview:"جائزہ",stepChooseVehicle:"گاڑی منتخب کریں",stepVehicleHint:"کرائے کی تصدیق ہماری ٹیم کرے گی۔",stepTripHeading:"کہاں اور کب؟",dropoffLocation:"ڈراپ آف کی جگہ",dropoffPlaceholder:"منزل",stepServiceHeading:"کرائے کا انداز منتخب کریں",selfDrive:"خود ڈرائیو",withDriver:"ڈرائیور کے ساتھ",stepDetailsHeading:"آپ کے رابطے کی تفصیلات",fullName:"پورا نام",phone:"فون",email:"ای میل",stepReviewHeading:"درخواست کا جائزہ",reviewIntro:"ہماری ٹیم دستیابی اور حتمی کرائے کی تصدیق کرے گی۔",enterLocations:"جگہیں اور درست تاریخیں درج کریں۔",chooseCarError:"آگے جانے کے لیے گاڑی منتخب کریں۔",chooseRentalError:"کرائے کا انداز منتخب کریں۔",enterDetailsError:"نام، فون اور ای میل درج کریں۔",validEmailError:"درست ای میل درج کریں۔",requestReady:"آپ کی درخواست تیار ہے۔ بھیجنے کے لیے واٹس ایپ نمبر منتخب کریں۔",whatsappFirst:"واٹس ایپ 03040-537000 ↗",whatsappSecond:"واٹس ایپ 03023-170000 ↗",requestPrepared:"درخواست تیار ✓",dayCount:"دن",
      galleryEyebrow:"قریب سے، مکمل تفصیل",galleryHeading:"گاڑیوں سے ملیے۔",galleryIntro:"ہر تصویر اپنے فریم میں پوری نظر آتی ہے۔ اصل بڑی تصویر دیکھنے کے لیے ٹیپ کریں۔",groupRevo:"ٹویوٹا ہائی لکس ریوو",groupRevoIntro:"2026 ریوو کے بیرونی، کیبن اور صحرائی مناظر۔",groupVigo:"ٹویوٹا ہائی لکس ویگو",groupVigoIntro:"کلاسک ہائی لکس ویگو کے اگلے اور پچھلے مناظر۔",groupCompact:"کمپیکٹ 4×4 گاڑیاں",groupCompactIntro:"جمنی، جیپ سیرا اور کمپیکٹ 4×4 گاڑیوں کی تصاویر۔",photoBuilding:"2026 ریوو · تین چوتھائی منظر",photoDashboard:"2026 ریوو · ڈیش بورڈ اور کاک پٹ",photoDesertRear:"2026 ریوو · صحرا، پچھلا منظر",photoDesertSide:"2026 ریوو · صحرا، پہلو کا منظر",photoFrontSeats:"2026 ریوو · اگلی نشستیں",photoFront:"2026 ریوو · اگلا منظر",photoRearAngle:"2026 ریوو · پچھلا تین چوتھائی منظر",photoRearExterior:"2026 ریوو · بیرونی منظر",photoRearSeat:"2026 ریوو · پچھلی نشستیں",photoWheel:"2026 ریوو · ٹائر کی تفصیل",photoRevoFrontSand:"ریوو · ریت پر اگلا منظر",photoRevoRearHouse:"ریوو · دفتر پر پچھلا منظر",photoRevoRearSand:"ریوو · ریت پر پچھلا منظر",photoRevoSideFront:"ریوو · پہلو کا منظر",photoVigoFront:"ہائی لکس ویگو · اگلا منظر",photoVigoRear:"ہائی لکس ویگو · پچھلا منظر",photoJimnyFront:"جمنی · اگلا منظر",photoJimnySide:"جمنی · پہلو کا منظر",photoSierra:"جیپ سیرا · اگلا منظر",photoJeepCity:"جیپ · شہری منظر",toyotaLogo:"ٹویوٹا لوگو",
      calloutEyebrow:"سفر کے لیے کچھ اور گنجائش",calloutHeading:"ماہانہ پیکجز کے بارے میں پوچھیں۔",calloutText:"اپنا راستہ اور تاریخیں بتائیں۔ ہم موزوں کرائے کا منصوبہ ڈھونڈنے میں مدد کریں گے۔",talkTeam:"ٹیم سے بات کریں ↗",
      contactEyebrow:"ہم سے رابطہ آسان ہے",contactHeading:"اپنے سفر کے بارے میں بات کریں۔",contactIntro:"کال، ای میل یا پیغام کریں۔ ہم تفصیلات میں مدد کریں گے۔",office:"دفتر",officeMap:"صالح پور سکھر دفتر · نقشہ کھولیں ↗",email:"ای میل",mapText:"دی گئی نقشے کی جگہ کھولیں۔",viewMap:"نقشہ دیکھیں ↗",contactFormEyebrow:"رابطہ کریں",sendMessage:"پیغام بھیجیں",formWhatsAppNote:"یہ فارم واٹس ایپ پیغام تیار کرتا ہے، ای میل نہیں بھیجتا۔",yourName:"آپ کا نام",emailAddress:"ای میل پتہ",yourMessage:"آپ کا پیغام",messagePlaceholder:"ہم کیسے مدد کریں؟",continueWhatsApp:"واٹس ایپ پر جاری رکھیں ↗",
      explore:"دیکھیے",planJourney:"سفر کا منصوبہ",footerIntro:"آگے کے سفر کے لیے مقامی خدمت اور قابلِ اعتماد گاڑیاں۔",footerPlan:"اپنی تاریخوں کے لیے گاڑی تلاش کریں۔",startBooking:"بکنگ شروع کریں ↗",
      assistantButton:"A.D. سے پوچھیں",assistantName:"A.D. اسسٹنٹ",assistantLocal:"مقامی ویب گائیڈ · لائیو AI نہیں",chatPlaceholder:"گاڑی یا بکنگ کے بارے میں پوچھیں",chatGreeting:"السلام علیکم! میں ریوو، ویگو اور کمپیکٹ 4×4 گاڑیوں کا موازنہ، کرائے کی منصوبہ بندی یا رابطہ تلاش کرنے میں مدد کر سکتا ہوں۔ یہ ویب سائٹ کا گائیڈ ہے، لائیو AI سروس نہیں۔",chipFleet:"گاڑیوں کا موازنہ",chipRates:"کرایہ اور بکنگ",chipRoute:"شہر یا آف روڈ؟",chipContact:"ٹیم سے رابطہ",chatRevo:"ٹویوٹا ہائی لکس ریوو کشادہ ڈبل کیبن 4×4 پک اَپ ہے؛ ویب سائٹ پر 5 نشستوں، آٹومیٹک اور ڈیزل کے ساتھ درج ہے۔ اس کا کشادہ کیبن اور آل ٹیرین انداز طویل ہائی وے سفر، خاندانی سامان اور صحرائی راستوں کے لیے موزوں ہے۔ درست گاڑی اور شرائط ٹیم سے معلوم کریں۔",chatVigo:"ٹویوٹا ہائی لکس ویگو کلاسک ڈبل کیبن 4×4 پک اَپ ہے؛ ویب سائٹ پر 5 نشستوں، مینوئل اور ڈیزل کے ساتھ درج ہے۔ کام، خاندانی ملاقات اور طویل سفر کے لیے عملی انتخاب ہے۔ دستیابی اور شرائط ٹیم سے پوچھیں۔",chatCompact:"کمپیکٹ 4×4 مجموعے میں سوزوکی جمنی، جیپ سیرا اور دوسری کمپیکٹ جیپ کی تصاویر ہیں۔ چھوٹا سائز شہر اور تنگ راستوں کے لیے موزوں ہے؛ اپنی تاریخوں کے لیے دستیاب گاڑی اور آف روڈ راستے کے بارے میں ٹیم سے پوچھیں۔",chatRates:"ویب سائٹ پر مقررہ کرائے درج نہیں ہیں۔ کرایہ تاریخوں اور راستے پر منحصر ہے اور ٹیم تصدیق کرتی ہے۔ 03040-537000 یا 03023-170000 پر کال کریں، یا واٹس ایپ درخواست کے لیے بکنگ فارم استعمال کریں۔",chatBooking:"بکنگ فارم میں گاڑی، پک اَپ اور ڈراپ آف کی جگہیں، تاریخیں، ڈرائیور کی پسند اور رابطے کی تفصیلات منتخب کریں۔ جائزہ لے کر واٹس ایپ نمبر پر بھیجیں۔ ویب سائٹ ادائیگی نہیں لیتی اور خودکار تصدیق نہیں کرتی۔",chatFamily:"خاندانی سفر یا سامان کے لیے ریوو یا ویگو ڈبل کیبن کے بارے میں پوچھیں (دونوں 5 نشستوں کے ساتھ درج ہیں)۔ بکنگ سے پہلے اصل گاڑی، مسافروں کی گنجائش اور سامان کی جگہ کی تصدیق کریں۔",chatRoute:"شہر اور تنگ راستوں کے لیے جمنی یا جیپ سیرا جیسی کمپیکٹ 4×4 کے بارے میں پوچھیں۔ ہائی وے، صحرا یا کارگو کے لیے ریوو اور ویگو کا موازنہ کریں۔ آف روڈ موزونیت راستے اور حالات پر منحصر ہے؛ ٹیم سے تصدیق کریں۔",chatFeatures:"رومن اردو، سندھی، انگریزی یا اردو کے لیے زبان منتخب کریں؛ سندھی اور اردو میں صفحہ دائیں سے بائیں ہو جاتا ہے۔ رنگوں کے آٹھ انداز موجود ہیں۔ تصویر کو ٹیپ کر کے دیکھیں۔ بکنگ فارم واٹس ایپ پیغام تیار کرتا ہے، ادائیگی نہیں لیتا۔",chatContact:"03040-537000 یا 03023-170000 پر کال یا واٹس ایپ کریں۔ رابطہ فارم بھی واٹس ایپ پیغام تیار کرتا ہے۔ واٹس ایپ نمبر کی تصدیق لانچ سے پہلے مالک سے کریں۔",chatFallback:"میں ریوو، ویگو، کمپیکٹ 4×4 گاڑیوں، گاڑی کے انتخاب، بکنگ، ویب سائٹ اور ٹیم سے رابطے میں مدد کر سکتا ہوں۔ کرائے، راستے یا گاڑی کے بارے میں پوچھیں۔",chatLink:"واٹس ایپ پر پیغام بھیجیں ↗",
      waPrefill:"السلام علیکم، میں گاڑی کرائے پر لینا چاہتا/چاہتی ہوں۔ براہ کرم دستیابی اور کرایہ بتائیں۔",
      offlineAction:"نقشے اور واٹس ایپ کے لیے انٹرنیٹ درکار ہے۔ آف لائن مدد کے لیے 03040-537000 یا 03023-170000 پر کال کریں۔"
    }
  };
  const CARS = [
    // Toyota Hilux Revo -> assets/revo-video.mp4 (full clip, looping from 0s).
    // Toyota Hilux Vigo -> assets/vigo-video.mp4; Suzuki/Jeep Sierra/Jimny -> assets/jimny-video.mp4.
    // Blur or crop exposed plates in the source clips; CSS masks cannot reliably track every moving plate.
    { id:"revo", name:"Toyota Hilux Revo", nameKey:"nameRevo", categoryKey:"carRevoType", textKey:"carRevoText", video:"assets/revo-video.mp4", seats:5, transmissionKey:"automatic", fuelKey:"diesel" },
    { id:"vigo", name:"Toyota Hilux Vigo", nameKey:"nameVigo", categoryKey:"carVigoType", textKey:"carVigoText", video:"assets/vigo-video.mp4", seats:5, transmissionKey:"manual", fuelKey:"diesel" },
    { id:"compact", name:"Suzuki / Jeep Sierra / Jimny", nameKey:"nameCompact", categoryKey:"carCompactType", textKey:"carCompactText", video:"assets/jimny-video.mp4", seats:4, transmissionKey:"manual", fuelKey:"petrol" }
  ];
  const SERVICES = [
    ["◷","serviceDaily","serviceDailyText","serviceDailyLink","booking"],
    ["▦","serviceMonthly","serviceMonthlyText","serviceMonthlyLink","booking"],
    ["▤","serviceCorporate","serviceCorporateText","serviceCorporateLink","contact"],
    ["✈","serviceAirport","serviceAirportText","serviceAirportLink","contact"],
    ["↗","serviceSelf","serviceSelfText","serviceSelfLink","booking"],
    ["✦","serviceDriver","serviceDriverText","serviceDriverLink","booking"]
  ];
  const GALLERY = [
    { heading:"groupRevo", intro:"groupRevoIntro", photos:[
      ["assets/revo-2026-building-angle.webp","photoBuilding",true],["assets/revo-2026-dashboard.webp","photoDashboard",false],
      ["assets/revo-2026-desert-rear.webp","photoDesertRear",true],["assets/revo-2026-desert-side.webp","photoDesertSide",true],
      ["assets/revo-2026-front-seats.webp","photoFrontSeats",false],["assets/revo-2026-front.webp","photoFront",true],
      ["assets/revo-2026-rear-angle.webp","photoRearAngle",true],["assets/revo-2026-rear-exterior.webp","photoRearExterior",true],
      ["assets/revo-2026-rear-seat.webp","photoRearSeat",false],["assets/revo-2026-wheel.webp","photoWheel",true],
      ["assets/revo-front-sand.webp","photoRevoFrontSand",true],["assets/revo-rear-house.webp","photoRevoRearHouse",true],
      ["assets/revo-rear-sand.webp","photoRevoRearSand",true],["assets/revo-side-front.webp","photoRevoSideFront",true]
    ]},
    { heading:"groupVigo", intro:"groupVigoIntro", photos:[["assets/vigo-front.webp","photoVigoFront",true],["assets/vigo-rear.webp","photoVigoRear",true]] },
    { heading:"groupCompact", intro:"groupCompactIntro", photos:[
      ["assets/jimny-front-lawn.webp","photoJimnyFront",true],["assets/jimny-side.webp","photoJimnySide",true],
      ["assets/sierra-front.webp","photoSierra",true],["assets/jeep-city.webp","photoJeepCity",true]
    ]}
  ];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[char]));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = prefersReducedMotion.matches;
  const dedicatedVideoIds = new Set(["revo","vigo","compact"]);
  function getVehicleVideoSources(car) {
    const additionalFallbacks = car.fallbackVideos
      || (dedicatedVideoIds.has(car.id) ? [] : CARS.filter(item => item !== car).map(item => item.video));
    const sources = [car.video, ...additionalFallbacks];
    return [...new Set(sources.filter(Boolean))];
  }
  function useNextVehicleVideo(video) {
    const sources = JSON.parse(video.dataset.videoSources || "[]");
    const nextIndex = Number(video.dataset.fallbackIndex || 0);
    if (nextIndex >= sources.length) {
      console.error(`${video.dataset.vehicleName} and its mapped fleet video fallbacks could not be loaded.`);
      return;
    }
    video.pause();
    video.dataset.fallbackIndex = String(nextIndex + 1);
    video.querySelector("source").src = sources[nextIndex];
    video.closest(".vehicle-stage")?.classList.remove("video-ready");
    video.load();
    if (!reducedMotion) {
      video.play().catch(error => {
        if (!video.isConnected || (error.name === "AbortError" && video.paused)) return;
        console.warn(`${video.dataset.vehicleName} fallback video could not autoplay.`, error);
      });
    }
  }
  function ensureVideoLoop(video, label) {
    video.loop = true;
    video.addEventListener("ended", () => {
      video.currentTime = 0;
      if (reducedMotion) return;
      video.play().catch(error => {
        if (!video.isConnected || (error.name === "AbortError" && video.paused)) return;
        console.warn(`${label} video could not restart playback.`, error);
      });
    });
  }
  function setupVehicleVideo(video) {
    ensureVideoLoop(video, video.dataset.vehicleName);
    const showReadyVideo = () => video.closest(".vehicle-stage")?.classList.add("video-ready");
    video.addEventListener("loadeddata", showReadyVideo);
    video.addEventListener("canplay", showReadyVideo);
    video.addEventListener("error", () => useNextVehicleVideo(video));
    if (reducedMotion) {
      video.pause();
      return;
    }
    video.play().catch(error => {
      if (!video.isConnected || (error.name === "AbortError" && video.paused)) return;
      console.warn(`${video.dataset.vehicleName} video could not autoplay.`, error);
    });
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
  let bookingState = { step:0,car:"",pickup:"",dropoff:"",start:"",end:"",mode:"",name:"",phone:"",email:"" };
  let chatHasStarted = false;
  function t(key) {
    return COPY[language][key] ?? COPY.en[key] ?? key;
  }
  function persist(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.warn("Could not save this preference in local storage.", error);
    }
  }
  function readPreference(key, allowed, fallback) {
    try {
      const saved = localStorage.getItem(key);
      return allowed.includes(saved) ? saved : fallback;
    } catch (error) {
      console.warn("Could not read this preference from local storage.", error);
      return fallback;
    }
  }
  function whatsappUrl(message, number = WHATSAPP_NUMBERS[0]) {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }
  function setTheme(theme, save = true) {
    currentTheme = THEME_KEYS.includes(theme) ? theme : "desert";
    document.body.dataset.theme = currentTheme;
    $("#theme-select").value = currentTheme;
    $('meta[name="theme-color"]').content = getComputedStyle(document.body).getPropertyValue("--footer").trim();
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
    $$("[aria-label-key]").forEach(node => { node.setAttribute("aria-label", t(node.getAttribute("aria-label-key"))); });
    fillThemeSelect();
    fillQuickCarSelect();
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
    const keys = ["themeDesert","themeMidnight","themeAlpine","themeCrimson","themeCobalt","themeTerracotta","themeTeal","themeEspresso"];
    select.innerHTML = THEME_KEYS.map((theme, index) => `<option value="${theme}">${esc(t(keys[index]))}</option>`).join("");
    select.value = value;
  }
  function fillQuickCarSelect() {
    const select = $("#quick-car");
    const selected = select.value;
    select.innerHTML = `<option value="">${esc(t("chooseVehicle"))}</option>` + CARS.map(car => `<option value="${esc(car.name)}">${esc(t(car.nameKey))}</option>`).join("");
    select.value = CARS.some(car => car.name === selected) ? selected : "";
  }
  function vehiclePreviewMarkup(car) {
    const sources = getVehicleVideoSources(car);
    const [videoSource, ...fallbackSources] = sources;
    return `
      <video class="vehicle-video" autoplay muted loop playsinline preload="metadata" data-vehicle-id="${esc(car.id)}" data-vehicle-name="${esc(t(car.nameKey))}" data-video-sources="${esc(JSON.stringify(fallbackSources))}" data-fallback-index="0" aria-hidden="true">
        <source src="${esc(videoSource || "")}" type="video/mp4">
      </video>
      <span class="plate-mask plate-mask-front" aria-hidden="true"></span>
      <span class="plate-mask plate-mask-rear" aria-hidden="true"></span>`;
  }
  function setProductPreview(stage, car) {
    const previousVideo = $(".vehicle-video", stage);
    if (previousVideo) previousVideo.pause();
    stage.classList.remove("video-ready");
    stage.innerHTML = vehiclePreviewMarkup(car);
    const video = $(".vehicle-video", stage);
    setupVehicleVideo(video);
  }
  function renderFleet() {
    $$(".vehicle-stage", $("#fleet-grid")).forEach(stage => {
      const video = $(".vehicle-video", stage);
      if (video) video.pause();
    });
    $("#fleet-grid").innerHTML = CARS.map(car => `
      <article class="car-card reveal">
        <div class="vehicle-media">
          <button class="vehicle-stage" type="button" data-caption-key="${car.id === "revo" ? "photoDesertSide" : car.id === "vigo" ? "photoVigoFront" : "photoJimnyFront"}" data-product-car="${esc(car.name)}" aria-label="${esc(t(car.nameKey))}: ${esc(t("inspectImage"))}">
            ${vehiclePreviewMarkup(car)}
            <span class="availability-tag">${esc(t("availability"))}</span>
            <span class="card-inspect" aria-hidden="true">⌕</span>
          </button>
        </div>
        <div class="car-copy">
          <span class="car-category">${esc(t(car.categoryKey))}</span><h3>${esc(t(car.nameKey))}</h3>
          <p class="car-description">${esc(t(car.textKey))}</p>
          <div class="spec-list"><span>♙ ${car.seats} ${esc(t("seats"))}</span><span>⚙ ${esc(t(car.transmissionKey))}</span><span>◉ ${esc(t(car.fuelKey))}</span></div>
          <div class="card-bottom"><span class="rate-note"><strong>${esc(t("callForRates"))}</strong>${esc(t("dailyMonthly"))}</span><a class="button button-small" href="#booking" data-book-car="${esc(car.name)}">${esc(t("bookNow"))}</a></div>
        </div>
      </article>`).join("");
    $$(".vehicle-stage", $("#fleet-grid")).forEach(stage => {
      setupVehicleVideo($(".vehicle-video", stage));
    });
    observeReveals();
  }
  function renderServices() {
    $("#services-grid").innerHTML = SERVICES.map(([icon,title,description,link,href]) => `
      <article class="service-card reveal"><span class="service-icon" aria-hidden="true">${icon}</span><h3>${esc(t(title))}</h3>
      <p>${esc(t(description))}</p><a href="#${href}">${esc(t(link))}</a></article>`).join("");
    observeReveals();
  }
  function renderGallery() {
    $("#gallery-groups").innerHTML = GALLERY.map(group => `
      <section class="gallery-group reveal">
        <div class="gallery-group-heading"><h3>${esc(t(group.heading))}</h3><p>${esc(t(group.intro))}</p></div>
        <div class="gallery-grid">${group.photos.map(([src,caption,external]) => `
          <article class="gallery-card">
            <button type="button" class="gallery-image-button ${external ? "is-exterior" : "is-interior"}" data-image="${src}" data-caption-key="${caption}" aria-label="${esc(t(caption))}">
              <img ${external ? 'class="external-image"' : ""} src="${src}" alt="${esc(t(caption))}" loading="lazy">
            </button><div class="gallery-caption">${esc(t(caption))}</div>
          </article>`).join("")}</div>
      </section>`).join("");
    $$("[data-lightbox]").forEach(image => {
      image.dataset.image = image.src;
      image.dataset.captionKey = "toyotaLogo";
      image.setAttribute("data-image", image.getAttribute("src"));
    });
    $$("[data-image]").forEach(element => {
      if (element.dataset.captionKey) element.setAttribute("aria-label", t(element.dataset.captionKey));
    });
    observeReveals();
  }
  const BOOKING_STEPS = ["stepVehicle","stepTrip","stepService","stepDetails","stepReview"];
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
    $("#steps").innerHTML = BOOKING_STEPS.map((key,index) => `<div class="step ${index === step ? "active" : index < step ? "done" : ""}"><span class="step-number">${index < step ? "✓" : index + 1}</span>${esc(t(key))}</div>`).join("");
    $("#back").disabled = step === 0;
    $("#back").style.visibility = step === 0 ? "hidden" : "visible";
    $("#next").innerHTML = step === 4 ? `${esc(t("requestPrepared"))}` : esc(t("continue"));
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
        <div class="field"><label for="booking-phone">${esc(t("phone"))}</label><input id="booking-phone" name="phone" required autocomplete="tel" value="${value("phone")}"></div>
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
  function updateWhatsAppHref() {
    $("#whatsapp-float").href = whatsappUrl(t("waPrefill"));
  }
  function observeReveals() {
    const elements = $$(".reveal:not([data-observed])");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach(element => element.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.dataset.observed = "true";
        observer.unobserve(entry.target);
      }
    }), { threshold:0.08 });
    elements.forEach(element => {
      element.dataset.observed = "true";
      observer.observe(element);
    });
  }
  function detectIntent(message) {
    const value = message.toLocaleLowerCase();
    const has = words => words.some(word => value.includes(word));
    if (has(["rate","rates","price","cost","قیمت","کرایہ","ڪرايو","قيمت","kiraya","qeemat","paisa"])) return "rates";
    if (has(["book","booking","reserve","rent","بک","بکنگ","بڪنگ","book kar","kira"])) return "booking";
    if (has(["revo","ریوو","ريوو"])) return "revo";
    if (has(["vigo","ویگو","ويگو"])) return "vigo";
    if (has(["jimny","jimni","sierra","jeep","compact","جمنی","جیمنی","سيرا","جيپ","جیپ","جمني"])) return "compact";
    if (has(["family","luggage","cargo","سامان","خاندان","خاندانی","خانداني","فیملی","khandan","family","samaan"])) return "family";
    if (has(["desert","off-road","off road","highway","city","route","صحرا","ریگستان","ريگستان","شهر","شہری","رستو","راستو","sehra","shehar","route"])) return "route";
    if (has(["language","theme","gallery","website","feature","language","زبان","ٻولي","رنگ","تصوير","تصویر","زبان","rang"])) return "features";
    if (has(["contact","phone","call","whatsapp","number","راستہ","رابطہ","رابطو","فون","واٹس","واٽس","rabta","phone"])) return "contact";
    if (has(["compare","fleet","vehicle","گاڑی","گاڏ","گاڑیاں","گاڏيون","compare","gaari","gari"])) return "fleet";
    return "fallback";
  }
  function appendChatBubble(text, speaker, withLink = false) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${speaker}`;
    bubble.textContent = text;
    if (withLink) {
      const link = document.createElement("a");
      link.href = whatsappUrl(t("waPrefill"));
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = t("chatLink");
      bubble.append(document.createElement("br"), link);
    }
    $("#chat-messages").append(bubble);
    $("#chat-messages").scrollTop = $("#chat-messages").scrollHeight;
  }
  function renderChat() {
    const messages = $("#chat-messages");
    if (!chatHasStarted) {
      messages.replaceChildren();
      appendChatBubble(t("chatGreeting"), "assistant");
    } else {
      messages.replaceChildren();
      chatHasStarted = false;
      appendChatBubble(t("chatGreeting"), "assistant");
    }
    const chips = [["chipFleet","fleet"],["chipRates","rates"],["chipRoute","route"],["chipContact","contact"]];
    $("#quick-replies").innerHTML = chips.map(([label,intent]) => `<button type="button" data-intent="${intent}">${esc(t(label))}</button>`).join("");
  }
  function replyToChat(message, intentOverride) {
    const intent = intentOverride || detectIntent(message);
    appendChatBubble(message, "user");
    const key = ({ fleet:"chatFallback", rates:"chatRates", booking:"chatBooking", revo:"chatRevo", vigo:"chatVigo", compact:"chatCompact", family:"chatFamily", route:"chatRoute", features:"chatFeatures", contact:"chatContact", fallback:"chatFallback" })[intent];
    appendChatBubble(t(key), "assistant", ["booking","rates","contact"].includes(intent));
    chatHasStarted = true;
  }
  function makeWhatsAppButtons(message) {
    return `<div class="wa-row"><a class="button button-small" href="${whatsappUrl(message, WHATSAPP_NUMBERS[0])}" target="_blank" rel="noopener">${esc(t("whatsappFirst"))}</a><a class="button button-small button-muted" href="${whatsappUrl(message, WHATSAPP_NUMBERS[1])}" target="_blank" rel="noopener">${esc(t("whatsappSecond"))}</a></div>`;
  }
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightbox-image");
  const lightboxPhotoStage = $("#lightbox-photo-stage");
  const lightboxPan = { x:0, y:0, pointerId:null, startX:0, startY:0, startPanX:0, startPanY:0 };
  function getLightboxPanLimits() {
    const zoom = lightboxPhotoStage.classList.contains("is-inspecting")
      ? Number.parseFloat(getComputedStyle(lightboxPhotoStage).getPropertyValue("--lightbox-zoom")) || 1.55
      : 1;
    return {
      x:Math.max(0,(lightboxImage.offsetWidth * zoom - lightboxPhotoStage.clientWidth) / 2),
      y:Math.max(0,(lightboxImage.offsetHeight * zoom - lightboxPhotoStage.clientHeight) / 2)
    };
  }
  function setLightboxPan(x, y) {
    const limits = getLightboxPanLimits();
    lightboxPan.x = Math.max(-limits.x,Math.min(limits.x,x));
    lightboxPan.y = Math.max(-limits.y,Math.min(limits.y,y));
    lightboxImage.style.setProperty("--pan-x",`${lightboxPan.x.toFixed(2)}px`);
    lightboxImage.style.setProperty("--pan-y",`${lightboxPan.y.toFixed(2)}px`);
  }
  function resetLightboxPointer() {
    const pointerId = lightboxPan.pointerId;
    lightboxPan.pointerId = null;
    lightboxPhotoStage.classList.remove("is-inspecting");
    lightboxPhotoStage.classList.remove("is-dragging");
    setLightboxPan(0,0);
    if (pointerId !== null && lightboxPhotoStage.hasPointerCapture(pointerId)) {
      lightboxPhotoStage.releasePointerCapture(pointerId);
    }
  }
  lightboxPhotoStage.addEventListener("pointermove", event => {
    if (lightboxPan.pointerId === event.pointerId) {
      setLightboxPan(
        lightboxPan.startPanX + event.clientX - lightboxPan.startX,
        lightboxPan.startPanY + event.clientY - lightboxPan.startY
      );
      return;
    }
    if (event.pointerType === "mouse") {
      lightboxPhotoStage.classList.add("is-inspecting");
      const limits = getLightboxPanLimits();
      const bounds = lightboxPhotoStage.getBoundingClientRect();
      const x = Math.max(0,Math.min(1,(event.clientX - bounds.left) / bounds.width));
      const y = Math.max(0,Math.min(1,(event.clientY - bounds.top) / bounds.height));
      setLightboxPan((0.5 - x) * 2 * limits.x,(0.5 - y) * 2 * limits.y);
    }
  });
  lightboxPhotoStage.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    lightboxPhotoStage.classList.add("is-inspecting");
    setLightboxPan(lightboxPan.x,lightboxPan.y);
    lightboxPan.pointerId = event.pointerId;
    lightboxPan.startX = event.clientX;
    lightboxPan.startY = event.clientY;
    lightboxPan.startPanX = lightboxPan.x;
    lightboxPan.startPanY = lightboxPan.y;
    lightboxPhotoStage.classList.add("is-dragging");
    lightboxPhotoStage.setPointerCapture(event.pointerId);
  });
  function finishLightboxPan(event) {
    if (lightboxPan.pointerId !== event.pointerId) return;
    const pointerId = lightboxPan.pointerId;
    lightboxPan.pointerId = null;
    lightboxPhotoStage.classList.remove("is-dragging");
    if (lightboxPhotoStage.hasPointerCapture(pointerId)) {
      lightboxPhotoStage.releasePointerCapture(pointerId);
    }
  }
  lightboxPhotoStage.addEventListener("pointerup", finishLightboxPan);
  lightboxPhotoStage.addEventListener("pointercancel", finishLightboxPan);
  lightboxPhotoStage.addEventListener("lostpointercapture", finishLightboxPan);
  lightboxPhotoStage.addEventListener("pointerleave", event => {
    if (lightboxPan.pointerId === null && event.pointerType === "mouse") {
      lightboxPhotoStage.classList.remove("is-inspecting");
      setLightboxPan(0,0);
    }
  });
  lightbox.addEventListener("close", resetLightboxPointer);
  window.addEventListener("resize", resetLightboxPointer);
  function showLightbox(src, captionKey, product = null) {
    resetLightboxPointer();
    lightbox.classList.toggle("is-product",Boolean(product));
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

  $("#year").textContent = new Date().getFullYear();
  currentTheme = readPreference("ad-rent-theme", THEME_KEYS, "desert");
  language = readPreference("ad-rent-language", Object.keys(LANGUAGES), "en");
  setTheme(currentTheme, false);
  setLanguage(language, false);
  updateWhatsAppHref();
  observeReveals();

  const heroVideo = $("#heroBgVideo");
  const MAX_SECONDS = 5.0;
  const HERO_LOOP_RESET_SECONDS = MAX_SECONDS - 0.05;
  let heroVideoFrame = 0;
  ensureVideoLoop(heroVideo, "Hero background");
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
  heroVideo.addEventListener("seeking", () => {
    if (heroVideo.currentTime >= MAX_SECONDS) heroVideo.currentTime = 0;
  });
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
      heroVideo.play().catch(error => console.warn("Hero background video could not start playback.", error));
      $$(".vehicle-video").forEach(video => {
        video.play().catch(error => {
          if (error.name === "AbortError" && video.paused) return;
          console.warn(`${video.dataset.vehicleName} video could not start playback.`, error);
        });
      });
    }
  };
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (typeof motionPreference.addEventListener === "function") {
    motionPreference.addEventListener("change", handleMotionPreferenceChange);
  } else {
    motionPreference.addListener(handleMotionPreferenceChange);
  }
  if (reducedMotion) heroVideo.pause();
  else heroVideo.play().catch(error => console.warn("Hero background video autoplay was blocked.", error));

  $("#language-select").addEventListener("change", event => setLanguage(event.target.value));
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
    $("#booking").scrollIntoView({ behavior:"smooth" });
  });
  $("#quick-car").addEventListener("change", event => selectVehicle(event.target.value));
  $("#booking-form").addEventListener("change", event => {
    if (event.target.name === "car") {
      selectVehicle(event.target.value);
    } else if (event.target.name === "start") {
      const endDate = $('input[name="end"]', $("#step-content"));
      endDate.min = event.target.value;
      if (endDate.value && endDate.value < event.target.value) endDate.value = "";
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
    const message = `${t("stepReviewHeading")}: ${bookingState.name}; ${bookingState.phone}; ${bookingState.email}; ${bookingCar ? t(bookingCar.nameKey) : bookingState.car}; ${bookingState.pickup} to ${bookingState.dropoff}; ${bookingState.start} to ${bookingState.end}; ${t(bookingState.mode === "driver" ? "withDriver" : "selfDrive")}.`;
    const notice = $("#booking-notice");
    notice.innerHTML = `${esc(t("requestReady"))}${makeWhatsAppButtons(message)}`;
    notice.className = "notice show";
    $("#next").textContent = t("requestPrepared");
  });
  $("#contact-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = `${t("sendMessage")}: ${data.get("name")}; ${data.get("phone")}; ${data.get("email")}; ${data.get("message")}`;
    const notice = $("#contact-notice");
    notice.innerHTML = `${esc(t("requestReady"))}${makeWhatsAppButtons(message)}`;
    notice.className = "notice show";
  });
  document.addEventListener("change", event => {
    if (event.target.matches('input[type="date"][name="start"]')) {
      const endDate = $('input[type="date"][name="end"]', event.target.form);
      if (endDate) endDate.min = event.target.value;
    }
  });
  $("#assistant-toggle").addEventListener("click", () => {
    const panel = $("#assistant-panel");
    const open = panel.hidden;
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
    if (!message) return;
    replyToChat(message);
    input.value = "";
  });
  $("#quick-replies").addEventListener("click", event => {
    const chip = event.target.closest("[data-intent]");
    if (chip) replyToChat(t(chip.dataset.intent === "fleet" ? "chipFleet" : chip.dataset.intent === "rates" ? "chipRates" : chip.dataset.intent === "route" ? "chipRoute" : "chipContact"), chip.dataset.intent);
  });
  $$('input[type="date"]').forEach(input => { input.min = new Date().toISOString().slice(0,10); });
})();
