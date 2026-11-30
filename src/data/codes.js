(function () {
  const TEN = [
    ['10-0', 'Vizuální kontakt ztracen'],
    ['10-1', 'Změňte frekvenci'],
    ['10-2', 'Vracím se na stanici'],
    ['10-3', 'Ticho na vysílačce'],
    ['10-4', 'Ok, rozumím'],
    ['10-5', 'Přestávka'],
    ['10-6', 'Zaneprázdněný'],
    ['10-7', 'Mimo službu'],
    ['10-8', 'Ve službě'],
    ['10-9', 'Opakujte hlášení'],
    ['10-10', 'Napadení'],
    ['10-11', 'Traffic Stop'],
    ['10-12', 'Samostatná jízda'],
    ['10-13', 'Shots Fired'],
    ['10-14', 'Manipulace s drogami'],
    ['10-15', 'Převážení vězně směr Policejní stanice'],
    ['10-16', 'Krádež vozidla'],
    ['10-17', 'Podezřelá osoba'],
    ['10-20', 'Lokace'],
    ['10-22', 'Ignorujte příkaz'],
    ['10-23', 'Dorazil na místo, ke scéně'],
    ['10-30', 'Hledaná osoba'],
    ['10-31', 'Osoba není v pátrání, nemá aktivní zatykač'],
    ['10-32', 'Je potřeba asistence'],
    ['10-35', 'Vykliďte scénu'],
    ['10-39', 'Přepadení osoby'],
    ['10-41', 'Zahájení patroly'],
    ['10-42', 'Ukončení patroly'],
    ['10-43', 'Podejte informace'],
    ['10-44', 'Osoba zemřela'],
    ['10-50', 'Dopravní nehoda'],
    ['10-60', 'Ozbrojen střelnou zbraní'],
    ['10-61', 'Ozbrojen nožem'],
    ['10-62', 'Únos'],
    ['10-65', 'Přeprava vězně do věznice'],
    ['10-67', 'Požár'],
    ['10-68', 'Ozbrojená loupež'],
    ['10-69', 'Loupež baráku'],
    ['10-70', 'Pěší nahánění'],
    ['10-71', 'Zapotřebí dohled na scénu'],
    ['10-80', 'Ujíždění vozidla'],
    ['10-95', 'Suspect zadržen'],
    ['10-97', 'Na cestě'],
    ['10-98', 'Pokračuji v hlídce'],
    ['10-99', 'Officer v nouzi'],
  ];
  const CODES = [
    ['Kód-1', 'Bez majáku bez sirén'],
    ['Kód-2', 'Majáky (křižovatka prohouknout, zpomalit)'],
    ['Kód-3', 'Majáky sirény (křižovatka zpomalit)'],
    ['Kód-4', 'Situace pod kontrolou'],
    ['Kód-5', 'Felony stop'],
    ['Kód-6', 'Dorazil na místo, officer zahajuje vyšetřování'],
    ['Kód-7', 'Označené jednotky se vyhnou oblasti'],
    ['Kód-11', 'Potřeba elitní jednotka'],
    ['Kód-12', 'Falešný poplach'],
    ['Kód-1000', 'Pád letadla'],
  ];
  const TERMS = [
    ['509', 'Policista jako rukojmí'],
    ['595', 'Shots fired by PD'],
    ['999', 'Officer in danger'],
    ['Signal 11', 'Měření úseku radarem'],
    ['Signal 60', 'Zátah na drogy'],
    ['Signal 100', 'Hold all but Emergency traffic – ticho, hlaste pouze důležité/nouzové (nehlásíme 10-5, 10-8, 10-11 apod.)'],
    ['Check in', 'Připojení se na vysílačku'],
    ['Check out', 'Odpojení z vysílačky'],
    ['Stand by', 'Vyčkejte'],
    ['ETA', 'Odhadovaný čas příjezdu'],
    ['Cease fire / Hold fire', 'Zastavte palbu'],
  ];
  // Důležité kódy zvýrazněné v přehledu
  const HOT = ['10-99', '10-32', '10-13', '999', '509', 'Kód-5', '10-80', 'Signal 100'];

  window.MDT = window.MDT || {};
  window.MDT.CODES = [
    { key: 'ten', title: 'Desítkové kódy', items: TEN },
    { key: 'codes', title: 'Kódy', items: CODES },
    { key: 'terms', title: 'Pojmy', items: TERMS },
  ];
  window.MDT.HOT_CODES = HOT;
  // Mirandova práva (poučení podezřelého) – přesně jak je zadané.
  window.MDT.MIRANDA = [
    '0. Máte právo nevypovídat.',
    '1. Cokoliv řeknete, může být u soudu použito proti Vám.',
    '2. Máte právo na advokáta.',
    '3. Pokud si advokáta nemůžete dovolit, bude Vám státem přidělen.',
    '4. Máte právo ho vedle sebe mít počas výslechu.',
    '5. Pokud se rozhodnete vypovídat bez jeho přítomnosti, máte právo kdykoliv přestat vypovídat.',
    '6. Rozuměl jste svým právům?',
  ];
})();
