/*
  TĒJU DATI
  Vietne darbojas bez datubāzes.
  Tējas tiek glabātas failā data.js.
*/

const TEAS = [
  {
    id: "sencha",
    name: "Sencha",
    type: "green",
    typeLabel: "Zaļā tēja",
    origin: "Japāna",
    region: "Shizuoka",
    taste: "Svaiga, zāļaina un viegli saldena.",
    effects: "Tradicionāli izvēlas vieglam, atsvaidzinošam tējas baudījumam. Satur kofeīnu.",
    production: "Japāņu zaļo tēju parasti tvaicē, lai apturētu oksidēšanos, pēc tam lapas formē un žāvē.",
    brewing: "70–80 °C, 1 tējkarote uz 200 ml, 1–3 min.",
    image: "image/images_Sencha.jpeg"
  },
  {
    id: "matcha",
    name: "Matcha",
    type: "green",
    typeLabel: "Zaļā tēja",
    origin: "Japāna",
    region: "Uji, Kioto",
    taste: "Bagātīga, augu valsts un maigi rūgtena.",
    effects: "Tradicionāls japāņu tējas ceremonijas dzēriens. Satur kofeīnu.",
    production: "Ēnā audzētas tējas lapas samaļ ļoti smalkā pulverī.",
    brewing: "1–2 g uz 60–70 ml, 70–80 °C; saputo līdz izveidojas putas.",
    image: "image/images_Matcha.jpeg"
  },
  {
    id: "dragon-well",
    name: "Longjing",
    type: "green",
    typeLabel: "Zaļā tēja",
    origin: "Ķīna",
    region: "Hangzhou",
    taste: "Maiga, riekstaina un viegli saldena.",
    effects: "Maigs ikdienas tējas dzēriens ar svaigu aromātu. Satur kofeīnu.",
    production: "Lapas tiek apžāvētas un karsētas pannās, pēc tam veidotas plakanā formā.",
    brewing: "75–85 °C, 1 tējkarote uz 200 ml, 2–3 min.",
    image: "image/images_Longjing.jpeg"
  },
  {
    id: "earl-grey",
    name: "Earl Grey",
    type: "black",
    typeLabel: "Melnā tēja",
    origin: "Apvienotā Karaliste",
    region: "Anglija",
    taste: "Spēcīga melnā tēja ar citrusīgu bergamotes aromātu.",
    effects: "Klasiska aromatizēta melnā tēja. Satur kofeīnu.",
    production: "Melnās tējas lapas tiek pilnībā oksidētas un aromatizētas ar bergamotes eļļu.",
    brewing: "90–95 °C, 1 tējkarote uz 200 ml, 3–5 min.",
    image: "image/images_Earl Grey.jpeg"
  },
  {
    id: "assam",
    name: "Assam",
    type: "black",
    typeLabel: "Melnā tēja",
    origin: "Indija",
    region: "Assama",
    taste: "Pilnīga, stipra, ar iesalainām notīm.",
    effects: "Spēcīgs rīta dzēriens. Satur kofeīnu.",
    production: "Assamas tēju gatavo no tējas krūma lapām, tās pilnībā oksidējot un žāvējot.",
    brewing: "90–95 °C, 1 tējkarote uz 200 ml, 3–5 min.",
    image: "image/images_Assam.jpeg"
  },
  {
    id: "darjeeling",
    name: "Darjeeling",
    type: "black",
    typeLabel: "Melnā tēja",
    origin: "Indija",
    region: "Rietumbengālija",
    taste: "Vieglāka, ziedaina un nedaudz augļaina.",
    effects: "Smalkas garšas melnā tēja, ko bieži bauda bez piena vai cukura.",
    production: "Audzēta Himalaju pakājē; lapas tiek oksidētas, velmētas un žāvētas.",
    brewing: "85–95 °C, 1 tējkarote uz 200 ml, 3–4 min.",
    image: "image/images_Darjeeling.jpeg"
  },
  {
    id: "silver-needle",
    name: "Silver Needle",
    type: "white",
    typeLabel: "Baltā tēja",
    origin: "Ķīna",
    region: "Fudzjaņa",
    taste: "Ļoti maiga, ziedaina un saldena.",
    effects: "Maigs tējas dzēriens ar vieglu aromātu.",
    production: "Izmanto jaunos tējas pumpurus, kurus minimāli apstrādā un lēni žāvē.",
    brewing: "75–85 °C, 1–2 tējkarotes uz 200 ml, 4–5 min.",
    image: "image/images_Silver Needle.jpeg"
  },
  {
    id: "tie-guan-yin",
    name: "Tie Guan Yin",
    type: "oolong",
    typeLabel: "Oolong tēja",
    origin: "Ķīna",
    region: "Fudzjaņa",
    taste: "Ziedaina, krēmīga un viegli grauzdēta.",
    effects: "Daļēji oksidēta tēja ar izteiktu aromātu.",
    production: "Lapas tiek daļēji oksidētas, veidotas un karsētas.",
    brewing: "85–95 °C, 1 tējkarote uz 200 ml, 2–4 min.",
    image: "image/images_Tie Guan Yin.jpeg"
  },
  {
    id: "da-hong-pao",
    name: "Da Hong Pao",
    type: "oolong",
    typeLabel: "Oolong tēja",
    origin: "Ķīna",
    region: "Fudzjaņa, Wuyi",
    taste: "Grauzdēta, silta, ar minerālām notīm.",
    effects: "Aromātiska oolong tēja, ko tradicionāli bauda vairākos uzlējumos.",
    production: "Lapas tiek daļēji oksidētas un vairākas reizes karsētas.",
    brewing: "90–95 °C, 1 tējkarote uz 200 ml, 2–4 min.",
    image: "image/images_Da Hong Pao.jpeg"
  },
  {
    id: "peppermint",
    name: "Piparmētru tēja",
    type: "herbal",
    typeLabel: "Zāļu tēja",
    origin: "Eiropa",
    region: "Dažādi reģioni",
    taste: "Vēsinoša, svaiga un izteikti piparmētraina.",
    effects: "Dabīgi bez kofeīna. Bieži izvēlas kā vieglu vakara dzērienu.",
    production: "Izmanto kaltētas piparmētru lapas.",
    brewing: "95 °C, 1–2 tējkarotes uz 200 ml, 5–7 min.",
    image: "image/images_Piparmētru tēja.jpeg"
  },
  {
    id: "chamomile",
    name: "Kumelīšu ziedu tēja",
    type: "herbal",
    typeLabel: "Zāļu tēja",
    origin: "Eiropa",
    region: "Dažādi reģioni",
    taste: "Maiga, ziedaina un viegli saldena.",
    effects: "Dabiski bez kofeīna; bieži izvēlēta mierīgam vakara tējas rituālam.",
    production: "Tēju gatavo no kaltētiem kumelīšu ziediem.",
    brewing: "90–95 °C, 1–2 tējkarotes uz 200 ml, 5–7 min.",
    image: "image/images_Kumelīšu ziedu tēja.jpeg"
  },
  {
    id: "hibiscus",
    name: "Hibiska tēja",
    type: "fruit",
    typeLabel: "Augļu tēja",
    origin: "Ziemeļāfrika",
    region: "Ēģipte un Sudāna",
    taste: "Izteikti skābena, augļaina un atsvaidzinoša.",
    effects: "Dabiski bez kofeīna. Garšīga gan karsta, gan atdzesēta.",
    production: "Izmanto kaltētus hibiska ziedkausus.",
    brewing: "95 °C, 1–2 tējkarotes uz 200 ml, 5–8 min.",
    image: "image/images_Hibiska tēja.jpeg"
  },
  {
    id: "berry-blend",
    name: "Ogu maisījums",
    type: "fruit",
    typeLabel: "Augļu tēja",
    origin: "Eiropa",
    region: "Dažādi reģioni",
    taste: "Saldskāba, ogaina un aromātiska.",
    effects: "Parasti bez kofeīna, ja maisījumā nav īstās tējas lapu.",
    production: "Kaltētas ogas un augļi tiek sajaukti aromātiskā uzlējumā.",
    brewing: "95 °C, 1–2 tējkarotes uz 200 ml, 5–8 min.",
    image: "image/ogu.jpg"
  }
];

const TYPE_NAMES = {
  all: "Visas tējas",
  green: "Zaļā tēja",
  black: "Melnā tēja",
  white: "Baltā tēja",
  oolong: "Oolong tēja",
  herbal: "Zāļu tēja",
  fruit: "Augļu tēja"
};