import bizon from "../assets/images/products/bizon.jpg";
import excellent from "../assets/images/products/excellent.jpg";
import fiolet from "../assets/images/products/fiolet.jpg";
import hades from "../assets/images/products/hades.webp";
import haos from "../assets/images/products/haos.webp";
import heros from "../assets/images/products/heros.webp";
import img1 from "../assets/images/products/1.jpg";
import img5 from "../assets/images/products/5.jpg";
import img9 from "../assets/images/products/9.webp";
import katrina from "../assets/images/products/katrina.jpg";
import lew from "../assets/images/products/LEW.webp";
import lewpl from "../assets/images/products/LEW+.png";
import orzech from "../assets/images/products/orzech.jpg";
import pantera from "../assets/images/products/PANTERA.webp";
import pellpine from "../assets/images/products/pellpine.jpeg";
import plk from "../assets/images/products/plk.jpg";
import premium from "../assets/images/products/premium.jpg";
import premiumselection from "../assets/images/products/premiumselection.webp";
import ruf from "../assets/images/products/ruf.png";
import sobianekpellet from "../assets/images/products/sobianekpellet.webp";
import solar from "../assets/images/products/solar.webp";
import sylva from "../assets/images/products/sylva.webp";
import tygrys from "../assets/images/products/TYGRYS.webp";
import tytan from "../assets/images/products/TYTAN.png";
import wegielorzech from "../assets/images/products/wegielorzech.png";
import wilk from "../assets/images/products/wilk.webp";

import barlinek from "../assets/images/products/barlinek.jpeg";
import litwa from "../assets/images/products/litwa.jpeg";
import diamentpellet from "../assets/images/products/diamentpellet.jpeg";
import diamentgroszek from "../assets/images/products/diamentgroszek.jpeg";

export const products = [
   {
    image: fiolet,
    name: "Groszek PLUS",
    price: "2329 ZŁ",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: "27-29 MJ/kg" },
      { name: "Granulacja", value: "5-25mm" },
      { name: "Zawartość popiołu", value: "3-5%" },
      { name: "Zawartość siarki", value: "maks. 0,4-0,6%" },
      { name: "Spiekalność", value: "RI=0" },
    ],
  },  {
    image: diamentgroszek,
    name: "Groszek DIAMENT",
    price: "2269 ZŁ",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: "26-27 MJ/kg" },
      { name: "Granulacja", value: "5-25mm" },
      { name: "Zawartość popiołu", value: "2-5%" },
      { name: "Zawartość siarki", value: "maks. 0,4-0,6%" },
      { name: "Spiekalność", value: "RI=0-3" },
    ],
  },  {
    image: wilk,
    name: "Groszek WILK",
    price: "2199 ZŁ",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "26-29 MJ/kg" },
      { name: "Granulacja", value: "5-25mm" },
      { name: "Zawartość popiołu", value: "2-4%" },
      { name: "Zawartość siarki", value: "maks. 0,4-0,6%" },
      { name: "Spiekalność", value: "RI=0-3" },
    ],
  },  {
    image: heros,
    name: "Węgiel Groszek HEROS",
    price: "2289 ZŁ",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: "27-29 MJ/kg" },
      { name: "Granulacja", value: "5-25mm" },
      { name: "WORKI", value: "20 kg" },
      { name: "Zawartość popiołu", value: "3-5%" },
      { name: "Zawartość siarki", value: "maks. 0,4-0,6%" },
      { name: "Spiekalność", value: "RI=0" },
    ],
  },  {
    image: hades,
    name: "Węgiel Groszek HADES",
    price: "2249 ZŁ",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: "26-28 MJ/kg" },
      { name: "Granulacja", value: "5-25mm" },
      { name: "WORKI", value: "20 kg" },
      { name: "Zawartość popiołu", value: "5-8%" },
      { name: "Zawartość siarki", value: "maks. 0,4-0,6%" },
      { name: "Spiekalność", value: "RI=0" },
    ],
  },  {
    image: haos,
    name: "Węgiel ORZECH HAOS",
    price: "2269 ZŁ",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: "29-26 MJ/kg" },
      { name: "Granulacja", value: "35-50mm" },
      { name: "WORKI", value: "20 kg" },
      { name: "Zawartość popiołu", value: "<10%" },
      { name: "Zawartość siarki", value: "maks. 0,4-0,6%" },
      { name: "Spiekalność", value: "RI=0" },
    ],
  },{
    image: premium,
    name: "Groszek PLUS",
    price: "1569 ZŁ",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "23-27 MJ/kg" },
      { name: "Granulacja", value: "5-25mm" },
      { name: "Zawartość popiołu", value: "4-6%" },
      { name: "Zawartość siarki", value: "maks. 0,5%" },
      { name: "Spiekalność", value: "RI=0" },
    ],
  },

  {
    image: orzech,
    name: "ORZECH PREMIUM PLUS",
    price: "2329 ZŁ",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: "30 MJ/kg" },
      { name: "Granulacja", value: "40-80mm" },
      { name: "Zawartość popiołu", value: "3%" },
      { name: "Zawartość siarki", value: "maks. 0,5%" },
    ],
  },
  {
    image: plk,
    name: "Groszek PLUS",
    price: "1999 ZŁ",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: "26-28 MJ/kg" },
      { name: "Granulacja", value: "6-25mm" },
      { name: "Zawartość popiołu", value: "maks 7%" },
      { name: "Zawartość siarki", value: "maks. 0,5%" },
      { name: "Spiekalność", value: "RI=0" },
    ],
  },
  {
    image: solar,
    name: "Groszek PLUS",
    price: "1519 ZŁ",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "26 MJ/kg" },
      { name: "Granulacja", value: "5-25mm" },
      { name: "Zawartość popiołu", value: "4-10%" },
      { name: "Zawartość siarki", value: "maks. 0,8%" },
      { name: "Spiekalność", value: "RI=0" },
    ],
  },
  {
    image: img5,
    name: "Ekogroszek GOLD",
    price: "2189 ZŁ",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: "27-29 MJ/kg" },
      { name: "Granulacja", value: "5-25mm" },
      { name: "Zawartość popiołu", value: "3-5%" },
      { name: "Zawartość siarki", value: "maks. 0,4-0,6%" },
    ],
  },
  {
    image: excellent,
    name: "PELLET drzewny EXCELLENT SELECTION",
    price: "1999 zł/paleta",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: ">18 MJ/kg" },
      { name: "Średnica", value: "6mm" },
      { name: "Zawartość popiołu", value: "<0.35%" },
      { name: "Wilgotność", value: "poniżej 6%" },
    ],
  }, {
    image: barlinek,
    name: "PELLET drzewny BARLINEK",
    price: "2430 zł/paleta 975kg",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: ">17,64 MJ/kg" },
      { name: "Średnica", value: "6mm" },
      { name: "Zawartość popiołu", value: "0.55%" },
      { name: "Wilgotność", value: "poniżej 6%" },
    ],
  }, {
    image: litwa,
    name: "PELLET drzewny SM A1",
    price: "2099 zł/paleta",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: ">17,64 MJ/kg" },
      { name: "Średnica", value: "6mm" },
      { name: "Zawartość popiołu", value: "0.55%" },
      { name: "Wilgotność", value: "poniżej 6%" },
    ],
  },{
    image: diamentpellet,
    name: "PELLET drzewny DIAMENT A1",
    price: "1849 zł/paleta",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: ">17,5 MJ/kg" },
      { name: "Średnica", value: "6mm" },
      { name: "Zawartość popiołu", value: "0.55%" },
      { name: "Wilgotność", value: "poniżej 6%" },
    ],
  },{
    image: premiumselection,
    name: "PELLET drzewny PREMIUM SELECTION",
    price: "1849 zł/paleta",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: ">17,5 MJ/kg" },
      { name: "Średnica", value: "6mm" },
      { name: "Zawartość popiołu", value: "0.55%" },
      { name: "Wilgotność", value: "poniżej 6%" },
    ],
  },{
    image: img9,
    name: "PELET drzewny FABICH",
    price: "1799 zł/paleta",
    isAvailable: true,
    descr: [
      { name: "Wartość opałowa", value: ">16 MJ/kg" },
      { name: "Średnica", value: "6mm" },
      { name: "Zawartość popiołu", value: "0.5%" },
      { name: "Wilgotność", value: "poniżej 6%" },
    ],
  },
  {
    image: pellpine,
    name: "PELLET drzewny PELLPINE",
    price: "1399 zł/paleta",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "> 16,5 MJ/kg" },
      { name: "Średnica", value: "6mm" },
      { name: "Zawartość popiołu", value: "0.7%" },
      { name: "Wilgotność", value: "poniżej 10%" },
    ],
  },
{
    image: bizon,
    name: "PELLET drzewny BIZON",
    price: "1579 zł/paleta",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "> 16,5 MJ/kg" },
      { name: "Średnica", value: "6mm" },
      { name: "Zawartość popiołu", value: "<0.7%" },
      { name: "Wilgotność", value: "poniżej 10%" },
    ],
  },
{
    image: katrina,
    name: "PELLET drzewny KATRINA",
    price: "1589 zł/paleta",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "> 16,5 MJ/kg" },
      { name: "Średnica", value: "6mm" },
      { name: "Zawartość popiołu", value: "0.7%" },
      { name: "Wilgotność", value: "poniżej 10%" },
    ],
  },
  {
    image: sylva,
    name: "PELLET SYLVA",
    price: "",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "19 MJ/kg" },
      { name: "Zastosowanie", value: "Do większości kotłów" },
      { name: "Zawartość popiołu", value: "max 0,7%" },
      { name: "Wilgotność", value: "max. 10%" },
    ],
  },
  {
    image: ruf,
    name: "BRYKIET RUF",
    price: "1699 ZŁ",
    price2: " / paleta 960 kg",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "18 MJ" },
      { name: "Zastosowanie", value: "Do większości kotłów" },
      { name: "Zawartość popiołu", value: "max 0,3-1,6%" },
      { name: "Wilgotność", value: "max. 5-7%" },
    ],
  },
  {
    image: lewpl,
    name: "Ekogroszek SOBIANEK LEW PLUS",
    price: "CHWILOWY BRAK TOWARU",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "29-27 MJ/kg" },
      { name: "Zastosowanie", value: "Do większości kotłów" },
      { name: "Zawartość popiołu", value: "max 5%" },
      { name: "Wilgotność", value: "max. 12%" },
      { name: "Zawartość siarki", value: "max 0,6%" },
    ],
  },
  {
    image: sobianekpellet,
    name: "PELLET SOBIANEK",
    price: "CHWILOWY BRAK TOWARU",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "18 MJ/kg" },
      { name: "Zastosowanie", value: "Do większości kotłów" },
      { name: "Zawartość popiołu", value: "max 0,7%" },
      { name: "Wilgotność", value: "max. 10%" },
    ],
  },
  {
    image: lew,
    name: "Ekogroszek SOBIANEK LEW",
    price: "CHWILOWY BRAK TOWARU",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "29-27 MJ/kg" },
      { name: "Zastosowanie", value: "Do większości kotłów" },
      { name: "Zawartość popiołu", value: "max 5%" },
      { name: "Wilgotność", value: "max. 12%" },
      { name: "Zawartość siarki", value: "max 0,6%" },
    ],
  },
  {
    image: pantera,
    name: "Ekogroszek SOBIANEK PANTERA",
    price: "CHWILOWY BRAK TOWARU",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "27-25 MJ/kg" },
      { name: "Zastosowanie", value: "Do większości kotłów" },
      { name: "Zawartość popiołu", value: "max 6%" },
      { name: "Wilgotność", value: "max. 12%" },
      { name: "Zawartość siarki", value: "max 0,6%" },
    ],
  },
  {
    image: tygrys,
    name: "Ekogroszek SOBIANEK TYGRYS",
    price: "CHWILOWY BRAK TOWARU",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "26-24 MJ/kg" },
      { name: "Zastosowanie", value: "Do większości kotłów" },
      { name: "Zawartość popiołu", value: "max 9%" },
      { name: "Wilgotność", value: "max. 12%" },
      { name: "Zawartość siarki", value: "max 0,4%" },
    ],
  },
  {
    image: tytan,
    name: "Orzech SOBIANEK TYTAN",
    price: "CHWILOWY BRAK TOWARU",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "26-24 MJ/kg" },
      { name: "Zastosowanie", value: "Do większości kotłów" },
      { name: "Zawartość popiołu", value: "max 9%" },
      { name: "Wilgotność", value: "max. 12%" },
      { name: "Zawartość siarki", value: "max 0,4%" },
    ],
  },
  {
    image: img1,
    name: "Ekogroszek PLATINUM",
    price: "CHWILOWY BRAK TOWARU",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "29 MJ/kg" },
      { name: "Zastosowanie", value: "Do większości kotłów" },
      { name: "Zawartość popiołu", value: "3-6%" },
      { name: "Wilgotność", value: "wilgoć całkowita ok. 2-12%" },
      { name: "Zawartość siarki", value: "0,4-0,8%" },
    ],
  },
  {
    image: wegielorzech,
    name: "Orzech PRESTIGE",
    price: "CHWILOWY BRAK TOWARU",
    isAvailable: false,
    descr: [
      { name: "Wartość opałowa", value: "28 MJ/kg" },
      { name: "Zastosowanie", value: "Do większości kotłów" },
      { name: "Zawartość popiołu", value: "3-9%" },
      { name: "Wilgotność", value: "wilgoć całkowita ok. 2-12%" },
      { name: "Zawartość siarki", value: "0,4-0,8%" },
    ],
  },
  //   {
  //     image: img2,
  //     name: "Ekogroszek STABEK",
  //     price: "",
  //     descr: [
  //       { name: "Wartość opałowa", value: "24 MJ/kg" },
  //       { name: "Zastosowanie", value: "Do większości kotłów" },
  //       { name: "Granulacja", value: "10-25mm" },
  //       { name: "Spiekalność", value: "RI: 0-1" },
  //       { name: "Wilgotność", value: "wilgoć całkowita ok. 10-15%" },
  //       { name: "Zawartość siarki", value: "maks. 0,4%" }
  //     ]
  //   },
  //   {
  //     image: img3,
  //     name: "Ekogroszek CZARNA PERŁA",
  //     price: "",
  //     descr: [
  //       { name: "Wartość opałowa", value: "22-24 MJ/kg" },
  //       { name: "Zastosowanie", value: "Do większości kotłów" },
  //       { name: "Granulacja", value: "5-25mm" },
  //       { name: "Spiekalność", value: "RI: 0-1" },
  //       { name: "Wilgotność", value: "wilgoć całkowita ok. 12-14%" },
  //       { name: "Zawartość siarki", value: "maks. 0,4%" }
  //     ]
  //   },
  //   {
  //     image: 4,
  //     name: "Ekogroszek MIG 24",
  //     price: "",
  //     descr: [
  //       { name: "Wartość opałowa", value: "24 MJ/kg" },
  //       { name: "Zastosowanie", value: "Do większości kotłów" },
  //       { name: "Granulacja", value: "10-25mm" },
  //       { name: "Spiekalność", value: "RI: 0-1" },
  //       { name: "Zawartość siarki", value: "maks. 0,4%" }
  //     ]
  //   }
  // hasło: Początek drogi.
  // Brawo! To jest aktualny plik. Pamiętaj, aby zawsze pracować na aktualnej wersji, a nie na starym zepsutym pliku.
];
