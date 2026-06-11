/* Vagamon Off-Road Expedition 2026 — trip data. Edit this file to change content.
   Coordinates from Vagamon.kml. cat: base | trail | view | peak */
window.VAGAMON = {
  center: [9.70, 76.92],

  points: [
    { id:"monkeytribe",   name:"Monkey Tribe Hostel", lat:9.68730, lng:76.89896, cat:"base", note:"Base camp · all nights" },
    { id:"valakettumala", name:"Valakettu mala", lat:9.77980, lng:76.81625, cat:"trail", elev:1000, day:2 },
    { id:"pullikanam",    name:"Pulikanam",      lat:9.74096, lng:76.84815, cat:"trail", elev:960,  day:3 },
    { id:"ullupunni",     name:"Uluppuni",       lat:9.74902, lng:76.88543, cat:"trail", elev:960,  day:3, note:"Grass-mountain viewpoint · Uluppuni Tunnel" },
    { id:"varattumedu",   name:"Varattumedu",    lat:9.65345, lng:76.94697, cat:"trail", elev:1160, day:3 },
    { id:"urumbikara",    name:"Urumbikkara",    lat:9.60804, lng:76.93085, cat:"trail", elev:1280, day:4, note:"Route via Enthayar" },
    { id:"malamanda",     name:"Malamanda",      lat:9.60175, lng:76.93754, cat:"view",  elev:1320, day:4, note:"Optional viewpoint" },
    { id:"ellapara",      name:"Elappara",       lat:9.62226, lng:76.98559, cat:"view",  elev:1520, day:4, note:"Optional · if time permits" }
  ],

  paths: [
    { name:"Pullikkanam Trails", color:"#5fd1a0", coords:[[9.73722,76.85559],[9.73733,76.85552],[9.73747,76.85548],[9.73788,76.85567],[9.73802,76.85579],[9.73823,76.85572],[9.73845,76.85578],[9.73856,76.85583],[9.7387,76.85586],[9.73891,76.85591],[9.73919,76.85582],[9.73933,76.85587],[9.73949,76.85607],[9.73962,76.85611],[9.73992,76.85585],[9.74001,76.85587],[9.74004,76.8562],[9.74023,76.85622],[9.74038,76.85636],[9.74059,76.85634],[9.74079,76.85646],[9.74117,76.85658],[9.74133,76.85637],[9.74143,76.85634],[9.7416,76.85639],[9.74183,76.85654],[9.74215,76.85623],[9.7422,76.85649],[9.7425,76.85661],[9.74298,76.85661],[9.74329,76.85656],[9.74351,76.85666],[9.74377,76.8569],[9.74377,76.85695],[9.74331,76.85775],[9.74303,76.85829],[9.74264,76.85892],[9.74245,76.85893],[9.74226,76.85874],[9.74215,76.85857],[9.74211,76.85836],[9.7421,76.85792],[9.74201,76.85773],[9.74192,76.85763],[9.74166,76.85749],[9.7413,76.85738],[9.74101,76.85733],[9.74103,76.85743],[9.74144,76.8578],[9.7415,76.85789],[9.74141,76.8581],[9.74138,76.8583],[9.74156,76.85864],[9.74153,76.85893],[9.74147,76.85897],[9.74125,76.85894],[9.74116,76.85897],[9.74109,76.85907],[9.74107,76.85929],[9.74106,76.85936],[9.74093,76.85951],[9.74077,76.85967],[9.74069,76.85976],[9.74062,76.85976],[9.7406,76.85971],[9.7406,76.85959],[9.74067,76.85935],[9.74069,76.85915],[9.74069,76.85897],[9.74068,76.85851],[9.74083,76.85831],[9.74074,76.85815],[9.74066,76.85805],[9.74059,76.85805],[9.74042,76.85816],[9.74028,76.85831],[9.74013,76.85867],[9.74008,76.85882],[9.73997,76.85915],[9.73992,76.85921],[9.73983,76.85931],[9.73941,76.85955],[9.73941,76.8596],[9.7393,76.85963],[9.73912,76.85962],[9.73893,76.85964],[9.73882,76.85962],[9.73868,76.85952],[9.7383,76.85935],[9.7381,76.85939],[9.73803,76.85935],[9.73781,76.85911],[9.73775,76.85885],[9.7378,76.85863],[9.7378,76.85844],[9.73778,76.85832],[9.73765,76.85818],[9.73739,76.85798],[9.73721,76.85793],[9.73701,76.85793],[9.73672,76.85799],[9.73661,76.85795],[9.73649,76.85791],[9.73636,76.85797],[9.73615,76.85803],[9.73587,76.85796],[9.73578,76.85797],[9.73568,76.85805],[9.73558,76.85819],[9.73549,76.85851],[9.73551,76.8586],[9.73566,76.8588],[9.73569,76.85889],[9.73559,76.85907],[9.73556,76.85916],[9.73549,76.85935]] }
  ],

  days: [
    { n:0, date:"Wed 24 Jun", icon:"🚂", title:"Bangalore → Kochi",
      tasks:[
        "Meet at SMVT Station (morning)",
        "Pack & load bikes onto the train",
        "Final gear check",
        "Board overnight train to Kochi" ] },
    { n:1, date:"Thu 25 Jun", icon:"🏍️", title:"Kochi → Vagamon (~100 km)",
      tasks:[
        "Reach Kochi · unload bikes",
        "Fuel up ⛽ + breakfast 🍳",
        "Route: Kochi → Muvattupuzha → Thodupuzha → Vagamon",
        "Check in at Monkey Tribe Hostel",
        "Evening: explore Vagamon town + sunset viewpoint",
        "Bike prep for the trails" ] },
    { n:2, date:"Fri 26 Jun", icon:"💀", title:"Valakettu Extreme Trials",
      trails:["valakettumala"],
      tasks:[
        "⚠️ Full-day technical ride",
        "Steep climbs · rocky sections · deep ruts · slippery monsoon terrain",
        "🏆 Main objective: conquer Valakettu",
        "💦 Waterfall halt during the ride <span class='tbd'>(final spot TBD)</span>",
        "Return to hostel for dinner & recovery" ] },
    { n:3, date:"Sat 27 Jun", icon:"🌿", title:"Trails & Viewpoints",
      trails:["pullikanam","ullupunni","varattumedu"],
      tasks:[
        "Pulikanam — easy trails, rolling grasslands, viewpoints",
        "Uluppuni — grass-mountain viewpoint, panoramic views, Uluppuni Tunnel",
        "Pine Forest route → scenic connection towards Varattumedu",
        "Varattumedu — small off-road sections, viewpoints, relaxed riding",
        "📸 Photography & sunset stops" ] },
    { n:4, date:"Sun 28 Jun", icon:"⛰️", title:"Urumbikkara Long Trials",
      trails:["urumbikara","malamanda","ellapara"],
      tasks:[
        "Route: Enthayar → Urumbikkara",
        "🔥 Full-day: long mountain tracks, rocky climbs, technical hill sections, remote viewpoints",
        "Optional: Malamanda viewpoint · Elappara <span class='tbd'>(if time permits)</span>",
        "💦 Post-ride waterfall: Madammakkulam Falls",
        "Return to hostel" ] },
    { n:5, date:"Mon 29 Jun", icon:"🏍️", title:"Vagamon → Kochi → Bangalore",
      tasks:[
        "Breakfast · pack luggage · group photos 📸",
        "Ride back to Kochi",
        "Load bikes onto the train",
        "Begin return journey to Bangalore" ] }
  ],

  falls: ["Madammakkulam","Uppukulam","Pappani","Nari Kuzhi","Maarikuthu","Marmala","Kadavupuzha","Kattikkayam"],

  notes: [
    "Monsoon conditions may alter trail difficulty",
    "Water crossings & mud sections are expected",
    "Trail plans may be adjusted depending on weather",
    "Fuel up every morning before departure"
  ],

  packing: {
    "🎒 Essentials":["ID proof","Phone + charger","Power bank","Hydration pack"],
    "🧥 Riding gear":["Rain gear","Extra gloves","Spare socks"],
    "🩹 Health & food":["Personal medicines","Energy bars / snacks"],
    "📸 Optional":["Action camera / drone"]
  },

  todo: {
    "Bookings":["Confirm Monkey Tribe Hostel (24–29 Jun)","Train tickets Blore ↔ Kochi","Book bikes onto the train (both ways)"],
    "Decide":["Day 2 waterfall stop (final TBD)","Fit Elappara on Day 4?"],
    "Logistics":["Final gear check before the train (Day 0)","Fuel up every morning","Download offline maps"]
  }
};
