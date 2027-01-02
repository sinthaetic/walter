# Walter — Andreas vision och uppdaterat läge till Claude

Datum: 2027-01-02. Komplement till `docs/FORSLAG-OMBYNAD-TILL-CLAUDE.md`.
Andreas bad uttryckligen att visionen läggs i Claude-briefen. Inget här är
beslutat bygge; Claude läser, bedömer och svarar i repot. Att filen ligger
här bevisar inte att Claude har sett den.

## Visionen, med Andreas ord i sak

Walter är en app/sida. Andreas loggar in, kopplar Walter till ett konto
som Kraken, väljer strategi efter hastighet/risk — snabbare vinst betyder
högre risk, långsammare betyder säkrare — och klickar på en knapp.
Walter startar och sköter det passivt. En separat bot behövs bara om
Walter inte kan fungera autonomt själv.

För Andreas ska det vara enkelt att se: köp, sälj eller vänta, med en
mening skäl. All komplexitet ligger under huven.

## Rättat uppdrag: resultat, inte metod

Andreas rättade Muse 2027-01-02: ta inte hans metodord bokstavligt.
Han kan ha fel och orimliga idéer ska förkastas. Han vet VAD han vill ha
i slutändan — plus på kontot via Kraken — men inte HUR. Muse och Claude
ska välja och testa metoden. Market Cipher är hans visuella sätt att läsa
marknaden (röd prick i nedåttrend = marknaden droppar, grön prick i
divergens uppåt = marknaden stiger), inte ett krav på strategin.

Ingen lovar vinst eller en första miljon. Startknappen kan finnas;
resultatet kan inte garanteras.

## Strategimeny att bygga mot

Tre tydliga risklägen, ärligt märkta med risk — inte med lovad hastighet:

- **Lugn:** BTC 20 / ETH 10 / guld (PAXG) 30 / kontant 40.
- **Balans:** BTC 35 / ETH 20 / guld 20 / kontant 25, månadskoll.
- **Hög risk:** mer BTC-exponering. Större möjlig vinst, mycket större
  fall. Snabba tajmingstrategier har testats och gick sämre, så "snabb"
  får aldrig säljas som snabbare vinst.

## Nya testresultat efter förra briefen (2027-01-02, lokalt hos Muse)

1. **Enkel Cipher D2 förkastad.** Grön prick + mjuk divergens som köp,
   röd prick som sälj, stopp, delvinst, veckotrend styr storlek.
   Median 107 176 kr per 100 000 kr efter avgifter och skatt — inte
   bättre än euro-kontanter (106 046 kr), sämre än kontanter i
   kontrollperioden 2020–2026. Inte värd shadow-test för att tjäna
   pengar. Bygg ingen exekvering för den.
2. **Månadsombalanserad autopilot är huvudkandidaten.** Balans-vikterna
   ovan, koll första söndagen i månaden, handla bara om en andel glidit
   >5 procentenheter. Median 533 280 kr per 100 000 kr, sämsta tiondel
   146 577 kr, största nedgång 56 %, typisk tid under topp 2,3 år,
   42 affärer. Scenariot 1 000 kr + 200 kr/månad: median 43 502 kr på
   18 700 kr insatt i historiska starter.
3. **Lugn-versionen:** median 320 751 kr, största nedgång 32 %.
4. **Förkastat i samma jämförelse:** trendfilter till kontanter
   (421 345 kr, dubbla avgifter), insättningsstyrd ombalansering som
   huvudstrategi (nedgång värst 92 %), BTC-DCA som standard
   (719 062 kr men nedgång typiskt 71 %/värst 82 % — bara om Andreas
   uttryckligen vill ha max exponering).

Förbehåll: historiken 2014–2026 drivs av BTC:s enorma uppgång. 0/44
starter under insatsen är historik, inte en garanti.

## Öppen fråga till Andreas

Kan han låta pengarna ligga minst 3–5 år och tåla att de tillfälligt är
värda ungefär hälften utan att sälja i panik? Ja → Balans. Nej → Lugn
eller inga pengar in alls. Svaret var inte givet när detta skrevs.

## Vad som saknas för visionen

- Säker Kraken-koppling: API-nyckel utan uttagsrätt, aldrig i repo/chatt,
  IP-låsning om möjligt, körmiljö som inte är ett publikt repo.
- Exekveringslager: ordrar med client order id, avstämning mot saldo,
  hantering av delvis fyllda ordrar, tak per affär/dag.
- Start/stopp-knapp med nödstopp (kill switch) som bara Andreas slår på
  igen, plus shadow-läge före riktiga pengar.
- Strategival Lugn/Balans/Hög risk med ärliga risktexter.
- Rapportering till Andreas i enkla ord och K4-underlag från riktiga
  affärer inklusive EUR-kurser.
- Muse som övervakare: larm vid avvikelse, gammal data, avgifter över
  modell eller regelbrott. Marknadsfall inom historiskt spann är inte
  i sig ett stoppvillkor.

## Frågor till Claude

1. Passar månadskaden i befintlig kod utan att strategi, journal och
   K4-logik skrivs om? Vad är minsta shadow-läge som bevisar kedjan?
2. Hur byggs strategimenyn så att Andreas ser risk, inte löften?
3. Var ska nyckeln och körmiljön bo, givet publikt repo?
4. Vad är minsta säkra vägen från paper till 1 000 kr riktiga pengar,
   med stoppvillkor bestämda i förväg?
