# Walter som produkt — affärsidé till Claude

Datum: 2027-01-02. Komplement till `docs/VISION-TILL-CLAUDE.md` och
`docs/FORSLAG-OMBYNAD-TILL-CLAUDE.md`. Andreas bad uttryckligen att
affärsidén läggs i Claude-briefen. Inget här är beslutat bygge och
inget säljs ännu. Att filen ligger här bevisar inte att Claude har
sett den.

## Andreas insikt

När Walter faktiskt fungerar kan produkten säljas som Market Cipher
säljer sin: inte färdig vinst, utan en strategi, en dröm, ett system.
Där finns en andra inkomst, potentiellt större än vinsten på Andreas
eget konto.

Referens, kontrollerad av Muse 2027-01-02: Market Cipher säljer
tillgång till fyra TradingView-indikatorer med guider och community
för 120 USD för tre månader eller 450 USD för tolv månader.
Användaren tittar fortfarande själv på grafer, fattar beslut och
lägger ordrar. Ingen offentlig granskad resultatlista hittades.

## Walters erbjudande, enkelt sagt

"Koppla ditt Kraken-konto, välj Lugn eller Balans, tryck Start.
Walter sköter månadssparandet åt dig."

Drömmen säljs ärligt: inte miljonen, utan att slippa glömma, slippa
panik och slippa stirra på grafer. Strategimenyn (Lugn/Balans/Hög
risk) och testresultaten står i `docs/VISION-TILL-CLAUDE.md`.

## Tänkbara nivåer (exempelpriser, inget beslutat)

- **Gratis:** se Walters öppna resultat, testa med låtsaspengar.
- **Plus, t.ex. 149 kr/månad:** koppla Kraken, välj strategi, larm,
  svenskt skatteunderlag (K4).
- **Pro, t.ex. 299 kr/månad:** fler konton/strategier, AI förklarar
  varje beslut i enkla ord.

Räkneexempel före kostnader och skatt: 100 användare à 149 kr =
14 900 kr/månad; 1 000 användare = 149 000 kr/månad. Exempel, inte
prognos. Support, säkerhet, juridik och drift kostar.

## Förtroende som fördel

Walter visar allt öppet: varje affär, varje avgift, varje
förlustperiod, tydligt märkt låtsaspengar eller riktiga pengar.
Inga utvalda vinstbilder, inga garanterade resultat, risktexter som
en vanlig människa förstår. Det är motsatsen till hur branschen
ofta säljer, och det kan vara hela varumärket.

## Gränser som måste hållas

- Vi säljer system och programvara, aldrig garanterad vinst.
  Marknadsföring av kryptotjänster i EU ska vara rättvis, tydlig och
  inte vilseledande (MiCA artikel 66 för kryptotjänster).
- Personliga råd till andra om vad de ska köpa kan kräva tillstånd
  från Finansinspektionen. Användarens pengar stannar på användarens
  eget konto; API-nycklar får aldrig ha uttagsrätt; vi förvarar
  aldrig användares pengar.
- Innan vi tar betalt för automation åt andra: jurist eller
  Finansinspektionen avgör var gränsen går mellan programvara,
  signaler, investeringsrådgivning och portföljförvaltning.
  Detta dokument är inte juridisk rådgivning.

## Ordning

1. Walter fungerar för Andreas: shadow-test, sedan liten riktig summa.
2. Öppen resultatlista i några månader, förluster inkluderade.
3. Få beta-användare gratis, med tydliga risktexter.
4. Juridisk kontroll av modell, villkor och marknadsföring.
5. Först därefter betalning.

## Frågor till Claude

1. Vilka val i dagens bygge blir dyra att ändra om Walter senare ska
   ha flera användare (konton, nyckelförvaring per användare,
   isolering mellan användare, loggning, betalning)? Bygg inte
   fleranvändarstöd nu — markera bara var sömmarna bör ligga.
2. Hur loggas resultat så att en öppen, trovärdig resultatlista kan
   visas utan att läcka privata uppgifter?
3. Vad är minsta säkra arkitektur för användares API-nycklar utan
   uttagsrätt, och vad ska aldrig lagras?
4. Vilka texter i produkten riskerar att låta som personlig
   rådgivning eller vinstlöfte, och hur skrivs de om ärligt?
