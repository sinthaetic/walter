# Walter — analyser och förslag till Claude

Samlat av Muse 2027-01-02 på Andreas begäran, för Claude att läsa måndag 2027-01-04. Inget här är beslutat av Andreas. Bygg inget förrän han sagt ja till ett konkret steg. Ingen Kraken-nyckel, inga ordrar, inga pengar är aktuella i granskningen.


---

# Walter – granskning inför Kraken-handel med Muse

Datum: 2027-01-02. Repo: `sinthaetic/walter` (main, commit 05c8df6). Endast läsning; inget ändrat i GitHub, ingen Kraken-nyckel kopplad, inga ordrar lagda. Utgångspunkt: Andreas vill att Muse handlar åt honom på Kraken enligt Walters strategier, med stop-loss som kan flyttas och möjlighet att avsluta en trade som bara faller. Planerad start 1 000 kr plus månadspåfyllningar. Skärmbild 2027-01-02 morgon: paper, Andreas −13,5 % (865 kr), Walter autopilot −16,7 %.

Detta är ingen investeringsrådgivning. Rapporten granskar strategi, evidens och genomförande; beslut om risk och nivåer är Andreas.

## Kort omdöme

Walter är en veckovis ombalansering till fasta andelar, inte en trade-strategi med ingångar, utgångar och stop-loss. −16,7 % är inom strategins normala risk enligt dess egen backtest (största nedgång 55 %), inte ett tecken på bugg. Stop-loss är redan testad i repot som "krasch-broms" (`docs/BACKTEST.md` del 6) och förkastades med evidens: mindre nedgångar men ungefär en femtedel mindre pengar i medianen. Det betyder inte att stop är fel för Andreas, men det är ett riskval som kostar avkastning i historiken, inte en gratis förbättring. Före riktiga pengar saknas hela genomförandelagret mot Kraken; roadmapens egna krav (`docs/ROADMAP.md` steg 12) är rätt lista och inget av det är byggt än.

## 1. Vad autopiloten gör, och varför −16,7 % är möjligt

### Reglerna i dag

- Fasta målvikter: BTC 35 %, ETH 20 %, guld (PAXG) 20 %, resten kontant, minst 25 % kontant (`CLAUDE.md`, `fetcher/walter_paper.py: propose_autopilot`, `rebalance_trades`).
- Koll en gång i veckan, söndag (svenskt datum). En tillgång som glidit mer än 5 procentenheter från sin andel handlas hela vägen tillbaka till målet; sälj först, köp sedan med kontanter över golvet. Affärer under 2 % av portföljen görs inte.
- Första affären någonsin får ske vilken dag som helst. Missad söndag tas igen första dagen efter, en gång.
- Månadssparande köps direkt mot andelarna med bara de nya pengarna, inga sälj.
- Lamporna (10 marknadssignaler) och Levels styr ingenting i autopiloten; de visar marknadsläget. Den gamla lamp-strategin finns kvar som `"strategy": "lamps"` men är inte standard.
- Ingen blankning, ingen hävstång, ingen stop-loss, ingen take-profit. Samma kod i Python (`fetcher/walter_paper.py`), JS (`js/engine.js`) och backtest (`backtest/sim.py: autopilot`), med paritetstester (`tests/`).

### Varför −16,7 % trots 25 % kontantgolv

Kontantgolvet är inte ett förlusttak. Det säger bara att högst 75 % är investerat vid handelstillfället. Faller de investerade tillgångarna i snitt 22 % blir portföljen −16,7 % (0,75 × 22 %). Tre mekanismer gör det normalt, inte exceptionellt:

1. **Marknaden.** Skärmbilden visar BTC/USD på Kraken 46 942 den 2 jan. Repots senaste publika cache (`data/cache.json`, 2026-10-22) hade BTC 81 172 USD. Det är ungefär −42 % på drygt två månader. En portfölj med 55 % BTC+ETH ska tappa tvåsiffrigt i ett sådant fall; gulddelen och kontanterna dämpar, de stoppar inte.
2. **Ombalansering köper det som fallit.** När BTC faller under 30 % av portföljen köper söndagskollen mer BTC för att återställa 35 %. Det är strategins kärna (sälj dyrt, köp billigt över cykler), men i ett pågående fall betyder det att exponeringen fylls på hela vägen ned. Walter "avslutar" aldrig en fallande position; han köper den.
3. **Golvet gäller vid affär, inte mellan affärer.** Mellan söndagarna driver vikterna fritt. Kontantandelen stiger faktiskt när tillgångarna faller, men portföljvärdet faller ändå.

Strategi, marknad eller bugg? Allt tyder på strategi + marknad. Backtestens största nedgång för autopiloten är 55 % (`docs/BACKTEST.md` del 3b/4), och kraschtabellen visar −49 % (2018), −25 % (mars 2020) och −37 % (2022) från topp till botten. −16,7 % är en tredjedel av det historiska värsta fallet. Inget i koden eller commit-historiken tyder på datafel: söndagskollarna körs (senaste commit 2026-12-27, "Walter: söndagskoll"), och en affär gjordes 2026-12-06. En reservation: ägarens state är krypterad (`data/state.enc`), så exakt startdatum, insättningar och affärer går inte att verifiera utifrån (se punkt 3). Om procenten räknas på insatt kapital inklusive månadssparande kan tajmingen av insättningar påverka siffran, men storleksordningen stämmer med marknadsfallet.

Andreas −13,5 % mot Walters −16,7 % är alltså inte bevis för att Walter är trasig. Andreas manuella handel (inklusive blankning med släpande stopp i arenan, `js/manual.js`) har andra regler och annan exponering; i ett fall vinner den som är mindre lång.

## 2. Vad backtesten visar

Källa: `docs/BACKTEST.md` (del 3–6, okt–nov 2026), körbar om via `backtest/run.py` m.fl. Metoden är ovanligt ärlig för ett hobbyprojekt.

### Upplägg

- Dag för dag 2014-01-01 till 2026-10-22, start 100 000 kr, beslut genomförs nästa dag till nästa dags pris (ingen look-ahead i utförandet).
- Allt dras av: taker-avgift + 0,2 % slippage per affär, SEK↔EUR-växling 1 % in/ut, SEPA-avgift, svensk skatt (30 % på vinst, genomsnittsmetoden, 70 % förlustavdrag, skattereduktion för underskott). Siffrorna är kronor på banken efter allt sålt och skatt betald (`backtest/costs.py`).
- Grundbörs "Kraken-lik": 0,8 % taker + 0,2 % glidning = 1 % per affär.
- Urval: 11 787 varianter på 2014–2019, kontroll oförändrat på 2020–idag, 44 kvartalsstarter 2014–2024 med median och 10 % sämsta. Varianter med största nedgång över 60 % räknades bort.

### Resultat för autopiloten (fasta 35/20/20, vecka, 5 %-band)

| Mått | Värde |
|---|---|
| 2014–2019 (100 000 kr in) | 1 213 000 kr |
| 2020–idag | 573 000 kr |
| Median 44 starter | 524 000 kr |
| 10 % sämsta starter | 143 000 kr |
| Största nedgång | 55 % |
| Affärer (median) | 64 på upp till 12 år |

Jämförelser, samma kostnader och skatt:

- **Buy-and-hold 35/20/20** (köp en gång, rör aldrig): 1 718 000 kr 2014–2019, 647 000 kr 2020–idag, median 504 000 kr, men största nedgång 92 %. Ombalanseringen köper alltså mindre nedgång för ungefär samma median.
- **Buy-and-hold BTC 100 %**: median 844 000 kr, största nedgång 83 %.
- **Gamla lamp-Walter** (dagliga lägesbyten): 93 000 kr från 2020, median 96 000 kr. Avgifter åt upp vinsten (405 000 kr i avgifter 2014–idag). Det är därför autopiloten finns.
- **Långsam lamp-Walter**: median 539 000 kr, största nedgång 41 %, men föll på parameterkänslighet (avrundning av lampräkningen ändrade medianen från 539 000 till 305 000 kr) och förkastades i del 3b.
- **Vågad (50/25/0/25)**: median 677 000 kr, största nedgång 70 %, 10 % sämsta 136 000 kr (sämre än autopilotens 143 000). Mer krypto gav mer pengar därför att BTC steg ~100×, inte för att signalen är smartare.
- **W-Cipher-signaler, divergens, regelbok, blood**: alla testade i del 5–5e, ingen slog autopiloten efter avgifter och skatt. Blankning på signaler tömde kontot i de flesta starter.

Sharpe redovisas inte i backtesten (den visas i appen först efter 30 dagars paper, `CLAUDE.md`). Det är en lucka om man vill jämföra riskjusterat, men största nedgång och 10 % sämsta starter säger mer för en liten sparare.

### Metodproblem, ärligt redovisade i dokumentet och bekräftade här

- **En enda regim.** 2014–2026 är en historisk kryptouppgång (BTC ca 750 → 81 000 USD). Alla bra kandidater landar runt 1,4× pengarna för de 10 % sämsta starterna; det är historik, inte förväntan.
- **Urvalsbias kvarstår.** Den rekommenderade varianten valdes med båda perioderna synliga; ren inställningsperiod gav en variant som gjorde 346 000 kr från 2020 i stället för 480 000. Dokumentet säger det rakt ut.
- **Överanpassning undveks delvis** genom platåtest (grannparametrar inom 15 %) för den fasta mixen: dag/vecka/månad × band 2/5/10 % gav median 452 000–578 000 kr. Taken är ingen platå; mer BTC var alltid bättre i historiken.
- **Data är gratis och ofullständig.** Lampor saknades tidigt (7–9 av 10, KPI aldrig), guld före 2019 är termin (GC=F) inte PAXG, ETH finns från aug 2015. Survivorship: tillgångarna valdes i efterhand; de kryptovalutor som dog 2014–2026 är inte med, men BTC/ETH/PAXG är inte ett urval av vinnare på samma sätt som en altcoin-korg hade varit.
- **Utförande förenklat.** Nästa dags pris, fast 0,2 % slippage, inga börsavbrott, inga delvisa fyllningar, valutavinster på EUR beskattas inte, skattereduktion antar annan skatt att dra av mot.
- **Startdatum spelar stor roll.** Starter från 2018 och senare: median ~202 000 kr för fasta mixen; sämsta start 107 000 kr. Den som började vid en topp fick en helt annan resa.

Slutsats om evidensen: backtesten stöder att veckovis ombalansering till fasta vikter är en rimlig, billig och robust regel jämfört med tajming, och att nedgångar på 40–55 % ingår i priset. Den stöder inte någon förväntan om framtida avkastning.

## 3. Paper-perioden: vad som går att veta

- Ägarens journal, portfölj och insättningar ligger krypterade (`data/state.enc`, `data/owner.enc`); okrypterad state publiceras aldrig (`CLAUDE.md`). Innehållet gissas inte här.
- Commit-historiken visar att autopiloten kör: söndagskollar 2026-11-29, 12-13, 12-20, 12-27 och en affär 2026-12-06. Autopiloten infördes 2026-10-23 (`docs/ROADMAP.md` steg 10).
- Publika `data/cache.json` är gammal (2026-10-22) i repot; färsk marknadsdata publiceras till sidan, inte nödvändigtvis till repot varje dag.
- Skärmbilden 2027-01-02 är alltså bästa källan för paper-läget: Walter −16,7 %, Andreas −13,5 % (865 kr, vilket antyder start runt 1 000 kr för arenan). Walters startkapital och eventuella insättningar syns inte.
- Öppen fråga i roadmapen: gamla okrypterade versioner av `state.json` ligger i det publika repots historik. Det är en integritetsfråga, inte en handelsfråga, men bör avgöras innan repot kopplas till riktiga pengar och nycklar.

## 4. Stop-loss-frågan

Andreas önskemål: Muse sätter stop-loss, flyttar den vid behov och avslutar en trade som bara faller. Mekaniskt finns fyra olika saker som kallas stop, och de beter sig olika på en veckovis ombalansering:

1. **Fast stop per tillgång** (sälj BTC om den faller X % från köp eller topp). Det är exakt "krasch-bromsen" i `docs/BACKTEST.md` del 6: sälj till kontant vid −15/20/25/30/40 % från högsta stängning sedan senaste affär, köp tillbaka när priset stänger över 50/100/200-dagarssnittet. Bästa platån (25 %/50 dagar): största nedgång 44 % i stället för 55 %, men median 411 000 kr i stället för 524 000 (−22 %), affärer 108 i stället för 64, avgifter mer än dubbla. I mars 2020 sålde bromsen nära botten och återhämtningen tog 169 dagar i stället för 71. Beslutet i repot: nej.
2. **Trailing stop per tillgång** (stop följer toppen uppåt). Samma whipsaw-problem, värre i sidledsmarknad: varje vanlig dipp på 25 % (BTC gör det flera gånger om året i uppgång) triggar försäljning, och återinträdet sker högre. Trailing stop skyddar vinst på en enskild trade; autopiloten har inga enskilda trades, den har vikter. En trailing stop på BTC-delen är i praktiken en regel som säljer BTC efter fall och köper tillbaka efter uppgång, alltså motsatsen till ombalanseringens köp-billigt.
3. **Portföljstop** (sälj allt till kontant vid −X % från portföljtoppen, återinträde vid regel Y). Renare att resonera om, men återinträdesregeln är hela problemet: utan den låser stoppet förlusten permanent och missar återhämtningen; med den (t.ex. över glidande snitt) får man samma fördröjning som bromsen visade 2020. Portföljstop är inte testad i repot.
4. **Nödjustering mellan söndagar** (handla direkt om en vikt glidit >10–20 pp). Testad i del 6: ingen skillnad alls. Vikter glider sällan så mycket på en vecka, och söndagen kommer ändå strax efter.

Gemensamt: stop flyttar förlust från "orealiserad nedgång som kan återhämta sig" till "realiserad förlust plus återinträdesrisk plus avgifter plus skattehändelse". Den minskar största nedgången i långa björnmarknader (2018, 2022 i testet) och kostar i snabba krascher och sidledsmarknad. Att Muse flyttar stop "om det behövs" är diskretionär tajming; repots egna tester av diskretionära signaler (del 5–5e) visar att de förlorade mot den fasta regeln efter kostnader. Om stop införs ska den vara en fast, i förväg skriven regel, inte en bedömning i stunden.

Vad som måste backtestas innan någon stop blir regel, med samma metod som del 6 (val på 2014–2019, kontroll 2020–idag, 44 starter, avgifter och skatt):

- Exakt trigger (från topp, från köp, från portföljtopp), exakt återinträde, och vad som händer med månadssparande under stop.
- Platåtest: grannvärden ska ge liknande resultat, annars är det tur.
- Jämförelse på 10 % sämsta starter och största nedgång, inte bara median.
- Samspel med ombalanseringen: om stop säljer BTC på onsdag, köper söndagskollen tillbaka den då? Utan spärr motverkar reglerna varandra.

Alternativen Andreas kan besluta om, utan rekommendation: (a) behåll autopiloten som den är och acceptera 40–55 % nedgångar som priset; (b) sänk risken via vikterna (mer kontant/guld) i stället för stop, vilket är den ärliga riskspaken enligt del 5b; (c) inför en testad krasch-broms och acceptera lägre median för mindre nedgång; (d) portföljstop med skriven återinträdesregel, backtestad först. Alla fyra är riskval, inget är gratis.

## 5. Kraken-genomförande

Verifierat från officiella Kraken-källor 2027-01-02 där annat inte anges:

- **Par.** Kraken Pro har inga SEK-par i sin marknadslista; fiat-kolumnerna är USD, EUR, GBP, AUD, CAD, JPY, CHF (Kraken Support, "Markets Available on Kraken Pro", uppdaterad 2026-11-23). BTC/EUR finns. Repots egen börslista (`js/exchanges.js`, kontrollerad 2026-10-23 mot Krakens AssetPairs) anger XBTEUR, ETHEUR och PAXGEUR. ETH/EUR och PAXG/EUR bör verifieras på nytt i API:t före bygge, eftersom par kan tas bort. Praktiskt betyder det: SEK växlas till EUR i banken, SEPA till Kraken, handel i EUR, kontantdelen är EUR. Valutarisk EUR/SEK tillkommer på hela portföljen inklusive kontanterna.
- **Avgifter.** Kraken Pro spot, lägsta nivån: maker 0,40 %, taker 0,80 % (Kraken Support, avgiftstabell uppdaterad 2026-10-30). Det matchar backtestens antagande 0,8 % taker. Limitordrar som blir maker halverar avgiften men riskerar att inte fyllas; för veckovis ombalansering är det en designfråga, inte en självklarhet. Instant Buy i appen (1 % plus spread) ska inte användas.
- **Minimibelopp.** Trade-minimum per basvaluta: BTC 0,00006, ETH 0,002 (Kraken Support, minimumsidan; sidan varnar att värden kan ändras utan förvarning och att inloggat läge visar aktuella). Kostnadsminimum för EUR-par: 0,45 EUR. PAXG-minimum gick inte att verifiera från officiell sida i den här granskningen; det måste läsas från AssetPairs/orderformuläret före bygge. Med 1 000 kr (≈90 EUR) är målen ungefär BTC 350 kr, ETH 200 kr, PAXG 200 kr, kontant 250 kr. Minimibeloppen är inte blockerande för startköp, men ombalanseringsaffärer på 2 % av portföljen är ~20 kr, och avgiften 1 % per affär plus växling gör små affärer dyra i procent. Månadspåfyllningar bör samlas eller köpas direkt mot vikterna som i paper-regeln.
- **Ordertyper.** Kraken API stöder spot: market, limit, stop-loss, stop-loss-limit, take-profit, take-profit-limit, trailing-stop, trailing-stop-limit (Kraken Developers, Add Order). Stop/trailing hålls alltså av börsen och fungerar även om Muse eller datorn är nere. Obs: conditional close orders avvecklas 2027-02-01 enligt samma dokumentation; bygg inte på dem.
- **API-behörigheter.** Algoritmisk spotthandel kräver Query Funds, Query Open Orders & Trades, Create & Modify Orders, Cancel/Close Orders. Withdraw Funds ska vara av, liksom Deposit och Earn. IP-låsning rekommenderas av Kraken. Nyckeln skapas av Andreas och läggs som secret av honom själv; den ska aldrig finnas i repot, chatten eller dashboarden (`audit_log.md` säger samma).
- **Idempotens och avstämning.** Varje order behöver ett eget client order id kopplat till beslutet (datum + tillgång + riktning), så en omkörd söndagskoll inte dubblerar affärer. Efter varje order: läs tillbaka saldo och öppna ordrar från Kraken och jämför med journalen; avvikelse stoppar vidare handel. Delvis fyllda limitordrar måste hanteras explicit.
- **Kill switch och kretsbrytare.** Roadmapens krav (`docs/ROADMAP.md` steg 12) är rätt: nödstoppsfil/knapp som bara Andreas slår på igen, ingen order vid prisrörelse över 10 % senaste timmen eller gammalt pris, stopp efter 3 misslyckade ordrar, tak per affär och per dag i kod.
- **Loggning.** Varje beslut, order, fyllning, avgift och saldo loggas med tidsstämpel och sparas så K4-underlaget (`fetcher/walter_k4.py`) kan byggas från riktiga affärer, inte paper. Skatt räknas i SEK vid varje försäljning; EUR-salden gör valutakursen vid affärstillfället till en del av underlaget.
- **Overifierat.** PAXG/EUR likviditet och spread vid små belopp, PAXG trade-minimum, SEPA-avgift och växlingens verkliga kostnad i Andreas bank, om Kraken-kontot är verifierat för EUR-insättning, och om GitHub Actions (där paper-autopiloten kör) är en lämplig körmiljö för en handelsnyckel. Det sista är en säkerhetsfråga: nyckeln som secret i ett publikt repo kräver att Actions-miljön och workflow-filerna granskas hårt; alternativet är en liten egen körmiljö med fast IP för IP-låsning.

## 6. Blockerare före riktiga pengar, rangordnade

1. **Beslut om risknivån.** −16,7 % är normalt för strategin; 40–55 % nedgångar ingår. Om det inte är acceptabelt ska vikterna ändras eller idén läggas ned innan något byggs. Ingen stop-regel ändrar den grundfrågan.
2. **Stop-frågan avgjord med evidens.** Antingen ingen stop (nuvarande regel), eller en skriven stop-regel som backtestats enligt punkt 4. Diskretionär stop-flytt av Muse är det sämsta alternativet enligt repots egna tester.
3. **Genomförandelager byggt och testat utan pengar:** Kraken-klient med client order id, avstämning mot saldo, kill switch, kretsbrytare, tak per affär/dag, loggning till K4. Inget av detta finns i repot i dag; `fetcher/walter_auto.py` kör paper.
4. **Nyckelhantering och körmiljö.** Var nyckeln bor, IP-låsning, vem som kan ändra workflow-koden som använder den. Publikt repo plus handelsnyckel är kombinationen som måste tänkas igenom.
5. **EUR-flödet verifierat:** bankväxlingens kostnad, SEPA-tid, Kraken-kontots verifieringsnivå, PAXG/EUR-par och minimum kontrollerade i API:t.
6. **Integritet:** gamla okrypterade state-versioner i repohistoriken (roadmapens öppna fråga) avgjord innan riktiga belopp kopplas till repot.
7. **Skatteunderlag från riktiga affärer** testat mot K4-koden, inklusive EUR-kurser.

### Testprotokoll

1. **Shadow-läge (minst 4 söndagar):** samma kod räknar förslag mot Krakens riktiga priser och ett simulerat saldo, lägger inga ordrar, loggar vad den skulle gjort inklusive avgifter. Jämför mot paper-Walter; avvikelser förklaras.
2. **Testläge mot Kraken:** nyckel med bara läsbehörighet först; verifiera saldo, par, minimum och avgifter via API. Sedan handelsnyckel utan uttag, men med kill switch på, och kör en manuell minsta-order för att bevisa hela kedjan inklusive avstämning och logg.
3. **Liten summa:** 1 000 kr enligt plan, månadspåfyllning pausad tills första ombalanseringen gått igenom felfritt. Varje söndag rapporterar Muse beslut, ordrar, fyllningar, avgifter och saldoavstämning till Andreas.
4. **Stoppvillkor för experimentet, bestämda i förväg:** stoppa och utvärdera om (a) en order avviker från förslaget, (b) avstämningen mot Kraken inte stämmer, (c) avgifterna överstiger modellen med mer än överenskommen marginal, eller (d) nedgången passerar den nivå Andreas i förväg sagt att han inte accepterar. Marknadsnedgång i sig är inte ett stoppvillkor om den ligger inom strategins historiska spann; annars testar man bara sin egen nervositet.
5. **Utvärdering efter fast tid** (t.ex. 6 månader eller 26 söndagskollar): jämför mot paper-Walter och mot att ha behållit kontanterna, efter avgifter. Först därefter beslut om större belopp.

## Sammanfattning

- Viktigaste fynd: Walter är en disciplinerad ombalanseringsmaskin vars egen backtest redan testat och förkastat stop-loss som krasch-broms, tajming-signaler och blankning. Evidensen i repot är bättre än strategins rykte i ett fallande marknadsläge.
- −16,7 % ser ut som strategins normala risk i ett BTC-fall på ~42 %, inte som ett fel. Kontantgolvet begränsar exponeringen till 75 %, det begränsar inte förlusten till något tak.
- Nästa konkreta steg: Andreas beslutar riskfrågan först (acceptera nedgångsspannet, sänk vikterna, eller beställ backtest av en skriven stop-regel). Därefter byggs genomförandelagret i shadow-läge. Inga pengar behöver sättas in för något av de stegen.

Källor: `sinthaetic/walter` CLAUDE.md, docs/BACKTEST.md, docs/ROADMAP.md, audit_log.md, fetcher/walter_paper.py, js/engine.js, js/exchanges.js, backtest/costs.py, data/cache.json, commit-historik till 2026-12-27. Kraken: support.kraken.com (avgifter, minimum, marknader), docs.kraken.com (Add Order, API-behörigheter), kontrollerat 2027-01-02.


---

# W-Cipher mot Market Cipher-metoden – granskning

Datum: 2027-01-02. Repo: `sinthaetic/walter` (main). Endast läsning i GitHub; inget ändrat, ingen Kraken-nyckel kopplad, inga ordrar.

Detta är ingen investeringsrådgivning och ingen rekommendation att handla. Rapporten granskar implementation, offentligt kända komponenter och backtestets rättvisa.

## Kort omdöme

W-Cipher är inte en slarvig kopia. Kärnan – WaveTrend med 9/12/3, pengaflöde från ljuskroppen över 60 staplar, RSI, Stoch RSI, divergenser och EMA-band – ligger nära den offentliga VuManChu Cipher B-traditionen som W-Cipher själv säger sig vara inspirerad av (`js/wcipher.js`, `tradingview/w-cipher.pine`). Claude byggde alltså i stort sett rätt oscillator.

Problemet ligger på tre andra ställen:

1. **Signalerna är förenklade där det spelar roll.** Guldsignalen saknar divergenskravet, divergenserna räknas bara på vågen med hårda grindar som nästan aldrig ger köpdivergens, och Cipher A-signalerna är reducerade till två EMA-korsningar plus blod.
2. **Market Cipher som metod är mer än oscillatorn.** Officiellt beskrivs den som ett system med momentumvågor, pengaflöde, RSI-alignment, stöd/motstånd, marknadsstruktur och flera tidsramar. W-Cipher har ingen SR, ingen DBSI, ingen multi-timeframe-logik och ingen regel för ingång, utgång, stop eller positionsstorlek.
3. **Backtesten testade signaler som mekaniska regler, inte Andreas öga.** Den var rättvis mot frågan ”tjänar de här prickarna pengar som regler efter avgifter och skatt?” och svaret var nej i alla varianter. Den var inte ett test av diskretionär Market Cipher-handel med stöd/motstånd, delvinster och signalurval – för det har aldrig skrivits som exakta regler.

## 1. Vad W-Cipher räknar i dag

Källa: `js/wcipher.js` (samma parametrar i `tradingview/w-cipher.pine` och `tradingview/w-cipher-a.pine`). Sidan hämtar ljus från Binance/Coinbase/Kraken/Bybit/OKX i 15m/1h/4h/1D/1W (`js/cipher-chart.js`, `js/cipher-app.js`); standard är BTC/USDT 1D på Binance.

### Cipher B-delen

- **Vågen (WaveTrend):** typiskt pris hlc3, ESA = EMA9, avvikelse = EMA9 av |hlc3 − ESA|, CI = (hlc3 − ESA)/(0,015 × avvikelse), WT1 = EMA12(CI), WT2 = SMA3(WT1). Parametrar `chan 9, avg 12, ma 3`.
- **VWAP-vågen:** `wt1 − wt2`, alltså gapet mellan vågorna. Det är inte pris-VWAP med volym, trots namnet.
- **Pengaflöde:** SMA60 av ((close − open)/(high − low) × 150) − 2,5. Alltså ljuskroppens riktning och storlek, utan volym. Parametrar `mfiLen 60, mfiMult 150, mfiY 2.5`.
- **RSI:** 14 perioder på close, Wilder-utjämning via RMA. Används i signalerna bara för guldsignalen (RSI < 30); i Pine-versionen ritas ingen RSI-linje.
- **Stoch RSI:** stochastisk på RSI14 över 14, K = SMA3, D = SMA3(K). Räknas på vanlig RSI, inte log-pris.
- **Heikin-Ashi** räknas för visning; vågen räknas på vanliga ljus hlc3.
- **Warmup:** första 60 staplarna ger inga signaler.

Signaler (`KINDS` i `js/wcipher.js`):

| Signal | Regel exakt |
|---|---|
| Köp | WT1 korsar upp genom WT2 och WT2 ≤ −60 |
| Sälj | WT1 korsar ned genom WT2 och WT2 ≥ +60 |
| Guld | Kors upp, WT2 ≤ −75 och RSI < 30 |
| Liten upp/ned | Korsning utanför zonerna |
| Divergens upp | Vågbotten (fraktal, 2 staplar fördröjning) högre än förra bottnen, priset lägre botten, WT2 ≤ −65 |
| Divergens ned | Vågtopp lägre än förra toppen, priset högre topp, WT2 ≥ +45 |
| Trend upp/ned | EMA11 korsar EMA34 |
| Blod | Vågen korsar ned, WT2 > 0 och EMA5 korsar ned genom EMA11 |

Divergenserna jämförs bara mot närmast föregående fraktal på vågen, och bara på vågen – inte på RSI eller Stoch RSI.

### Cipher A-delen

- **Trendband:** åtta EMA på close: 5, 11, 15, 18, 21, 24, 28, 34 (`ribbon` i `js/wcipher.js`).
- Signalerna är bara trendkorsningen EMA11/EMA34 och blod (ovan). Inga andra symboler eller villkor.

## 2. Vad Market Cipher B offentligt består av

Market Cipher är en betald, stängd TradingView-produkt. Exakt formel och parametrar är proprietära och går inte att verifiera lagligt utifrån. Det som går att säga kommer från officiell marknadsföring/dokumentation och offentliga beskrivningar av komponenterna, plus de öppna indikatorer den bygger på.

### Dokumenterat/offentligt känt

- Officiellt beskrivs Market Cipher som ett system som kombinerar **Money Flow, Momentum Waves, RSI Alignment, Support and Resistance Levels och Market Structure**, med en ”Basic Strategy” där pengaflöde vänder, RSI-linjer alignar, momentumvågor bygger åt samma håll, stöd/motstånd bekräftar och flera tidsramar alignar. Källa: https://marketciphertrading.com/unlocking-the-power-of-market-ciphers-indicators/
- Officiella tutorials beskriver bland annat Blue Wave-strategin (tre vågor och zero-line gap), extrema förhållanden vid ±60, och scalping med trendbekräftelse på högre tidsram och köp på lägre när vågorna dippar under −60 och rött pengaflöde försvagas. Källa: https://marketciphertrading.com/tutorial-videos/
- Suiten har fyra huvudindikatorer: Cipher A (trend/EMA-band i prisgrafen), Cipher B (momentum-oscillator), Cipher SR (stöd/motstånd) och Cipher DBSI (köp-/säljtryck i siffror). Offentlig sammanfattning: https://ebele.musenzi.be/en/blog/market-cipher-guide
- Cipher B beskrivs offentligt som fem algoritmer i en panel: momentumvågor (WT1/WT2), VWAP momentum wave, money flow wave, RSI och stochastics. Källa: https://tradelogic.pro/blog/market-cipher-b-complete-guide.html

### Allmänt kända öppna byggstenar

- **WaveTrend** är LazyBears öppna oscillator: hlc3, EMA-kanal, normalisering med 0,015, WT1 och WT2 som SMA av WT1. LazyBears standard är 10/21/4 med nivåer ±53/±60. Källor: https://chartlabs.co/indicators/WaveTrend och https://taughttotrade.com/wavetrend
- Den offentliga VuManChu Cipher B-traditionen (community-byggd, öppen) använder snabbare vågparametrar 9/12/3, pengaflöde från ljuskroppen över 60 staplar, Stoch RSI, divergenser och guldprick vid djup botten med divergens och RSI under 30. Källa: https://crodl.com/blog/cipher-b-indicator
- **RSI, Stoch RSI, EMA-band** är standardindikatorer med kända formler.
- **VWAP** i Cipher-sammanhang är offentligt beskrivet som gapet mellan vågorna, inte traditionell volymviktad pris-VWAP. Källa: https://www.tradingview.com/script/gPXOuxXZ-Zookoff-Zookonacci-Cipher-B-Divergences

### Okänt/proprietärt

- Exakta parametrar, utjämningar och signalvillkor i Market Cipher A/B/SR/DBSI.
- Exakt hur grön prick, divergenser och symboler i Cipher A definieras i originalet.
- Om originalets pengaflöde använder volym eller bara ljuskropp, och med vilken formel.
- Det finns ingen offentlig, granskad backtest från tillverkaren med avgifter, skatt och fullständigt urval.

## 3. Jämförelse

| Komponent | W-Cipher | Market Cipher offentligt | Skillnad för signalerna |
|---|---|---|---|
| Momentumvågor | WaveTrend 9/12/3 på hlc3 | Momentum Waves, ±60 extrema zoner | Liten. Parametrarna matchar VuManChu-traditionen; originalets exakta värden okända. |
| VWAP-våg | wt1 − wt2 | VWAP Momentum Wave | Liten till medel. Samma idé offentligt; exakt formel okänd. |
| Pengaflöde | Ljuskropp SMA60 ×150 −2,5, ingen volym | Money Flow Wave | Medel. Formen matchar VuManChu; om originalet väger volym skiljer sig ytan, särskilt på Kraken-par med annan volym. |
| RSI | RSI14, bara guldkrav, ingen linje i Pine | RSI Alignment, RSI-linjer i panelen | Medel. W-Cipher kan inte visa RSI-alignment eller RSI-divergens. |
| Stoch RSI | 14/3/3 på vanlig RSI | Stochastics i panelen | Liten till medel. VuManChu-traditionen använder log-pris som standard; W-Cipher gör det inte. |
| Schaff Trend Cycle | Saknas | Finns i VuManChu-traditionen, av som standard | Liten om den är av; okänt för originalet. |
| Köp/sälj-prickar | Korsning i zon ±60 | Grön/röd prick vid extrem korsning | Liten. Samma grundregel. |
| Guldprick | Kors upp under −75 + RSI < 30 | Finns inte i officiella MCB enligt offentliga guider; VuManChu-guld kräver divergens + djup botten + RSI < 30 | **Stor.** W-Ciphers guld är lättare att trigga och betyder mindre. Det är en VuManChu-signal, inte en Market Cipher-signal. |
| Divergenser | Bara vågen, fraktal mot förra topp/botten, grindar +45/−65 | Divergenser centrala; VuManChu har även RSI/Stoch-divergens | **Stor.** W-Ciphers köpdivergens slog till 0 gånger på vecka och 2 gånger på dag sedan 2011 i repots test. Ögat ser fler divergenser än regeln. |
| Cipher A-band | EMA 5/11/15/18/21/24/28/34 | EMA ribbon, trendstyrka | Liten. Exakta längder i originalet okända. |
| Cipher A-symboler | Trendkorsning + blod | Flera symboler/varningar offentligt beskrivna | **Stor.** W-Cipher saknar de flesta A-signalerna och deras villkor mot B. |
| Cipher SR | Saknas helt | Stöd/motstånd är en av fyra huvudindikatorer | **Stor för metoden.** Ingångar vid nivåer går inte att efterlikna. |
| Cipher DBSI | Saknas helt | Köp-/säljtryck, buy/sell dots | **Stor för metoden.** |
| Multi-timeframe | En tidsram i taget, ingen alignment-logik | Alignment över tidsramar är en del av Basic Strategy | **Stor för metoden.** |
| Anchor + trigger / double dip | Inte i indikatorn; testades i backtest del 5c/5e | Officiell terminologi i MCB-guider | Medel till stor. Kräver tillståndslogik, inte bara korsningar. |
| Ingång/utgång/stop/storlek | Finns inte | Basic Strategy + riskhantering i tutorials | **Avgörande.** W-Cipher är en indikator, inte en handelsmetod. |

## 4. Vad backtesten testade (del 5–5e)

Källa: `docs/BACKTEST.md` del 5, 5b, 5c, 5d, 5e. Samma motor, avgifter och svensk skatt som autopiloten. Signal på en stapel handlas på nästa stapels öppning.

- **Del 5 (W-Cipher som regler):** BTC/USD Bitstamp, dag och 4h, från 2011, standardinställningar. Fyra förbestämda varianter: bas (köp kop/guld, sälj salj/blod), stora, kop+salj, blod ut. Bara köp spot med 1 % per affär, eller köp+blanka terminer 1× med 0,1 % avgift och finansiering. Val 2014–2019, kontroll 2020–, 44 starter.
  - Bästa bara-köp (dag, blod ut): median 590 000 kr per 100 000, största nedgång 78 %, mot autopilotens 524 000 och 55 %. Den ligger lång 84 % av tiden, alltså i praktiken köp-och-behåll med få utgångar.
  - Bas/stora/kop+salj på dag: 63 000 kr 2014–2019, 125 000–137 000 från 2020. Även utan avgifter bara 110 000–147 000 på 12 år.
  - 4h var sämre: bas 29 000/28 000 kr, 18 rundor per år, träff 46 %.
  - Blankning tömde kontot i 40 av 44 starter för basvarianterna.
- **Del 5b (divergens-regeln):** köp på vågbottnar uppåt, sälj/blanka på toppar nedåt, vecka/dag/4h. Bara köp gav median 69 000–113 000 kr; blankning tömde kontot i 41–43 av 44 starter. Köpdivergensen triggade nästan aldrig med W-Ciphers grindar.
- **Del 5c (regelboken från guider):** trendfilter, stop-loss under botten/över toppen, ankare+trigger. Dag köp+blanka: median 100 000 kr, största fall 64 %, kontot tömdes aldrig. 4h köp+blanka: 82 000 kr. Autopiloten 524 000. Stopp och trendfilter räddade kontot men skapade ingen fördel.
- **Del 5d (pengaflödes-regeln):** köp grön prick i uppåttrend när pengaflödet är rött men stiger, sälj när det blir grönt. Median 83 000 kr dag, 66 000 kr 4h.
- **Del 5e (Blood in the Water):** våg under −75, köp andra/tredje gröna pricken, stopp under botten, sälj vid nollinjen. Median 91 000 kr dag, träff 33 %, 4h 44 000 kr.

### Var testet rättvist?

Mot den mekaniska frågan: ja. Reglerna bestämdes i förväg, nästa-stapel-utförande, avgifter, slippage, skatt, 44 starter och kontrollperiod. Det är ett ovanligt ärligt upplägg.

Mot Andreas metod: delvis nej. Testet saknade stöd/motstånd (SR), DBSI, multi-timeframe-alignment, delvinster, volymfilter och det diskretionära urvalet av signaler. Del 5c–5e lade till trendfilter, stopp, ankare+trigger och pengaflöde, men fortfarande utan SR/DBSI och öga. Så testet bevisar att prickarna som ensamma regler inte tjänar pengar efter kostnader. Det bevisar inte att en skicklig diskretionär handlare med hela sviten förlorar – men det finns heller ingen offentlig evidens för att den vinner, och diskretion går inte att delegera till Muse utan att skrivas som regler.

En rättviseinvändning till W-Ciphers nackdel: divergensgrindarna är så hårda att köpdivergens nästan aldrig existerar i testet. Om Andreas metod bygger på divergenser han ser, testades en fattigare version av den. Det ändrar dock inte huvudresultatet, eftersom även varianterna utan divergenskrav förlorade.

## 5. Bedömning

Problemet är i första hand att **metoden aldrig skrivits som exakta regler**, i andra hand implementationens förenklingar, och först i tredje hand metoden själv – som är oprövad i offentlig, granskad form.

- Implementationen är tillräckligt nära VuManChu-kärnan för att signalerna ska likna det Andreas tittar på. Att bygga om oscillatorn perfekt skulle inte ändra backtestets slutsats, eftersom även guide-regelboken med trendfilter och stopp slutade runt insatsen.
- Förenklingarna som betyder något är guld utan divergens, divergens bara på vågen med hårda grindar, avsaknad av RSI-linje/divergens, och Cipher A reducerad till två korsningar. De gör W-Cipher till ett sämre läsverktyg än sviten, men inte till en annan oscillator.
- Det som saknas helt är handelsmetoden runt indikatorn: SR-nivåer, DBSI, tidsramsalignment, ingång, utgång, stop, delvinst, positionsstorlek och marknad (spot long-only på Kraken eller terminer med blankning, som enligt repot troligen inte finns för privatpersoner hos MiCA-börserna).

För att göra metoden testbar måste Andreas bestämma, i förväg och exakt:

1. Marknad och instrument: t.ex. BTC/EUR spot på Kraken, bara long, eller terminer med short.
2. Tidsramar: signal-tidsram och trend-tidsram, t.ex. 4h signal med dagstrend.
3. Ingång: exakt vilka villkor samtidigt (prick, zon, pengaflöde, divergens, trend, nivå).
4. Utgång: motsatt signal, nollinje, take-profit i procent eller R, delvinster.
5. Stop: under botten, fast procent eller trailing, och om den får flyttas och exakt hur.
6. Positionsstorlek: fast andel eller risk per affär, max samtidiga positioner, hävstång eller ingen.
7. När man står utanför: trendfilter, nyheter, för stor spread, för liten volym.

## 6. Konkret lagligt nästa steg

Två vägar, båda lagliga och utan proprietär kod:

**Väg A – skriv Andreas regler exakt och backtesta dem.** Andreas beskriver en setup i taget med villkoren ovan. Muse skriver den som regel i backtest-motorn, bestämd innan körning, med avgifter/skatt och 44 starter som förut. Det testar Andreas metod, inte en gissad kopia. Det är den enda vägen som kan ge ett svar Andreas litar på.

**Väg B – bygg om W-Cipher som läsverktyg från öppna formler.** Lägg till RSI-linje och RSI/Stoch-divergens, guld med divergenskrav, mjukare divergensgrindar som dokumenterade parametrar, och fler Cipher A-symboler med öppna villkor. Det gör grafen bättre att läsa, men skapar fortfarande ingen handelsmetod och ändrar inte evidensen.

Rekommenderad ordning utan investeringsråd: väg A först, en enda setup, paper/shadow framåt i tiden om backtesten inte direkt förkastar den. Inga riktiga pengar förrän en regel överlevt både historiktest och framåtriktad paper-period med i förväg bestämda stoppvillkor för experimentet.

## Källor

- Repo: `js/wcipher.js`, `js/cipher-app.js`, `js/cipher-chart.js`, `tradingview/w-cipher.pine`, `tradingview/w-cipher-a.pine`, `tradingview/README.md`, `docs/BACKTEST.md` del 5–5e, `CLAUDE.md`.
- Market Cipher officiellt: https://marketciphertrading.com/unlocking-the-power-of-market-ciphers-indicators/ och https://marketciphertrading.com/tutorial-videos/
- Offentliga beskrivningar: https://tradelogic.pro/blog/market-cipher-b-complete-guide.html , https://ebele.musenzi.be/en/blog/market-cipher-guide , https://crodl.com/blog/cipher-b-indicator
- Öppna byggstenar: https://chartlabs.co/indicators/WaveTrend , https://taughttotrade.com/wavetrend , https://www.tradingview.com/script/gPXOuxXZ-Zookoff-Zookonacci-Cipher-B-Divergences


---

# Market Cipher-setups för Andreas — formulerade, förbestämda och backtestade

Datum: 2027-01-02. Inget ändrat i GitHub, ingen Kraken-nyckel, inga ordrar, inga pengar insatta.
Detta är ingen personlig investeringsrådgivning och ingen rekommendation att handla. Det är evidens och risk; beslutet är Andreas.

## Kort svar

Andreas har rätt: han ska inte behöva leverera exakta regler själv. Här är tre setups formulerade åt honom i Market Cipher-anda, skrivna i förväg (`SETUPS-forbestamda.md`), implementerade med öppna formler och körda med repots kostnader och svensk skatt.

**Alla tre förlorar mot autopiloten efter kostnader. Rakt ut.** Bästa setupen (C) gör median 120 588 kr per 100 000 kr över 44 starter, mot autopilotens 524 000 kr och 838 988 kr för att bara köpa och behålla BTC. C är alltså knappt bättre än kontanter i median, och sämsta tiondelen slutar under insatsen. Ingen setup har evidens för att tjäna pengar. Om någon ska paper-testas framåt för att lära, är det C — men med förväntan satt därefter, inte som pengamaskin.

## Setupsen i klartext

Gemensamt: BTC/EUR spot, bara long, max en position, ingen hävstång, ingen blankning (Kraken spot). Signal vid stängning handlas på nästa stapels öppning. Månadspåfyllning läggs som kontanter och investeras först vid nästa ingång; historiktestet kör 100 000 kr utan påfyllning, som repot. Indikatorer är W-Ciphers öppna formler: WaveTrend 9/12/3, pengaflöde SMA60, RSI14, EMA-band. Inga proprietära formler.

**A. Trend-dipp (dag).** Köp när vågen korsar upp ur djup zon (WT2 ≤ −60), trendbandet pekar upp (EMA11 > EMA34), pengaflödet vänder upp och RSI < 55. Storlek 50 % av portföljen. Stopp 8 % under ingång, trailing 15 % under högsta stängning efter +8 %. Ut på sälj/blod-signal eller stopp.
*Utfallet:* noll ingångar 2011–2026. På dagstidsram inträffar aldrig samtidigt djup dipp och uppåtband (0 av 75 köpsignaler). Pengarna satt i EUR-kontanter hela tiden; plusresultatet är växelkurs, inte trading. Designfel: trend och dipp på samma tidsram tar ut varandra.

**A2. Trend-dipp, rätt tidsramar (ny hypotes, märkt som sådan).** Samma idé men signal på 4 timmar och trendfilter på dag, så som metoden dokumenteras. Formulerad efter att A visat sig tom, före sin egen körning — urvalsbias finns och redovisas.
*Utfallet:* median 76 819 kr, alla 44 starter under insatsen. Avgifter åt upp den: median 49 083 kr i avgifter per 100 000 kr start.

**B. Ankare + trigger (4 timmar, dagstrend).** En köpsignal i djup zon är ankaret. Köp vid nästa uppåtkorsning inom 30 staplar med högre vågbotten, stigande pengaflöde och RSI, dagstrend upp; divergens upp räknas också som trigger. Storlek: risk 2 % av portföljen till stoppet, högst 50 % i position. Stopp under lägsta pris sedan ankaret, trailing 12 % efter +10 %. Ut på sälj/blod eller stopp.
*Utfallet:* median 82 179 kr, alla 44 starter under insatsen, träff 34 % i kontrollperioden, genomsnittlig vinst +4,5 % mot genomsnittlig förlust −4,7 % per affär. Det är en negativ förväntan före avgifter, och avgifterna (median 47 428 kr) gör den värre.

**C. Blå våg / nollinje-momentum (dag).** Köp när WT1 korsar upp genom nollinjen med WT1 över WT2, pengaflöde positivt och stigande, RSI över 50 och stigande, trendband upp. Storlek 50 %. Stopp 10 % under ingång, trailing 20 % under högsta stängning. Ut när WT1 korsar ned genom nollinjen, på sälj/blod, eller stopp.
*Utfallet:* bäst av de tre, men svagt. Median 120 588 kr, sämsta tiondel 89 398 kr, 15 av 44 starter under insatsen, största nedgång 23 %. Den ligger bara inne 4 % av tiden, handlar sällan (median 12,5 affärer per startperiod) och vinner sällan men stort (träff 33 %, snittvinst +16 % mot snittförlust −4,7 % i kontrollperioden). Det är momentum-logik som fungerar mekaniskt, men den missar nästan hela BTC-uppgången eftersom den står utanför 96 % av tiden.

## Resultat

Kr på banken per 100 000 kr insatt, efter avgifter, växling och svensk skatt. Urval 2014–2019, kontroll 2020–2026-10-22, 44 kvartalsstarter 2014–2024 till 2026-10-22.

| Strategi | 2014–2019 | 2020–2026 | Median 44 | Sämsta 10 % | Under insats | Största nedgång | Affärer (median) | Avgifter (median) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| A Trend-dipp dag | 114 336 | 104 373 | 106 046 | 96 344 | 10/44 | 12 % | 0 | 2 081 |
| A2 Trend-dipp 4h/dag | 76 513 | 77 621 | 76 819 | 69 379 | 44/44 | 45 % | 59 | 49 083 |
| B Ankare+trigger | 97 202 | 77 790 | 82 179 | 76 763 | 44/44 | 30 % | 62,5 | 47 428 |
| C Blå våg | 117 533 | 111 453 | 120 588 | 89 398 | 15/44 | 23 % | 12,5 | 17 586 |
| Köp och behåll BTC | 941 828 | 838 184 | 838 988 | 151 488 | 0/44 | 82 % | 1 | 25 577 |
| Autopiloten (repots siffror) | 1 213 000 | 573 000 | 524 000 | 143 000 | — | 55 % | 64 | — |

Autopilotens rad är repots publicerade resultat (`docs/BACKTEST.md`), samma perioder, starter och kostnadsmodell. BTC-raden är körd i samma motor som setupsen och landar nära repots 844 000 kr median, vilket validerar motorn rimligt.

## Vad som talar för och emot

För: reglerna är exakta, förbestämda och körbara av Muse utan diskretion; stopp och trailing fungerar mekaniskt och håller nedgångarna långt under BTC:s 82 %; C har positiv snittvinst mot snittförlust och överlever båda perioderna över insatsen i median.

Emot, och det väger tyngre: ingen setup slår autopiloten eller BTC-behåll i någon period; A2 och B förlorar i samtliga 44 starter; avgifterna på Kraken-nivå (1 % per affär med slippage) dödar 4h-handel vid de här träffprocenten; C:s median är i praktiken kontanter plus brus, med sämsta tiondel under insatsen; historiken är en enda kryptouppgång, så även C:s lilla plus är inte en förväntan. Att stå utanför 88–96 % av tiden är skyddet och problemet i samma andetag: man missar uppgången man försöker fånga.

Detta stämmer med repots egna del 5–5e: signalerna som mekaniska regler tjänar inte pengar efter kostnader. De nya setupsen ändrar inte den bilden, trots trendfilter, pengaflöde, RSI-alignment, divergenslogik, stopp och trailing.

## Om Andreas ändå väljer en

Då är ordningen: paper/shadow först, aldrig direkt riktiga pengar. Konkret för C, den enda kandidaten:

1. Shadow-läge minst 3 månader: Muse räknar signaler på dagstängning, loggar vad den skulle gjort med avgifter, lägger inga ordrar. Jämför mot autopilot-paper och mot kontanter.
2. Stoppvillkor för experimentet bestämda i förväg: avbryt vid avvikelse mellan logg och regel, eller om paper-resultatet efter avgifter ligger under kontanter efter perioden.
3. Först därefter, om Andreas fortfarande vill: Kraken-nyckel utan uttagsrätt, minsta-ordertest, 1 000 kr, månadspåfyllning pausad tills första affären gått igenom felfritt. Positionsstorlek 50 % betyder att ungefär 500 kr arbetar och resten är kontant — med 1 % avgift per affär är det ett dyrt sätt att lära, vilket ska vara ett medvetet val.

Ärligt alternativ: låt autopiloten vara pengadelen och W-Cipher vara läsverktyget den är. Evidensen pekar dit.

## Metod och filer

- `SETUPS-forbestamda.md` — reglerna, skrivna före körning; A2-tillägget märkt som ny hypotes efter A:s noll ingångar. Ingen parameter ändrad efter resultat.
- `run_setups.py` — öppen implementation. Återanvänder repots `costs.py` (Exchange/TaxBook) och `wcipher.py` som kopior i `repo_ref/`, lästa read-only ur `sinthaetic/walter`.
- Data: Bitstamp BTC/USD OHLC dag och 4h via publik API, 2011-09-01 till 2026-10-22 (samma slutdatum som repot), cachad i `cache/`. Växelkurser USD/SEK och EUR/SEK från Riksbanken. Priser omräknas USD→EUR per dag som i repot.
- Kostnader: 0,8 % taker + 0,2 % slippage per affär, 1 % växling in/ut, 10 kr SEPA, skatt 30 % med genomsnittsmetoden, 70 % förlustavdrag och skattereduktion för underskott, betald året efter med tvångsförsäljning vid behov.
- Skillnader mot repots motor: förenklad skattebetalning och dagvärdering i stället för repots fulla sim; autopiloten jämförs via repots publicerade siffror, inte omkörd. BTC-behåll i samma motor träffar repots median inom 1 %, så skillnaden bedöms liten.
- `results.json` — alla siffror, inklusive varje start.


---

# Open-source tradingbots och strategier — undersökning för Walter

Datum: 2027-01-02. För Andreas, underlag inför Claude-granskning 2027-01-04.
Inget ändrat i GitHub, ingen Kraken-nyckel, inga ordrar, inga pengar.
Ingen personlig investeringsrådgivning; evidens och risk, beslutet är Andreas.

Detaljerade delrapporter med käll-URL vid varje faktapåstående:
- `del-ramverk.md` — Freqtrade, Hummingbot, Jesse, OctoBot, Superalgos, ccxt
- `del-strategier.md` — strategifamiljer och akademisk/offentlig evidens (68 källor)
- `del-bots.md` — specifika bots/strategi-repos och vad de säljer

Metod: sökfrågorna innehöll inga kandidat-svar, uppskattade siffror eller
slutsatsord (no-search-smuggling). Evidensnivåer: (1) verifierad live med
oberoende/börsverifierade siffror, (2) författarens egna live-siffror,
(3) backtest med metod, (4) marknadsföring. Stjärnor, forks och
README-siffror är inte evidens för vinst.

## Huvudslutsats, rakt ut

**Inget granskat projekt eller strategifamilj har offentlig evidens som
räcker för att förvänta sig att den slår Walters autopilot** vid Andreas
villkor: 1 000 kr start + månadspåfyllningar, Kraken spot EUR, long-only,
0,8 % taker + slippage, svensk skatt 30 % (70 % förlustavdrag).

Inget nådde evidensnivå 1. Kontrollerbar nivå 2 hittades inte för någon
retail-spotstrategi; de nivå 2-exempel som hittades var negativa. Det som
finns är nivå 3 (backtest, ofta med metodproblem) och nivå 4
(marknadsföring). Värdet i open source-världen för Andreas är **verktyg och
idéer — exekvering, riskkontroller, testdisciplin — inte bevisad edge.**

Förbehåll: autopiloten är själv nivå 3 (median 524 000 kr/100 000 kr,
max drawdown 55 % i egen backtest) och sannolikt mest beta. Slutsatsen är
inte "autopiloten är bra" utan "inget annat har evidens att vara bättre
efter Andreas kostnader och mandat".

## Varför edger försvinner vid Andreas kostnader

Rundtur på Kraken spot: ~1,63 % taker-avgift ensam, ~1,9 % med slippage,
plus skatt på vinster. Det dödar det mesta:

- **Grid:** cell ~1 % < rundturkostnad. Varje stängt par förlorar före
  skatt. Enda redovisade vinsten krävde intervall valt med facit i hand
  vid 0,02 % maker-avgift; med ärligt intervall −3,88 %.
- **Mean reversion:** uppmätt bruttoedge ~1,3 bp/affär mot ~163 bp
  rundtur. Två storleksordningar fel.
- **Market making:** negativt redan vid 0,02 % maker (adverse selection);
  Andreas betalar 0,40 % maker. Nej på 1 000 kr.
- **Arbitrage:** triangel-möjligheter typiskt 0–2,5 bp mot 240 bp
  avgiftshinder (3 taker-ben). Stat-arb kräver short + infrastruktur och
  kollapsar i walk-forward 2023–2026 vid realistiska kostnader.
- **Tvärsnittsmomentum:** dör vid kostnader (vid 0,50 % tappar den
  12–30 procentenheter/år; vid 1,25 % förlorar den mot BTC).
- **DCA-bot med safety orders (martingale-liknande):** förlorade mot
  vecko-DCA och hållande 2020–2026 vid 0,15 %/sida; 290/290 stängda
  affärer med vinst men kontot −26 till −30 %; drawdown 44–75 %,
  affärer fast i 712–838 dagar.
- **Trend/momentum:** verklig som kraschbroms (drawdown 48–63 % mot 77 %
  för hållande), men vid ~0,95 %/sida förlorade alla MA-varianter mot
  hållande. Akademiska resultat är mest long–short, brutto eller vid
  0,02–0,15 % avgift. Donchian: bästa av 2 037 varianter överlevde inte
  osedd data.
- **Carry/funding:** starkast evidens (BIS; ~7,7 %/år BTC/ETH på totalt
  kapital) men kräver perp/short — utanför spot-mandatet — och ger
  tiotals kronor/år vid 1 000 kr med börs-/likvideringsrisk.

Kvar står autopilotens egen familj: **ombalansering**. Premien är
villkorad (betalar i sidledes marknad, kostar i trend), men den passar
mandatet utan förbehåll. Plausibla förbättringar är kostnadssänkande,
inte edge-krävande: tröskel-/månadsombalansering i stället för veckovis,
insättningsstyrd ombalansering (köper bara med nya pengar, undviker
försäljning + avgift + skattehändelse), maker-ordrar (0,40 % mot 0,80 %).
Fem testbara, förregistrerbara hypoteser finns i slutet av
`del-strategier.md`.

## Kandidattabell

| Projekt/familj | Evidens | Licens | Underhåll | Kraken spot | Säljer | Risk | Bedömning |
|---|---|---|---|---|---|---|---|
| ccxt (bibliotek) | — (verktyg) | MIT | Aktiv, v4.6.0 2026-12-29 | Ja, rate limiter + nonce | Nej | Pinna version; Kraken-fel nådde master dec 2026 | **Använd under Walters egen logik** |
| Freqtrade (+FreqAI) | 3 | GPL-3.0 | Aktiv, 2026.12 | Ja, stoploss_on_exchange | Ingenting | Stake-per-trade passar inte målvikter; Kraken-backtest kräver trade-nedladdning (720 candles) | **Forskningsharness vid sidan; stjäl protections/dry-run/lookahead-analys** |
| OctoBot (självhostad) | 3–4 | GPL-3.0 | Aktiv | Ja (featured) | Cloud 9,99–29,99 USD/mån, Premium, AI-läge | Simulatorn generös (ingen slippage); index-läge kan kräva Premium | **Enda med basket-ombalansering; skuggjämförelse, verifiera EUR-kontantvikt** |
| Jesse | 3 | Öppen kärna, live = betald licens 899 USD | Aktiv | Kraken Pro Spot live, candle-import bara Futures | Licens ~9× startkapitalet; stängd live-plugin | Rapporterade klartextnycklar, ingen global circuit breaker (rapporterat, ej verifierat) | Bara metodinspiration: Monte Carlo/signifikanstest |
| Hummingbot | 3–4 | Apache-2.0 | Aktiv, 2.18.0 | Ja, spot + paper | Börssponsring/affiliate, HBOT | Market-making-maskin; backtest 4/8 executors, lookahead-fälla | Förkasta för ändamålet; stjäl inventory-gränser |
| Superalgos | 4 | — | Release 1.6.1 2024-11-02 | Ej verifierat | SA-token/signalekonomi | Klartext-secrets, vm2-sandboxflaggor, gammal ccxt | **Förkasta direkt** |
| NostalgiaForInfinity | 3–4 | GPL-3.0 | Mycket aktiv | Via Freqtrade | Nej direkt | 80–100 par, grind/rebuy köper i förlust (~2,7× insats), auto-updater drar live-kod | **Förkasta på 1 000 kr**; ev. stjäl derisk-idé isolerat |
| freqtrade-strategies | 3 (gammal) | GPL-3.0 | — | Via Freqtrade | Nej | Korta 2018-backtests | Stjäl kodmönster, förkasta som strategi |
| Gekko / Zenbot | — | MIT | Arkiverade 2020/2022 | Gamla connectors | Nej | Döda beroenden | Förkasta |
| Blackbird | 4 | MIT | Gammal C++ | Kräver flera börser + short | Nej | "2 %/mån, inga förluster" overifierat, annan epok | Förkasta |
| Tribeca/Krypto | 4 | "Non-free", unlock mot BTC | Kraken övergiven | Nej i praktiken | Ja — förklädd produkt | — | Förkasta |
| Passivbot | 3–4 | Unlicense | Aktiv v9 | Nej, bara perp futures | Referral/broker-koder | Martingale + hävstång | **Förkasta helt** |
| AI/ML-bots (FinRL, LSTM-repos) | 3–4 | Varierar | Varierar | Sällan | Ibland (ETH-betalning hittat) | Ingen out-of-sample efter avgifter/skatt | Förkasta som bot; cryptocast.io (AUC 0,569, "not a trading strategy") som rapportmall |
| Trend/momentum | 3 | — | — | Ja | — | Kraschbroms, förlorar mot hållande vid Andreas avgift | Testbar hypotes, ingen edge-evidens |
| Ombalansering/DCA | 3 | — | — | Ja | — | Drawdown 55 % i autopiloten | **Autopilotens familj; förbättra kostnader, inte signaler** |
| Grid / safety-order-DCA | 3–4 | — | — | Ja | Ofta (3Commas-liknande) | Martingale, fastlåsta affärer, drawdown 44–75 % | Förkasta |
| Carry/funding | 3 (starkast) | — | — | Kräver perp/short | — | Börs-/likvideringsrisk, tiotals kr/år | Utanför mandat |
| Market making / arbitrage | 3 | — | — | Ja men… | — | Adverse selection; bp mot % | Förkasta på 1 000 kr |

## De 2–3 starkaste kandidaterna

1. **ccxt under Walters egen logik.** Walter är en portföljombalanserare
   med målvikter och kontantgolv; de flesta ramverk är signal-trade-
   maskiner och löser fel problem. ccxt ger Kraken-exekvering med rate
   limiter och nonce-hantering, medan Walter behåller strategi, kill
   switch, avstämning och K4-bokföring. Ingen backtest/risk/paper i ccxt
   (Kraken spot har ingen sandbox) — det är Walters eget lager.
2. **Freqtrade som forskningsharness vid sidan av.** Renast incitament
   (säljer ingenting), dry-run som default, protections
   (MaxDrawdown m.fl.), stoploss på börs, lookahead-analys. Inte som
   autopilotens kärna — stake-per-trade-modellen slåss mot målvikter —
   men som testbänk för framtida signalhypoteser och designkrav att
   kopiera.
3. **OctoBot självhostat som skuggjämförelse.** Enda ramverket med
   inbyggd index/basket-ombalansering och driftband, alltså samma form
   som Walter. Öppen fråga: går exakt 35/20/20 med EUR som 25 %
   kontantvikt utan Premium, och säljer den bara överskott eller
   konverterar allt via referensmarknaden (avgifter + skattehändelser)?
   Cloud/Premium/AI-läge förkastas; simulatorns fyllningsmodell är
   generös och ska inte litas på för PnL.

## Vad som förkastades och varför

- **Alla "färdiga vinstbots"**: ingen evidens över nivå 3, och nivå 3:orna
  är gamla, korta eller överanpassade.
- **Martingale/grid/safety orders**: matematiken går inte ihop vid
  0,8 % taker; vinstraden döljer fastlåst kapital och drawdown.
- **AI/ML utan out-of-sample**: forskning och marknadsföring, inte handel.
- **Arbitrage/market making**: kräver infrastruktur och avgiftsnivå
  Andreas inte har; edgen mäts i baspunkter, kostnaden i procent.
- **Token/signal/hosting-produkter** (Superalgos, Tribeca, OctoBot Cloud,
  Jesse-licens): säljaren tjänar på att Andreas handlar/abonnerar, inte
  på att han tjänar. Evidensnivå 4.
- **Arkiverade projekt** (Gekko, Zenbot): döda connectors är en
  säkerhetsrisk, inte en genväg.

## Slutsats

Det finns ingen bot att koppla in som på evidens tjänar pengar åt Andreas.
Det som finns är bra verktyg att bygga Walters exekverings- och testlager
med (ccxt, Freqtrade-idéer, ev. OctoBot-jämförelse) och en strategifamilj
— ombalansering — där förbättringarna är kostnadssänkande och testbara.
Varje ny signalidé ska förregistreras, paper-testas out-of-sample med
avgifter + spread + skatt, och jämföras mot autopiloten innan riktiga
pengar. Se `till-claude-2027-01-04.md` för ordning och frågor.


---

# Till Claude — Walter-ombyggnad, granskningsbrief

Datum: 2027-01-02, för granskning måndag 2027-01-04.
**Inget här är beslutat av Andreas.** Allt nedan är förslag från Muse
research (`research-2027-01-02.md` + delrapporter i samma mapp).
Andreas beslutar; bygg inget förrän han sagt ja till ett konkret steg.
Ingen Kraken-nyckel, inga ordrar, inga pengar är aktuella i granskningen.

## Bakgrund på tre rader

Walter-autopiloten ombalanserar veckovis BTC 35/ETH 20/PAXG 20/kontant
≥25 % (paper, −16,7 % vid senaste skärmbild, backtest max drawdown 55 %).
Market Cipher-setups formulerade och backtestade 2027-01-02 förlorade
alla mot autopiloten efter avgifter och skatt
(`~/workspace/walter/setups/rapport-2027-01-02.md`).
Andreas vill veta om någon open-source bot/strategi faktiskt har värde att
implementera eller använda. Svaret från researchen: **ingen har evidens
(nivå 1–2) att tjäna pengar eller slå autopiloten vid hans villkor**
(1 000 kr + månadspåfyllningar, Kraken spot EUR, long-only, 0,8 % taker
+ slippage, svensk skatt). Värdet är verktyg, inte edge.

## Värt att granska, i denna ordning

1. **ccxt som exekveringslager under Walters egen logik** (förslag,
   starkast). MIT, aktiv, Kraken spot med rate limiter/nonce. Walter
   behåller målvikter, kontantgolv, kill switch, avstämning, K4.
   Granska: versionspinning (Kraken-fel nådde master dec 2026),
   order-idempotens, felhantering vid delvis fyllda ordrar, och att
   nyckeln aldrig har uttagsrätt. Kraken spot saknar sandbox — paper
   måste vara Walters egen shadow-logik.
2. **Kostnadssänkande autopilot-varianter** (förslag, testbara
   hypoteser i `del-strategier.md`): insättningsstyrd ombalansering
   (köp bara med nya pengar), tröskel/månad i stället för vecka,
   maker-ordrar 0,40 % mot taker 0,80 %. Förregistrera hypotes +
   stoppvillkor, backtesta med samma motor/kostnader/skatt som
   autopiloten, jämför median + sämsta tiondel + drawdown.
3. **Freqtrade som forskningsharness vid sidan av** (förslag).
   GPL-3.0, säljer ingenting, dry-run default, protections,
   stoploss_on_exchange på Kraken, lookahead-analys. Inte som
   autopilot-kärna (stake-per-trade ≠ målvikter). Granska om
   protections-/dry-run-designen ska kopieras in i Walter i stället
   för att Freqtrade körs alls. Notera Kraken-backtest kräver
   trade-nedladdning (API: 720 candles).
4. **OctoBot självhostat som skuggjämförelse** (förslag, lägst
   prioritet). Enda ramverket med basket-ombalansering + driftband.
   Verifiera först: exakt 35/20/20 + EUR 25 % kontant utan Premium?
   Säljer den bara överskott eller konverterar allt (avgifter +
   skattehändelser)? Simulatorn är generös (ingen slippage) — lita
   inte på dess PnL. Cloud/Premium/AI-läge: nej.

## Förkasta direkt, med skäl

- **NostalgiaForInfinity och liknande Freqtrade-strategier**: grind/rebuy
  köper i förlust, kräver 80–100 par och stort kapital, auto-updater
  drar ny live-kod. Fel form för 1 000 kr.
- **Grid, safety-order-DCA, martingale (inkl. Passivbot)**: rundtur
  ~1,63 % taker dödar cellvinsten; drawdown 44–75 %, affärer fast i
  år. Passivbot är dessutom perp-only med hävstång och referral-koder.
- **AI/ML-bots utan out-of-sample** (FinRL/LSTM-repos m.fl.):
  forskning/marknadsföring, ingen handel efter avgifter/skatt.
- **Arbitrage och market making** (inkl. Hummingbot för ändamålet):
  edge i baspunkter, kostnad i procent; kräver infrastruktur och
  avgiftsnivå Andreas inte har.
- **Carry/funding**: bäst evidens av alla, men kräver perp/short —
  utanför Andreas spot-mandat. Ta bara upp om Andreas själv ändrar
  mandatet.
- **Produktförsäljning förklädd till open source**: Superalgos
  (SA-token, klartext-secrets, gammal release), Tribeca/Krypto
  (unlock mot BTC), OctoBot Cloud, Jesse live-licens (899 USD ≈ 9×
  startkapitalet, stängd plugin). Evidensnivå 4.
- **Arkiverade projekt**: Gekko (2020), Zenbot (2022). Döda connectors.
- **Blackbird-liknande påståenden** ("2 %/mån, inga förluster"):
  overifierat, annan marknadsepok, kräver short + flera börser.

## Frågor Claude ska besvara innan något byggs

1. Passar ccxt-lagret Walters befintliga kod (Python-fetcher + JS) utan
   att strategi, journal och K4-logik skrivs om? Vad är minsta
   shadow-läge som bevisar kedjan utan ordrar?
2. Vilken av de kostnadssänkande varianterna (insättningsstyrd,
   tröskel/månad, maker) ger störst förväntad besparing vid 1 000 kr +
   månadspåfyllning, och hur förregistreras testet så resultatet inte
   kan väljas i efterhand?
3. Behövs Freqtrade alls, eller räcker det att kopiera dess
   protections/dry-run/lookahead-idéer som designkrav i Walter?
4. OctoBot: går exakt målvikter + EUR-kontantvikt utan Premium, och vad
   kostar dess ombalansering i avgifter/skattehändelser jämfört med
   Walters egen? Om svaret kräver Premium eller helkonvertering —
   lägg ned spåret.
5. Säkerhet: var bor en framtida Kraken-nyckel (utan uttag, IP-låsning
   om möjligt), vem/vad kan ändra koden som använder den, och hur ser
   kill switch + avstämning mot börssaldo ut? Publikt repo + nyckel är
   kombinationen som måste tänkas igenom (se
   `~/workspace/walter/granskning-2027-01-02.md`).
6. Vad är experimentets stoppvillkor i förväg (avvikelse logg/regel,
   avgifter över modell, drawdown över Andreas gräns) och hur lång
   shadow-period krävs innan 1 000 kr ens diskuteras?

## Beslut som är Andreas, inte Claudes eller Muses

- Risknivå: acceptera autopilotens 40–55 % drawdown-spann, sänk
  vikterna, eller lägg ned.
- Om någon signalstrategi ska paper-testas trots evidensen, och i så
  fall vilken, med förväntan satt till ungefär kontanter.
- Om/när Kraken-nyckel skapas och pengar sätts in. Inget av det är
  förberett eller lovat.

