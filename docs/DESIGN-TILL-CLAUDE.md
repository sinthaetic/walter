# Walter — designbrief till Claude

Datum: 2027-01-02. Komplement till `docs/VISION-TILL-CLAUDE.md` och
`docs/AFFARSIDE-TILL-CLAUDE.md`. Andreas bad uttryckligen att
designbriefen med referenserna läggs i Claude-briefen. Inget byggs
utan Andreas godkännande av riktningen. Att filen ligger här bevisar
inte att Claude har sett den.

## Andreas ord om nuläget

Designen måste göras om. Han lade väldigt mycket tid på den men ser
nu att den ser extremt vibe-kodad och ful ut, med block, boxar och
rörigt interface. Den får inte heller se ut som en generisk vibe-app:
då faller förtroendet och det ser inte premium ut någonstans. Walter
behöver egen design och ett estetiskt tilltalande interface. Visionen
finns, men den är dåligt utförd.

Funktionerna och logiken under ytan är inte bortkastade. Det är
skalet som ska bytas.

## Referenser från Andreas

Med Andreas idéer om Walter implementerade i den stilen — referens
för känsla och nivå, inte att kopiera:

1. AI Personal Finance App (Feloqa), Behance:
   https://www.behance.net/gallery/258813401/AI-Personal-Finance-App-Mobile-UIUX-Case-Study
   Principer värda att ta: förklaringen först, siffrorna sedan;
   tysta siffror där örena tonas ner; rött är signal, grönt är
   vinst; AI:n ett tryck bort i stället för listor överallt.
2. Nova Banking for iPhone Duo, Behance:
   https://www.behance.net/gallery/258393263/Nova-Banking-for-iPhone-Duo
   Principer värda att ta: snabbkoll på liten yta, mer rum när det
   behövs; egen maskot (Novi) som dyker upp i utvalda ögonblick;
   designsysten, varumärke, rörelse och tillgänglighet som en helhet.

## Produkten designen ska säga

Walter är inte en dashboard eller tradingterminal. Han är en liten
förvaltare man hälsar på: logga in, koppla Kraken, välj Lugn/Balans/
Hög risk, tryck Start, sedan sköter Walter det passivt. Designen
ska säga lugn och förtroende, samma sak som produkten.

Första skärmen, ungefär:

- Walter (avataren), saldot stort, förändring sedan start
- En mening om läget: "Allt är lugnt. Nästa koll 7 februari."
- Vald strategi och Start/Stoppa
- Inget mer som ropar

Lampor, Cipher, journal, K4 och alla detaljer flyttar under
Detaljer för den som vill titta.

## Avataren

Walter ska ha en egen avatar: en liten bot som faktiskt känns som
någon som tar hand om trades och förvaltar ens krypto. Andreas
gillar Grok och Dot som avatarer — gulliga utan att se barnsliga ut.
Enkla former, uttryck i ögonen, mjuka/premium material, lugna
rörelser, en enda igenkännbar detalj som är Walters egen. Inte
barnleksak, inte neonbot, ingen generisk maskot.

Tillstånd som betyder något, kopplade till verklig status:

- **Lugn** — allt rullar, han vaktar
- **Arbetar** — han gör månadens affär
- **Varnar** — något avviker, användaren behövs
- **Sover** — pausad av användaren

Aldrig dansande eller firande när pengarna faller. Avataren
förklarar, den lovar aldrig vinst. Så bygger den förtroende i
stället för att ta bort det.

## Premium, konkret

- Egen identitet: Walter känns igen utan logotyp. Namnet är en
  person — lugn förvaltare — och det ska sitta i typografi, färg
  och språk.
- Konsekvens: samma avstånd, hörn, sifferformat överallt. Vibe-appar
  avslöjas av att varje box lever sitt eget liv.
- Hierarki: en sak viktigast per skärm, allt annat viskar. Luft och
  typografi i stället för boxar runt allt, en accentfärg.
- Detaljer: hur siffror rör sig, laddning, tomma lägen och
  felmeddelanden är designade, inte standard.
- Inga standardlösningar: inga lila gradienter, inga emojis som
  ikoner, inga färdiga komponenter rakt av, ingen kryptoneon.
- Mobil först. Tysta siffror: kronor tydliga, ören nedtonade.
- Ärlighet i ytan: låtsaspengar och riktiga pengar märks tydligt,
  förluster visas lika lugnt som vinster, risktexter på vanlig
  svenska.

## Frågor till Claude

1. Föreslå 2–3 designriktningar (identitet, typografi, färg,
   avatarform) som Andreas kan välja mellan, med en första skärm
   som exempel för var och en. Bygg inte om hela appen innan han
   valt.
2. Hur byggs avataren tekniskt så att tillstånden kopplas till
   verklig status utan tung grafik — och vad kostar varje väg?
3. Vilka delar av dagens interface kan behållas under nytt skal,
   och vad bör kastas helt?
4. Hur hålls designsystemet konsekvent när nya skärmar läggs till,
   så att det inte glider tillbaka till boxar och block?
