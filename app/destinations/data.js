import { Building2, Waves, Landmark, Mountain } from "lucide-react";

export const allDestinations = [
  {
    id: 1,
    slug: "dubai",
    name: "Dubai",
    country: "UAE",
    tagline: "Where the future meets the desert",
    shortDescription:
      "The world's most dazzling city — towering skyscrapers, golden deserts, and endless experiences from sunrise to well past midnight.",
    description: [
      "Dubai is unlike any city on earth. In a matter of decades, this former fishing village has become a global icon of ambition — home to the world's tallest building, the world's largest shopping mall, and some of the most audacious architecture ever conceived. Yet beneath the glittering skyline, the soul of old Arabia is alive in the gold souks, dhow harbours, and winding lanes of Deira.",
      "From the dune seas of the Dubai Desert Conservation Reserve to the neon-lit waterways of the Marina, Dubai is a city of constant contrast. It is a place where you can ski in the morning and swim in the warm Gulf waters by afternoon, where Michelin-starred restaurants sit beside hole-in-the-wall shawarma stands, and where traditional Emirati culture and ultra-modern life coexist in fascinating tension.",
      "With more than 10 of our tours based here, Dubai is the natural starting point for any UAE adventure. Whether you want heart-pounding desert safaris, luxury yacht cruises, or a deep dive into the city's layered history, Dubai delivers.",
    ],
    gradient: "from-blue-700 to-indigo-900",
    cardGradient: "from-blue-600 to-indigo-700",
    Icon: Building2,
    tourCount: 10,
    stats: {
      tours: "10 tours",
      topPick: "Desert Safari",
      bestFor: "All travellers",
    },
    highlights: [
      {
        title: "Burj Khalifa",
        description:
          "The world's tallest building at 828 m. The At The Top observation deck on floors 124 and 148 offers the most spectacular views in the Middle East.",
      },
      {
        title: "Dubai Desert Conservation Reserve",
        description:
          "Thousands of hectares of protected golden dunes — the setting for our evening and morning desert safaris, quad biking, and camel trekking.",
      },
      {
        title: "Dubai Marina & JBR",
        description:
          "A stunning man-made canal city lined with skyscrapers, restaurants, and the 1.7-km beachfront promenade of Jumeirah Beach Residence.",
      },
      {
        title: "Creek & Old Dubai",
        description:
          "The historic heart of the city — cross by abra to the gold and spice souks of Deira, explore the Al Fahidi heritage district, and visit the Dubai Museum.",
      },
      {
        title: "Palm Jumeirah",
        description:
          "The iconic palm-shaped island with the Atlantis resort at its apex. Take a monorail ride for panoramic views or cruise past it on a yacht.",
      },
      {
        title: "Downtown Dubai",
        description:
          "The Dubai Mall, Dubai Fountain (the world's largest), and the Burj Khalifa all in one extraordinary square kilometre of urban spectacle.",
      },
    ],
    thingsToDo: [
      "Evening Desert Safari with BBQ dinner & entertainment",
      "Dubai Marina dhow cruise at sunset",
      "Burj Khalifa At The Top observation deck",
      "Skydiving over the Palm Jumeirah",
      "Gold & Spice Souk walk in Deira",
      "Dubai Frame — spectacular gateway between old and new Dubai",
      "Jet skiing at JBR Beach",
      "Hot air balloon over the desert at sunrise",
    ],
    bestTimeToVisit: {
      months: "November – April",
      description:
        "The winter months bring perfect weather: sunny days of 22–28°C with cool evenings. Summer (June–September) sees temperatures exceed 40°C with high humidity — outdoor activities are best avoided, though indoor attractions and hotels offer excellent value.",
    },
    gettingAround:
      "Dubai has an excellent metro (Red and Green lines), plus the Dubai Tram, water taxis (abras), and a comprehensive taxi and ride-share network. Most tours include hotel transfers. A car is useful for exploring beyond the main tourist corridors.",
    tips: [
      "Dress modestly in souks, mosques, and government buildings — shoulders and knees should be covered.",
      "Tap water is safe to drink but bottled water is widely preferred.",
      "The Dubai Metro does not run during Friday prayer times (approx. 11:30 AM – 1:30 PM).",
      "Tipping is not mandatory but appreciated — 10–15% is customary at restaurants.",
      "Download the Careem or Uber app — they're far more convenient than hailing taxis.",
    ],
  },
  {
    id: 2,
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    country: "UAE",
    tagline: "The UAE's cultural and political heart",
    shortDescription:
      "Grand mosques, Formula 1 circuits, pristine beaches, and a cultural depth that sets the capital apart from its glittering neighbour.",
    description: [
      "Abu Dhabi is where the UAE's soul lives. As the country's capital and largest emirate, it blends extraordinary cultural heritage with world-class modernity in a way that feels considered rather than rushed. The Sheikh Zayed Grand Mosque — one of the world's most beautiful buildings — is reason enough to visit, but Abu Dhabi rewards deeper exploration.",
      "The capital's waterfront Corniche stretches for 8 kilometres of clean beaches, manicured parks, and sparkling Gulf views. Yas Island has transformed into one of the world's great entertainment destinations, home to Ferrari World, Yas Waterworld, and the Formula 1 Abu Dhabi Grand Prix circuit. The Louvre Abu Dhabi — a stunning Jean Nouvel-designed museum on Saadiyat Island — houses a world-class collection linking civilisations across history.",
      "Away from the city, Abu Dhabi's Eastern Mangroves offer peaceful kayaking through ancient ecosystems, and our guided tours connect you with the emirate's rich cultural traditions, including its world-famous falconry heritage.",
    ],
    gradient: "from-emerald-700 to-teal-900",
    cardGradient: "from-emerald-600 to-teal-700",
    Icon: Landmark,
    tourCount: 4,
    stats: {
      tours: "4 tours",
      topPick: "Cultural Tours",
      bestFor: "Culture & Adventure",
    },
    highlights: [
      {
        title: "Sheikh Zayed Grand Mosque",
        description:
          "One of the world's largest mosques and arguably its most beautiful. The all-white marble exterior and interior can hold 41,000 worshippers. Free entry — modest dress required.",
      },
      {
        title: "Louvre Abu Dhabi",
        description:
          "Jean Nouvel's masterpiece on Saadiyat Island. A perforated dome filters sunlight into a stunning 'rain of light' over galleries spanning thousands of years of human civilisation.",
      },
      {
        title: "Yas Island",
        description:
          "Abu Dhabi's entertainment hub: Ferrari World, Yas Waterworld, Warner Bros. World, and the Yas Marina Circuit hosting the Abu Dhabi Formula 1 Grand Prix.",
      },
      {
        title: "The Corniche",
        description:
          "An 8-km waterfront promenade with pristine Blue Flag beaches, cycling tracks, green parks, and uninterrupted views across the Gulf.",
      },
      {
        title: "Eastern Mangroves",
        description:
          "A UNESCO-recognised ecosystem of ancient mangrove forests, best explored by kayak with our guided naturalist tour. Flamingos, herons, and coastal wildlife.",
      },
      {
        title: "Abu Dhabi Falcon Hospital",
        description:
          "The world's largest falcon hospital. A unique behind-the-scenes tour of the UAE's most beloved cultural tradition, including a falcon photography session.",
      },
    ],
    thingsToDo: [
      "Sheikh Zayed Grand Mosque guided tour",
      "Ferrari World — Formula Rossa, the world's fastest roller coaster",
      "Mangrove kayaking through the Eastern Mangroves",
      "Abu Dhabi Falcon Hospital visit",
      "Louvre Abu Dhabi",
      "Corniche beach and cycling",
      "Heritage Village on the Breakwater",
      "Yas Marina Circuit driving experience",
    ],
    bestTimeToVisit: {
      months: "October – March",
      description:
        "Autumn and winter bring ideal conditions — warm days of 24–30°C perfect for outdoor activities, beach visits, and sightseeing. April to September is extremely hot; focus on indoor attractions and indoor activities during this period.",
    },
    gettingAround:
      "Abu Dhabi is more spread out than Dubai and less well-served by public transport. Taxis and ride-share apps (Careem) are the most practical way to get around. Many of our tours include hotel pickup. A rental car is useful for exploring Yas Island and the Corniche independently.",
    tips: [
      "Modest dress is required at the Sheikh Zayed Grand Mosque — free abayas and kanduras are provided at the entrance if needed.",
      "Abu Dhabi operates under slightly more conservative social norms than Dubai — public displays of affection should be avoided.",
      "The Louvre Abu Dhabi is closed on Tuesdays — plan accordingly.",
      "Book Ferrari World in advance during school holidays and UAE public holidays.",
      "The mangrove kayaking tour is best at sunrise or sunset — book the early departure in winter for the best experience.",
    ],
  },
  {
    id: 3,
    slug: "sharjah",
    name: "Sharjah",
    country: "UAE",
    tagline: "The UAE's cultural capital",
    shortDescription:
      "Sharjah is the UAE's UNESCO-recognised cultural capital — a city of living heritage, world-class museums, and authentic Arabian atmosphere.",
    description: [
      "Sharjah holds a special place in the UAE. Designated the Arab Capital of Culture by UNESCO and the Cultural Capital of the Arab World, it has invested heavily in arts, heritage, and education while maintaining a distinctly traditional Emirati character that sets it apart from its more commercially driven neighbours.",
      "The Heart of Sharjah is one of the most ambitious heritage restoration projects in the Arab world — a reconstructed historic district of forts, traditional houses, and ancient souks that transports you to the Gulf of a century ago. The Sharjah Museum of Islamic Civilisation is one of the finest Islamic art museums anywhere, housing an extraordinary collection of manuscripts, astronomy instruments, and decorative arts.",
      "Sharjah is also the UAE's most affordable emirate, making it an excellent base for budget-conscious travellers who still want access to the broader UAE. Our Sharjah Heritage & Culture Tour is one of our most consistently top-rated experiences.",
    ],
    gradient: "from-orange-700 to-amber-900",
    cardGradient: "from-orange-600 to-amber-700",
    Icon: Landmark,
    tourCount: 1,
    stats: {
      tours: "1 tour",
      topPick: "Heritage Tour",
      bestFor: "Culture & History",
    },
    highlights: [
      {
        title: "Heart of Sharjah",
        description:
          "A UNESCO-recognised heritage district of restored forts, traditional Emirati houses, and ancient markets. One of the most impressive heritage restoration projects in the Arab world.",
      },
      {
        title: "Al Hisn Fort",
        description:
          "The original seat of the ruling Al Qasimi family — a beautifully restored fort at the centre of the heritage district with exhibits on Sharjah's ruling history.",
      },
      {
        title: "Sharjah Museum of Islamic Civilisation",
        description:
          "A world-class museum housed in a restored souk building, with an extraordinary collection of Islamic art, manuscripts, astronomical instruments, and decorative arts spanning 1,400 years.",
      },
      {
        title: "Al Arsa Souk",
        description:
          "One of the oldest traditional markets in the Gulf — a warren of covered stalls selling antiques, spices, handicrafts, and traditional goods. Far less touristy than Dubai's gold souk.",
      },
      {
        title: "Sharjah Art Foundation",
        description:
          "A major cultural institution supporting contemporary Arab artists. The surrounding arts area has numerous galleries, public art installations, and cultural events throughout the year.",
      },
      {
        title: "Blue Souk (Central Market)",
        description:
          "Sharjah's iconic twin-towered market with distinctive blue tile work and traditional mashrabiya screens. Over 600 shops selling jewellery, textiles, and handicrafts.",
      },
    ],
    thingsToDo: [
      "Guided Heritage & Culture Tour of the Heart of Sharjah",
      "Sharjah Museum of Islamic Civilisation",
      "Al Hisn Fort",
      "Al Arsa Souk browsing and bargaining",
      "Sharjah Art Foundation galleries",
      "Blue Souk (Central Market)",
      "Sharjah Aquarium on the Corniche",
      "Al Majaz Waterfront in the evening",
    ],
    bestTimeToVisit: {
      months: "November – March",
      description:
        "Winter is ideal for exploring Sharjah's outdoor heritage districts and walking between sites. The weather is pleasant and cool. Note that Sharjah is a dry emirate — no alcohol is available anywhere in the emirate.",
    },
    gettingAround:
      "Sharjah is connected to Dubai by the E11 highway and is about 15–30 minutes from central Dubai (longer during peak traffic). Taxis are the easiest way to get around. Our Sharjah tour includes hotel pickup from both Dubai and Sharjah hotels.",
    tips: [
      "Sharjah is a dry emirate — alcohol is completely prohibited. Plan accordingly.",
      "Modest dress is required throughout — shoulders and knees must be covered in public.",
      "Friday is the holy day — many sites open later or operate reduced hours.",
      "The rush-hour traffic between Dubai and Sharjah on the E11 can be severe — avoid travelling at 7–9 AM and 5–8 PM on weekdays.",
      "Photography of government buildings, military sites, and people without permission is not permitted.",
    ],
  },
  {
    id: 4,
    slug: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    country: "UAE",
    tagline: "The UAE's adventure capital",
    shortDescription:
      "Dramatic mountains, ancient forts, and the world's longest zipline — RAK is the UAE's undiscovered adventure destination.",
    description: [
      "Ras Al Khaimah is the UAE's best-kept secret. While tourists cluster in Dubai and Abu Dhabi, the northernmost emirate offers something completely different: the dramatic Hajar Mountains, ancient Dhayah Fort, pristine beaches on the Arabian Gulf, and an authenticity that feels untouched by mass tourism.",
      "The mountains here are spectacular — rugged, ancient, and utterly unlike anything you'll find further south. Jebel Jais, the UAE's highest peak at 1,934 metres, is home to the world's longest zipline and some of the most breathtaking views in the Arabian Peninsula. Our RAK Mountain Safari takes you deep into this landscape by 4x4, through wadi crossings and traditional mountain villages.",
      "RAK is also emerging as a luxury beach destination, with some excellent resorts along its long Arabian Gulf coastline. The Dhayah Fort — the last remaining hilltop fort in the UAE — offers extraordinary views over mangroves and the sea. This is the UAE that most visitors never see.",
    ],
    gradient: "from-green-700 to-teal-900",
    cardGradient: "from-green-600 to-teal-700",
    Icon: Mountain,
    tourCount: 1,
    stats: {
      tours: "1 tour",
      topPick: "Mountain Safari",
      bestFor: "Adventure & Nature",
    },
    highlights: [
      {
        title: "Jebel Jais",
        description:
          "The UAE's highest mountain at 1,934 m. Home to the world's longest zipline (2.83 km at up to 150 km/h) and the world's longest toboggan run. Sweeping views on clear days into Oman.",
      },
      {
        title: "Hajar Mountains",
        description:
          "The ancient mountain range that runs along the UAE's eastern spine. Our 4x4 mountain safari navigates rocky wadis, terraced farms, and traditional Emirati mountain villages.",
      },
      {
        title: "Dhayah Fort",
        description:
          "The last remaining hilltop fort in the UAE, perched dramatically on a rocky crag above a palm grove. Dating from the early 19th century, it offers extraordinary 360° views over RAK.",
      },
      {
        title: "Al Hamra Village",
        description:
          "A beautifully preserved traditional fishing village from the early 20th century — one of the last intact pearl-fishing settlements in the UAE, now undergoing careful restoration.",
      },
      {
        title: "RAK Beaches",
        description:
          "Long stretches of uncrowded beach on the Arabian Gulf — far less developed than Dubai, with clear water and a peaceful atmosphere. Several luxury beach resorts line the northern coast.",
      },
      {
        title: "Wadi Showka",
        description:
          "A popular hiking destination in the Hajar foothills — a rocky wadi canyon with natural pools, dramatic cliff faces, and trail routes for all levels.",
      },
    ],
    thingsToDo: [
      "RAK Mountain Safari & Wadi Adventure by 4x4",
      "Jebel Jais zipline — world's longest",
      "Dhayah Fort — hilltop fort with panoramic views",
      "Hiking in Wadi Showka",
      "Al Hamra Village — preserved pearl-fishing settlement",
      "Kayaking along the RAK mangroves",
      "RAK coastline beach resorts",
      "Hajar mountain cycling routes",
    ],
    bestTimeToVisit: {
      months: "October – April",
      description:
        "RAK's mountain location means it is slightly cooler than coastal cities year-round. Winter and spring are perfect for outdoor activities — the mountains can be pleasantly cool (8–15°C at the summit in January). Summer is hot but the mountains remain more bearable than the coast.",
    },
    gettingAround:
      "RAK is about 100 km north of Dubai — roughly 75–90 minutes by car via the E11 or E311. There is no public transport of note within RAK; a rental car or taxi is essential. Our mountain safari tour includes pickup from RAK hotels and a central RAK city meeting point.",
    tips: [
      "A jacket or fleece is essential for Jebel Jais year-round — the summit is significantly cooler than sea level.",
      "The Jebel Jais mountain road closes in fog, strong wind, and rain. Check conditions before heading up.",
      "Book the zipline well in advance during weekends and UAE school holidays.",
      "RAK has a quieter, more conservative atmosphere than Dubai — dress modestly outside of resort areas.",
      "Self-driving into the mountains is possible but 4x4 vehicles are strongly recommended for wadi routes.",
    ],
  },
];
