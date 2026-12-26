import type { Copy } from "./copy";

/**
 * Hungarian copy of the landing page, an adaptation of `ru` with the same
 * facts and prices, in the formal register (Ön). Calls and correspondence are
 * in English, and the caption under the contact buttons says so.
 * Non-breaking spaces are written as \u00A0.
 */
export const hu: Copy = {
  nameDisplay: { text: "SIMAKOV", ratio: 4.41 },
  meta: {
    locale: "hu_HU",
    title: "Üzleti folyamatok automatizálása Budapesten és az EU-ban | Simakov",
    description:
      "Automatizálásokat készítek: beszállítói árak ellenőrzése, számlák összegyűjtése a könyvelőnek, CRM és táblázatok összekapcsolása. Budapesten és az EU-ban dolgozom, az első hívás ingyenes.",
  },
  person: {
    name: "Aleksandr Simakov",
    alternateName: "Александр Симаков",
    jobTitle: "Automatizálási fejlesztő",
  },
  header: {
    logo: "simakov.dev",
    navLabel: "Szakaszok",
    nav: {
      how: "Hogyan dolgozom",
      prices: "Árak",
      product: "Startupoknak",
      about: "Rólam",
      contacts: "Kapcsolat",
    },
    languageLabel: "Nyelv",
    menuLabel: "Menü",
    openMenu: "Menü megnyitása",
    closeMenu: "Menü bezárása",
  },
  firstScreen: {
    kicker:
      "Üzleti folyamatok automatizálása vállalkozóknak Budapesten és az\u00A0EU-ban",
    title: "Beállítom, aminek magától kellene működnie",
    lead: "Az automatizálásaim maguktól ellenőrzik a beszállítói árakat, összegyűjtik a postafiókból a számlákat a könyvelőnek, és frissítik az adatokat a rendszereiben. Ha elég a ChatGPT, azt már az első hívásnál megmondom.",
    portraitAlt: "Aleksandr Simakov",
  },
  contactPair: {
    buttons: [
      { to: "booking", label: "Időpontfoglalás" },
      { to: "email", label: "E-mail írása" },
    ],
    caption:
      "Ingyenes, 30\u00A0perces hívás. A beszélgetés és a levelezés angolul zajlik.",
  },
  price: {
    note: "+\u00A0áfa",
  },
  story: {
    manual: {
      eyebrow: "Kézzel",
      title:
        "Ugyanazt másolja az e-mailek, a táblázatok és a\u00A0CRM\u00A0között",
      text: "E-mailben érkezik egy számla, amelyet be kell írni a könyvelőnek szánt táblázatba. A beszállító árat változtat, az új árat meg kell keresni a honlapján, és átírni a sajátjai között. Én is innen indultam: a cégemben kézzel dolgoztuk fel a számlákat tartalmazó e-maileket.",
      chainLabel: "Hová másolják most kézzel az adatokat",
      chain: ["E-mail", "Táblázat", "CRM", "Könyvelés"],
    },
    assistant: {
      eyebrow: "Asszisztenssel",
      title: "Az egyszeri feladatokat a ChatGPT is megoldja",
      text: [
        "Válaszolni egy ügyfélnek, átnézni egy bankszámlakivonatot, lefordítani egy szerződést: ezekkel a ChatGPT és más MI-asszisztensek is megbirkóznak. Ha Önnek ennyi elég, 2\u00A0óra alatt megmutatom a saját példáin, hogyan használja őket.",
        "Ha egy feladat naponta ismétlődik, és pénz múlik rajta, érdemesebb összekapcsolni a szolgáltatásokat vagy automatizálást készíteni.",
      ],
      price: {
        label: "MI-képzés cégvezetőknek, 2\u00A0óra",
        amount: "200\u00A0€",
      },
    },
    services: {
      eyebrow: "Összekapcsolt szolgáltatások",
      title: "Az adatok maguktól jutnak el egyik rendszerből a másikba",
      text: [
        "Például a honlapon leadott érdeklődés bekerül a CRM-be, a befizetés megjelenik a táblázatban, a számla pedig eljut a könyvelőhöz. Űrlapokat, CRM-et, táblázatokat, e-mailt, fizetési és könyvelési rendszereket kapcsolok össze.",
        "Magyar számlázással kapcsolatos feladatokat is vállalok: Billingo, Számlázz.hu, NAV. Ezekhez nem minden szolgáltatásban van kész integráció. A saját számláimat a Számlázz.hu-val állítom ki.",
      ],
      example: {
        eyebrow: "Példa\u00A0· Xsolla",
        text: "Amikor az Xsollánál dolgoztam, összekapcsoltam az értékesítési csapat CRM-jét és Google-szolgáltatásait. Az új érdeklődőtől az ügyfél elindításáig a munkatársaknak 7\u00A0helyett csak 2\u00A0kézi lépés maradt.",
      },
      price: {
        label: "Szolgáltatások összekapcsolása, egyszeri beállítás",
        amount: "450\u00A0€-tól",
      },
    },
    automation: {
      eyebrow: "Magától működik",
      title: "Önnek csak a kérdéses esetek maradnak",
      text: "Az automatizálás ütemezetten fut, és az Ön üzleti szabályait követi. Olyan honlapokról is átveszi az adatokat, ahol nincs kész exportálás, az eredményt pedig beírja az Ön rendszereibe. Például: árak és készletek egyeztetése a beszállítóval, dokumentumok összegyűjtése, rendszeres jelentések.",
      examples: [
        {
          eyebrow: "Példa\u00A0· virágbolt",
          title: "A feleségem budapesti boltja, indulás előtt",
          text: [
            "A nagykereskedésnek nincs adatexportja a boltok számára, csak honlapja. Az automatizálás 6:00 és 20:00 között óránként 71\u00A0alaptermék adatait veti össze vele, és frissíti a Shopifyban az árat (beszerzési ár ×\u00A0árrés-szorzó) és a készletet. Ez naponta körülbelül 1000\u00A0ellenőrzés: kézzel ilyen gyakran nem lehet árakat ellenőrizni.",
            "Naponta egyszer végigmegy a nagykereskedés teljes katalógusán, körülbelül 780\u00A0tételen, és Telegramon összefoglalót küld a friss szállítmányokról.",
            "Ha a beszerzési ár a kiskereskedelmi ár fölé emelkedik, vagy egy termék eltűnik, figyelmeztetés érkezik egy javasolt helyettesítővel. A nem kapható termék magától eltűnik a kínálatból. Amikor a nagykereskedés újratölti a katalógusát, az adott futás kimarad, így nincs téves riasztás.",
            "Felhőszolgáltatásokon fut, havi néhány dollárért.",
          ],
        },
        {
          eyebrow: "Példa\u00A0· a saját cégem",
          text: [
            "A rendszer magától megtalálja a számlákat a postafiókban, és nyilvántartásba gyűjti őket a könyvelőnek, a bizonytalan mezőket pedig elküldi nekem ellenőrzésre.",
            "Az e-maileknek csak 8%-a jut el az MI-hez, a többit hagyományos kód dolgozza fel. Így olcsóbb, és az MI ritkábban tévedhet.",
            "A szolgáltatás megfelelt a Google biztonsági ellenőrzésén (CASA Tier\u00A03), amely a Gmail-hozzáféréshez szükséges. Két kis cég használja, köztük az enyém. Az Ön postafiókjához és könyveléséhez is be tudom állítani.",
          ],
        },
      ],
      compare: {
        title: "Asszisztens vagy automatizálás?",
        text: "Az asszisztens tévedhet úgy, hogy nem szól róla. Az automatizálás a kérdéses esetekben figyelmeztetést küld Önnek.",
        rules: [
          {
            title: "Az Ön üzleti szabályai",
            text: "Az árképzési képletet, a csökkenő árrésre vonatkozó figyelmeztetést és az eltűnt termék helyettesítését olyan ember találja ki, aki megértette a folyamatot. Ezeket a szabályokat beépítem az automatizálásba, amely minden alkalommal követi őket.",
          },
          {
            title: "Ugyanaz az eredmény",
            text: "Az automatizálás ugyanazokból az adatokból mindig ugyanazt az eredményt adja. Az asszisztens ugyanarra a kérdésre másképp is válaszolhat.",
          },
          {
            title: "A hozzáférés és a kód Önnél marad",
            text: "Az automatizálás csak ahhoz fér hozzá, ami a feladathoz kell, és az Ön fiókjaiban működik. A kód Önnél marad, és másik fejlesztőnek is átadható.",
          },
        ],
      },
      price: {
        label: "Magától működő folyamat",
        amount: "1200\u00A0€-tól",
      },
      support: {
        label: "Támogatás",
        description: "A tartalmát az Ön folyamatához igazítva egyeztetjük",
        amount: "havi\u00A0150\u00A0€-tól",
      },
    },
  },
  how: {
    title: "Hogyan dolgozom",
    lead: "Fix áron dolgozom. Már a munka kezdete előtt tudja, mit kap és mennyibe kerül.",
    steps: [
      {
        title: "30\u00A0perces hívás",
        text: "Ingyenes. Átnézzük, mit végeznek most kézzel, és eldöntjük, mi elég: asszisztens, összekapcsolt szolgáltatások vagy automatizálás.",
      },
      {
        title: "Írásos ajánlat",
        text: "2\u00A0napon belül. Benne van, mi fog magától működni, mi marad Önnél, valamint az ár és a határidő.",
      },
      {
        title: "Beállítás az Ön fiókjaiban",
        text: "Csak a szükséges szolgáltatásokhoz ad hozzáférést, az átadás után pedig semmit sem kell átköltöztetni.",
      },
      {
        title: "Ellenőrzés az Ön adatain",
        text: "Ha valami nem úgy működik, ahogy az ajánlatban szerepel, ingyen kijavítom. A kód és a hozzáférések Önnél maradnak.",
      },
    ],
    payment:
      "Fizetés két részletben: a fele a munka kezdete előtt, a másik fele az Ön adatain végzett ellenőrzés után.",
  },
  prices: {
    title: "Árak",
    packages: [
      {
        stage: 2,
        stageName: "Asszisztenssel",
        name: "MI-képzés cégvezetőknek, 2\u00A0óra",
        price: "200\u00A0€",
      },
      {
        stage: 3,
        stageName: "Összekapcsolt szolgáltatások",
        name: "Egyszeri beállítás",
        price: "450\u00A0€-tól",
      },
      {
        stage: 4,
        stageName: "Magától működik",
        name: "Magától működő folyamat",
        price: "1200\u00A0€-tól",
      },
    ],
    call: { label: "30\u00A0perces hívás", price: "ingyenes" },
    support: { label: "Támogatás", price: "havi\u00A0150\u00A0€-tól" },
    notes: [
      "A pontos árat a hívás után, írásos ajánlatban adom meg.",
      "Az árak áfa nélkül értendők. Magyar cégeknek +27% áfa, más uniós országok közösségi adószámmal rendelkező cégeinek áfa nélkül számlázok.",
      "A külső szolgáltatásokat Ön fizeti, közvetlenül.",
    ],
    offer:
      "Az első három ügyfél 30% kedvezményt kap, cserébe véleményt és engedélyt kérek az esettanulmány bemutatásához.",
  },
  banner: {
    title: "Mesélje el, mit végeznek most kézzel",
  },
  founders: {
    eyebrow: "Startupoknak",
    title:
      "MI-vel vagy szabadúszóval készült a terméke, és folyton elromlik? Felkészítem az éles használatra",
    lead: "A termék gyorsan elkészült Lovable-ben, Cursorban vagy egy alvállalkozóval. Mielőtt beengedi a felhasználókat és fizetést fogad el, érdemes ellenőrizni a biztonságot, a bejelentkezést és a fizetést.",
    cases: {
      title: "Mit javítok, és hol csináltam már",
      symptom: "Tünet",
      fix: "Mit teszek",
      proof: "Hol csináltam már",
      rows: [
        {
          symptom:
            "A felhasználók mások adatait vagy az adminfelületet is látják",
          fix: "Átnézem a jogosultságokat, és lezárom a védtelen API-végpontokat",
          fact: "~10\u00A0forgatókönyv",
          proof:
            "Egy fintech platformon feltártam, ki milyen adatokat lát, lezártam a védtelen API-végpontokat, és automatikus szerepkörteszteket írtam három alkalmazáshoz: B2B, B2C, admin.",
        },
        {
          symptom: "A kulcsok a kódban vannak, az adatbázis kívülről elérhető",
          fix: "Kiveszem a titkos kulcsokat a kódból, beállítom az RLS-t és a minimális jogosultságokat",
          fact: "Sikeres Google-ellenőrzés",
          proof:
            "A számlafeldolgozó szolgáltatásom megfelelt a Google CASA Tier\u00A03 biztonsági ellenőrzésén: a hozzáférési tokenek titkosítva vannak, minden felhasználó csak a saját adatait látja az adatbázisban, a szolgáltatás pedig minimális jogosultságot kér.",
        },
        {
          symptom: "Akadozik a bejelentkezés vagy a fizetés",
          fix: "Megjavítom a hitelesítést és a fizetési integrációt",
          fact: "−64% kód",
          proof:
            "Újraírtam egy Okta-alapú bejelentkezést, miután a módosításoktól elkezdett meghibásodni. A saját szolgáltatásomban a Creemmel oldottam meg az online fizetést.",
        },
        {
          symptom: "Lassan töltődnek be az oldalak",
          fix: "Megkeresem, mi lassítja őket, és felgyorsítom a betöltést",
          fact: "49\u00A0→\u00A098",
          proof:
            "Egy B2B-szolgáltatás főoldalának Google Lighthouse sebességpontszáma, a maximum\u00A0100.",
        },
        {
          symptom: "Minden módosítás elront valami mást",
          fix: "Teszteket írok a fő forgatókönyvekre és automatikus ellenőrzéseket a kiadás elé",
          fact: "3\u00A0szintű ellenőrzés",
          proof:
            "A kódot mentés előtt, feltöltés előtt és a szerveren is ellenőrzi a rendszer. Az MI-ágensekre vonatkozó szabályok az Ön kódtárában maradnak.",
        },
        {
          symptom: "Kézzel ad ki új verziót, és fél, hogy valami elromlik",
          fix: "Beállítom a telepítést CI-ellenőrzésekkel",
          fact: "Leállás nélkül",
          proof:
            "Egy új bejelentkezést fokozatosan, kapcsolóval vezettem be, a szolgáltatás leállítása nélkül.",
        },
      ],
    },
    audit: {
      label: "Termékaudit",
      price: "400\u00A0€",
      description:
        "Írásos jelentés: mit kell javítani az új felhasználók érkezése előtt, mi várhat, és mennyibe kerül a munka. Legfeljebb 5\u00A0munkanap. Ha együtt folytatjuk, a 400\u00A0€-t levonom az éles használatra való felkészítés árából.",
    },
    production: {
      label: "Felkészítés az éles használatra",
      price: "1500\u00A0€-tól",
    },
    cta: { to: "booking", label: "Beszéljünk a termékéről" },
  },
  notDoing: {
    title: "Amivel nem foglalkozom",
    items: [
      "Hardver és hálózatok",
      "Tervezés a nulláról",
      "SEO és hirdetés",
      "Éjjel-nappali támogatás",
    ],
  },
  about: {
    title: "Rólam",
    text: "Aleksandr Simakov vagyok, 7\u00A0éve foglalkozom fejlesztéssel: Xsolla, fintech és üzleti szolgáltatások. Budapesten élek, és saját cégemet vezetem. A számláimat a Számlázz.hu-val állítom ki, a számlákat tartalmazó e-maileket pedig egy olyan szolgáltatás dolgozza fel, amelyet magamnak készítettem. A munkáról a magyar cégem (Kft.) állít ki számlát Önnek.",
    profiles: [
      "A tapasztalatom itt ellenőrizhető: ",
      { profile: "linkedin" },
      ", a kódjaim pedig itt láthatók: ",
      { profile: "github" },
      ".",
    ],
    portraitAlt: "Aleksandr Simakov",
  },
  footer: {
    contact: "Kapcsolat",
    telegram: "Telegram",
    details: "Cégadatok",
    registryNumber: "Cégjegyzékszám",
    taxNumber: "Adószám",
    data: "Adatkezelés",
    dataText:
      "Az oldal a Vercel Web Analytics segítségével, cookie-k nélkül számolja a látogatásokat. Az időpontfoglalás a Google Naptáron keresztül történik.",
  },
};
