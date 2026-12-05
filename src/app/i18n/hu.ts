/** Magyar szövegek a keretrendszerhez, a Főoldalhoz és a Rólunk oldalhoz. Hiányzó kulcsnál az angol jelenik meg. */
export const HU = {
  nav: {
    method: 'Módszertan',
    example: 'Példa',
    research: 'Kutatás',
    team: 'Csapat',
    cta: 'Véleményezd a módszert',
    draft: 'Tervezet · véleményezésre nyitott',
    about: 'Rólunk',
    insights: 'Elemzések',
    contact: 'Kapcsolat',
    menu: 'Menü',
    skip: 'Ugrás a tartalomra',
    linkedin: 'A Trace4Earth a LinkedInen',
  },
  footer: {
    title: 'Vitatod a módszert? Alakítsd a szabványt!',
    text: 'Véleményezők, pilotpartnerek és szakpolitikai csapatok: írjatok nekünk.',
    tagline: 'Korai fázisú javaslat a számlaalapú CO₂-elszámolásra.',
    privacy: 'Adatvédelem',
    terms: 'Felhasználási feltételek',
    impressum: 'Impresszum',
  },
  common: {
    englishOnly: 'Ez az elemzés jelenleg csak angolul érhető el.',
    illustrative: 'Szemléltető értékek',
    readMore: 'Tovább',
  },
  home: {
    mission: {
      kicker: 'Miért jött létre a Trace4Earth?',
      title: 'Hogy minden számlán ott legyen a valós CO₂-érték.',
      body: 'A Trace4Earth azért alakult, hogy létezzen az a pontos, ellenőrizhető információ, amely minden tranzakcióhoz és számlához valós CO₂-értéket (később CO₂-egyenértéket) rendel. Így átláthatóvá válik, mekkora kibocsátás tartozik egy termékhez vagy szolgáltatáshoz.',
      steps: [
        { k: 'Adat', v: 'Valós CO₂-érték minden számlán, a kitermeléstől a vásárlói blokkig.' },
        {
          k: 'Felelősség',
          v: 'A kibocsátás csökkentése az ellátási lánc szereplőinek feladata: azoké, akik kitermelnek, gyártanak, szállítanak és értékesítenek.',
        },
        {
          k: 'Számonkérés',
          v: 'A fogyasztók valós adatokra épülő döntéseikkel kérhetik számon a csökkentést.',
        },
      ],
    },
    hero: {
      kicker: 'Fogyasztási oldali CO₂-elszámolás · javaslattervezet',
      title: 'CO₂, amely a számlával együtt halad',
      lead: 'Auditálható allokációs keretrendszer, amely az ellátási lánc kibocsátását a kitermeléstől a végső blokkig viszi – azokra a számlázási és könyvelési rendszerekre építve, amelyeket minden cég már ma is használ.',
      ctaMethod: 'A módszertan',
      ctaReviewer: 'Legyél szakértő véleményező',
      note: 'Minden cégre érvényes, közös elszámolási szabálynak terveztük, amelyet EU-s szabályozás vezetne be. Mielőtt pilotot indítanánk, könyvelési, szakpolitikai és energiarendszer-szakértőkkel ellenőrizzük.',
    },
    scrollCue: 'Hogyan működik?',
    invoice: {
      label: 'Szemléltető számla CO₂e oszloppal',
      head: 'Számla · szemléltető',
      no: 'Sz. 0001',
      colItem: 'Tétel',
      colPrice: 'Ár',
      colCo2: 'CO₂e',
      lines: [
        { name: 'Telefontok (PC)', price: '14,90 €', co2: '2,60 kg' },
        { name: 'Szállítás', price: '4,90 €', co2: '0,40 kg' },
      ],
      total: 'Összesen',
      totalPrice: '19,80 €',
      totalCo2: '3,00 kg',
      caption:
        'Soronként egyetlen CO₂e-érték: a beszállítói számlákon kapott mennyiség plusz az eladó saját növekménye. A vevőnek soha nem kell a bányáig visszakövetnie. Szemléltető értékek.',
      noteTitle: 'Miért nincs összehasonlítás?',
      note: 'A ma közzétett lábnyomadatok hibája akkora is lehet, mint maga az érték. Példa: a francia Agribalyse adatbázis egy bagettet 0,78 kg CO₂e/kg-mal számol; a saját, nem hivatalos becslésünk egy átlagos, gázzal sütő pékségre kb. 1,0–1,2 kg, az uniós kenyértanulmányok pedig 0,5 és 6,6 kg között szórnak. A számlán alapuló értékek ezeket az átlagokat minden gyártó saját, valós adatával váltanák fel.',
    },
    facts: {
      label: 'A projekt állása',
      items: [
        { k: 'Fázis', v: 'Koncepció + első modell' },
        { k: 'Hatókör', v: 'Először CO₂, később más üvegházgázok' },
        { k: 'Bevezetés', v: 'EU-szabályozás, majd globálisan' },
        { k: 'Keresünk', v: 'Véleményezők · pilotok · szakpolitikai párbeszéd' },
      ],
    },
    method: {
      kicker: 'A módszertan röviden',
      title: 'A szabályok, egyszerűen',
      intro:
        'Az alábbi döntések mindegyike vitatható. Ha karbonelszámolással, életciklus-elemzéssel (LCA), könyvvizsgálattal vagy EU-s szakpolitikával foglalkozol, tudni szeretnénk, hol nem áll meg.',
      rules: [
        {
          k: 'Rendszerhatár',
          v: 'A fosszilis szenet az első tranzakciónál könyveljük: a kitermelt szén, kőolaj és földgáz elméleti maximális CO₂-potenciálját, valamint a közvetlen technológiai kibocsátásokat (pl. fáklyázás, kémiai reakciók).',
        },
        {
          k: 'Allokáció',
          v: 'Minden szereplő csak a saját növekményét adja hozzá – közvetlen kibocsátását, valamint a számlán kapott energia, eszközök és szállítás rá eső részét –, és egyetlen frissített összeget ad tovább.',
        },
        {
          k: 'Vállalati egyenleg',
          v: 'Könyvelési szabályként nullára fut ki: minden kapott vagy okozott CO₂ továbbmegy a termékekkel és szolgáltatásokkal, így semmi nem vész el, és semmi nem számolódik kétszer. Ez nem mentesíti a cégeket a felelősség alól. Láthatóvá teszi, hol halmozódik a CO₂ a láncban, így minden cég csökkentheti a saját növekményét, és választhat kisebb kibocsátású beszállítót.',
        },
        {
          k: 'Kizárások',
          v: 'A természetes emberi létezés kibocsátásai (légzés, testhő). Magát az emberi munkát nem számoljuk CO₂-forrásként.',
        },
        {
          k: 'Ellenőrizhetőség',
          v: 'Az audit-nyomvonal a pénzügyi könyvelést követi: minden szám egy számlára vagy bejelentett közvetlen forrásra vezethető vissza.',
        },
        {
          k: 'Hiányzó adat',
          v: 'Ha egy számlán nincs CO₂e-érték – például EU-n kívüli beszállítótól, vagy olyantól, amely nem alkalmazza a szabványt –, a nettó számlaösszeget egy havonta közzétett helyettesítő tényezővel szorozzuk: annyi CO₂, amennyi egy euróért vehető szén elégetéséből keletkezik. A tényező szándékosan magas (a legtöbb valós lábnyomnál magasabb), így megéri a tényleges értéket feltüntetni.',
          link: '/co2-substitution-factor',
          linkText: 'Hogyan számoljuk a tényezőt (angolul) →',
        },
        {
          k: 'Viszony a meglévő szabványokhoz',
          v: 'Kiegészíti, nem helyettesíti őket. A számlán szereplő értékek elsődleges, beszállító-specifikus adatot adnának a GHG Protocol Scope 3 (1. kategória) és a CSRD / ESRS E1 jelentésekhez; az ISO 14067 és a PEF továbbra is a részletes termékvizsgálatok és címkézés eszköze.',
          link: '/existing-methods',
          linkText: 'Részletes összevetés (angolul) →',
        },
      ],
    },
    limits: {
      title: 'Ismert korlátok',
      // A {helyőrzőket} a pages/home/limits.ts tölti ki, ugyanazzal a kóddal, mint a hivatkozott cikkek.
      items: [
        {
          text: 'Az első modell a légköri CO₂ évről évre történő változását adja vissza; a modell és a mérés hányadosa átlagosan {mean} (tartomány: {min}–{max}, {modelFrom}–{modelTo}). A földhasználat és a hagyományos biomassza még nincs benne.',
          link: '/models',
          linkText: 'Modell és adatok (angolul) →',
        },
        {
          text: 'A globális magánfogyasztás és a CO₂-kibocsátás korrelációja r = {rLevel} ({cedFrom}–{cedTo}), de mindkét idősor növekvő trendű. Az éves változások – amelyekből a közös trend kiesik – szintén korrelálnak: r = {rDiff}. Ez alátámasztja, de nem bizonyítja az ok-okozati kapcsolatot.',
          link: '/ced-analysis',
          linkText: 'Elemzés (angolul) →',
        },
        {
          text: 'Az első fázis csak a CO₂-t számolja. Az élelmiszerláncban keletkező fosszilis CO₂ – műtrágyagyártás, gépek, szállítás, feldolgozás – benne van, de az élelmiszerek kibocsátásának nagy része a mezőgazdaságból származó metán és dinitrogén-oxid. Amíg egy későbbi fázisban ezek a gázok be nem kerülnek, az élelmiszerek lábnyoma alulbecsült lesz.',
        },
        {
          text: 'A fogyasztást USD-ben mérjük (Világbank, magánfogyasztás), nem fizikai anyagáramokban.',
        },
      ],
    },
    example: {
      kicker: 'Kidolgozott példa · műanyag telefontok',
      title: 'Öt szereplő, a végén egyetlen szám',
      steps: [
        {
          title: 'Kitermelés',
          text: 'Kőolaj vagy földgáz: a széntartalmat és a fáklyázást itt könyveljük.',
        },
        {
          title: 'Szállítás',
          text: 'A csővezeték, vasút vagy hajó hozzáadja az üzemanyag és az eszközök részét.',
        },
        {
          title: 'Feldolgozás',
          text: 'A finomítás és a fröccsöntés energia- és technológiai kibocsátást ad hozzá.',
        },
        {
          title: 'Kereskedelem',
          text: 'Az elosztás és a bolt működése hozzáadja a saját növekményét.',
        },
        { title: 'Vásárló', text: 'Egyetlen CO₂e-összeget lát a blokkon, az ár mellett.' },
      ],
      more: 'A teljes folyamatábra lépésenként (angolul) →',
    },
    work: {
      kicker: 'Dolgozz velünk',
      title: 'Hol kapcsolódhatsz be?',
      experts: {
        tag: 'Elsődleges · szakértők és kutatók',
        title: 'Tedd próbára a keretrendszert',
        text: 'Számviteli és könyvvizsgálati, LCA-, energiarendszer- és EU-jogi szakértők: vizsgáljátok meg a rendszerhatárokat, az allokációs logikát és az auditálhatósági feltevéseket. A teljes modellt és az adatokat megosztjuk.',
        cta: 'Véleményezési csomag kérése',
        cta2: 'A kutatások',
      },
      companies: {
        tag: 'Cégek',
        title: 'Pilot valódi számlákon',
        text: 'Találd meg a forrópontokat, hasonlítsd össze a beszállítókat, és tedd auditálhatóvá a Scope 3 munkát.',
        cta: 'Beszéljünk egy pilotról →',
      },
      everyone: {
        tag: 'Mindenki más',
        title: 'Egy nap a blokkodon is látni fogod',
        text: 'Összehasonlítható CO₂-érték minden ár mellett – szakértelem nélkül is érthetően.',
        cta: 'Kövesd a haladást a LinkedInen →',
      },
    },
    research: {
      kicker: 'Kutatás',
      title: 'Nézd meg, mire alapozunk',
      minRead: 'perc olvasás',
      all: 'Minden elemzés →',
      items: [
        {
          route: '/solution-high-level',
          kind: 'Módszer',
          title: 'A megoldás áttekintése',
          text: 'Hogyan könyveljük a CO₂-t a kitermelésnél, és hogyan halad tovább a számlákon, lépésről lépésre.',
        },
        {
          route: '/models',
          kind: 'Modell',
          title: 'A módszereink mögötti modellek',
          text: 'Fosszilis kitermelés kontra a légköri CO₂ változása, az óceáni és szárazföldi elnyeléssel.',
        },
        {
          route: '/ced-analysis',
          kind: 'Elemzés',
          title: 'Fogyasztás–kibocsátás eltérés (CED)',
          text: 'Mely országok fogyasztanak többet, mint amennyit kibocsátanak (1970–2023), és mit jelent ez a kibocsátásáthelyeződés szempontjából.',
        },
      ],
    },
    team: {
      kicker: 'Csapat',
      title: 'Számviteli, adat- és mérnöki háttér',
      more: 'Bővebben rólunk →',
      members: [
        { name: 'Mezey Eörs', role: 'Ügyvezető és projektvezető' },
        { name: 'Manuaba Wiweka', role: 'Számvitel és stratégiai felépítés' },
        { name: 'Kovács András', role: 'Műszaki koncepció' },
        { name: 'Tormási László', role: 'Infrastruktúra és adatbázis' },
        { name: 'Kovács Luca', role: 'Design és kommunikáció' },
      ],
    },
  },
  about: {
    title: 'A Trace4Earth-ről',
    lead: 'Láthatóvá tesszük a klímahatást az egyén szintjén – úgy, hogy a termékek és szolgáltatások lábnyoma rákerül a számlákra és a blokkokra.',
    sub: 'A Trace4Earth olyan auditálható elszámolási keretrendszert épít, amely a fogyasztást a beszállítói lánc valós kibocsátásához köti, így az emberek összehasonlíthatják a választásaikat, a szervezetek pedig ott léphetnek, ahol számít.',
    stage:
      'Állapot: korai fázisú javaslat. Pilotpartnereket, szakértő véleményezőket és szakpolitikai párbeszédet keresünk.',
    video: {
      title: 'Az ötletünk egy percben',
      label: 'A Trace4Earth bemutatkozó videója',
      caption: 'Bemutatkozó videó angol felirattal.',
    },
    change: {
      title: 'Az egyéni döntésektől a rendszerszintű változásig',
      p1: 'A kibocsátás nagy része abból ered, amire az embereknek szükségük van, és amit megvesznek. Az egyén mégis ritkán lát összehasonlítható, döntésre alkalmas adatot a megfelelő pillanatban.',
      p2: 'Ezen változtatunk: a lábnyomot ott tesszük láthatóvá, ahol a döntés születik – a számlán és a blokkon, ahogy ma a pénzügyi költség is látszik.',
    },
    get: [
      {
        tag: 'Magánszemélyeknek',
        title: 'Mit kapnak az emberek?',
        points: [
          'Összehasonlítható termékek és szolgáltatások',
          'Valós beszállítói lánc kibocsátására épülő lábnyom',
          'Alap a jobb döntésekhez – szakértelem nélkül',
        ],
      },
      {
        tag: 'Cégeknek',
        title: 'Mit kapnak a cégek?',
        points: [
          'A kritikus pontok azonosítása, beszállítók összevetése',
          'Cselekvésre alkalmasabb, auditálható Scope 3 munka',
        ],
      },
      {
        tag: 'Döntéshozóknak',
        title: 'Mit kapnak a döntéshozók?',
        points: [
          'Egységes fogyasztási oldali jelzések a kibocsátási oldali szabályozás mellé',
          'Következetes értékelés a tagállamok között',
        ],
      },
    ],
    vision: {
      title: 'Jövőkép',
      text: 'Olyan világ, ahol mindennek, amit megveszünk és használunk, a teljes beszállítói láncon át mért valódi klímahatása látható, megbízható, és egészen az egyénig lebontott – így az üvegházhatású gázokért viselt felelősség minden döntés része lesz.',
    },
    mission: {
      title: 'Küldetés',
      text: 'Egységes, skálázható és auditálható adminisztratív keretrendszer létrehozása, amely – a CO₂-vel kezdve – a termékek és szolgáltatások teljes beszállítói láncán végigköveti az üvegházhatású gázok kibocsátását, és az eredményt közvetlenül a számlákra és blokkokra írja, ahogy ma a pénzügyi költséget.',
    },
    framework: {
      eyebrow: 'A keretrendszer áttekintése',
      title: 'A beszállítói lánctól a blokkig',
      deliverable:
        'Eredmény: egységes allokációs szabályok + audit nyomvonal + számlára és blokkra kész CO₂e-formátum.',
      todayTitle: 'Ma',
      today: [
        {
          title: 'Jelentések, nem tranzakciók',
          text: 'A lábnyom jelentésekben és dashboardokon él – nem ott, ahol a vásárlás történik.',
        },
        {
          title: 'Eltérő módszerek',
          text: 'A határok és feltevések különböznek, így az eredmények nem összevethetők.',
        },
        {
          title: 'Nehezen ellenőrizhető',
          text: 'Az állításokat nehéz visszakövetni a beszállítókon és folyamatokon át.',
        },
      ],
      withTitle: 'A Trace4Earth-tel',
      with: [
        {
          title: 'Egységes szabályok',
          text: 'Azonos határok és allokációs logika minden termékre és szolgáltatásra.',
        },
        {
          title: 'Auditálható',
          text: 'Visszakövethető adatfolyam és ellenőrzések – ellenőrzésre, nem marketingre építve.',
        },
        {
          title: 'CO₂e a számlán és a blokkon',
          text: 'A lábnyom a pénzügyi költség mellett jelenik meg – a döntés pillanatában.',
        },
      ],
    },
    who: {
      title: 'Kik vagyunk?',
      p1: 'A Trace4Earth-öt szabvány szintű keretrendszerként építjük: a könyvelés fegyelmével, a közbizalomhoz szükséges átláthatósággal és a valós bevezetéshez szükséges skálázhatósággal.',
      p2: 'Hátterünk: termék- és szoftverfejlesztés, könyvelés és auditálás, infrastruktúra és adatarchitektúra, valamint klímafelelősségi kutatás. Célunk a gyakorlatban használható mérés: következetes szabályok, világos határok és valóban használható eredmények.',
    },
    valuesTitle: 'Értékeink',
    values: [
      {
        title: 'Igazság a kényelem helyett',
        text: 'Úgy írjuk le a klíma valóságát, ahogy van – akkor is, ha a számok kényelmetlenek.',
      },
      {
        title: 'Méltányosság',
        text: 'A klímafelelősséget méltányosan kell megosztani mindenki között, aki terméket vagy szolgáltatást előállít vagy használ.',
      },
      {
        title: 'Felelősség',
        text: 'Hosszú távú felelősség az emberekért és a bolygóért. A fogyasztók változtathatnak, a termelők optimalizálhatnak.',
      },
      {
        title: 'Adatvezérelt működés',
        text: 'Megbízható adatok és információk alapján döntünk és cselekszünk.',
      },
      {
        title: 'Függetlenség',
        text: 'Megőrizzük semlegességünket, hogy a keretrendszer ne hajolhasson egyéni érdekek vagy zöldre festés felé.',
      },
    ],
    funding: {
      title: 'Finanszírozás',
      text: 'A Trace4Earth-öt kizárólag az öt csapattag finanszírozza, saját idejéből és pénzéből. Semmilyen támogatást, befektetést vagy megbízást nem kaptunk cégtől, iparági szövetségtől vagy állami szervtől. A működési költségeket – cégbejegyzés, könyvelés, domain, tárhely, statisztika – az alapítók fizetik. Ha ez változik, itt jelezzük.',
    },
    principlesTitle: 'Elveink',
    principles: [
      {
        title: 'Adat és bizonyíték először',
        text: 'Ami nem követhető vissza, nem ellenőrizhető vagy auditálható, az nem kerül a keretrendszerbe.',
      },
      {
        title: 'Beépített átláthatóság',
        text: 'Ott tesszük láthatóvá a klímahatást, ahová az emberek ténylegesen néznek: a számlán és a blokkon.',
      },
      {
        title: 'Megosztott felelősség',
        text: 'Minden kibocsátás emberi szükséglethez köthető; a felelősség méltányosan oszlik meg termelők, szolgáltatók, döntéshozók és fogyasztók között.',
      },
      {
        title: 'Fegyelem és következetesség',
        text: 'A pénzügyi könyvelés szigorával: következetes szabályok, világos határok, egyértelmű eredmények.',
      },
      {
        title: 'Függetlenség és integritás',
        text: 'Semlegesek és módszerközpontúak maradunk – nem azért dolgozunk, hogy bárki kibocsátása jobbnak tűnjön a valóságosnál.',
      },
    ],
    work: {
      title: 'Dolgozz velünk',
      p1: 'Korai fázisban vagyunk, és szándékosan alaposan dolgozunk. Ha segítenél igazolni egy fogyasztási oldali, auditálható megközelítést, nagyra értékeljük a véleményedet.',
      p2: 'Különösen várjuk könyvelési és audit-, EU-jogi és szakpolitikai, valamint energiarendszer- és fosszilis energia szakértők jelentkezését – de nem csak az övékét.',
      roles: [
        {
          title: 'Pilotpartner',
          text: 'Teszteld a gyakorlati megvalósíthatóságot valós feltételek között, és formáld velünk a keretrendszert.',
        },
        {
          title: 'Szakértő véleményező',
          text: 'Teszteld a határokat, az allokációs logikát és az auditálhatósági feltevéseket.',
        },
        {
          title: 'Szakpolitikai / civil párbeszéd',
          text: 'Gondoljuk végig együtt, hogyan egészítheti ki a fogyasztási oldali visszajelzés a szabályozást.',
        },
      ],
      contact: 'Írj nekünk',
      insights: 'Kezdd az elemzésekkel',
    },
    teamTitle: 'A csapat',
    team: [
      { name: 'Mezey Eörs', role: 'Ügyvezető és projektvezető' },
      { name: 'Manuaba Wiweka', role: 'Számviteli és stratégiai tanácsadó' },
      { name: 'Kovács András', role: 'Műszaki koncepció tanácsadó' },
      { name: 'Tormási László', role: 'Infrastruktúra- és adatbázis-tanácsadó' },
      { name: 'Kovács Luca', role: 'Design és kommunikáció' },
    ],
    touch: {
      title: 'Lépj kapcsolatba velünk',
      text: 'Együttműködnél, véleményeznéd az irányunkat, vagy pilotot indítanál? Írj nekünk – megosztjuk a részleteket, és megnézzük, hogyan illeszkedünk.',
      cta: 'Írj nekünk',
    },
  },
  insights: {
    title: 'Elemzések',
    lead: 'A Trace4Earth mögötti módszerek, modellek és elemzések – azoknak, akik ellenőrizni szeretnék a munkánkat. Az elemzések jelenleg angolul érhetők el.',
    filter: 'Szűrés címke szerint',
    all: 'Mind',
    open: 'Elolvasom',
  },
};
