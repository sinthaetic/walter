# Walter — gratisalternativ till ThinkUI, till Claude

Datum: 2027-01-02. Tillägg till `docs/DESIGN-VERKTYG-TILL-CLAUDE.md`,
lagt som egen fil på Andreas begäran efter att han frågat om det
finns bättre gratisvarianter av ThinkUI. Muse sökte och kontrollerade
verktygens egna sidor/repos 2027-01-02. Att filen ligger här bevisar
inte att Claude har sett den.

## Slutsats först

Ja. Tre gratisverktyg gör tillsammans mer än ThinkUI, utan
prenumeration. Andreas föredrar gratis framför prenumerationer.

## 1. ScreenBench — starkast

https://github.com/xintu1314/screenbench · https://screenbench.dev

36 kompletta designsystem gratis för alltid under MIT, utan
inloggning: flera sammanhängande skärmar per stil med tokens.css och
guide, lokal visuell arbetsyta (mobil + desktop) där skärmarna ses
växa fram, 21 lokala MCP-verktyg och 8 gratis mikrorörelser. Pro är
engångsköp, ingen prenumeration, men gratisnivån räcker för testet.
Det finns finanssystem bland stilarna.

Varför för Walter: löser största problemet — varje skärm lever sitt
eget liv. Sammanhängande system + tokens + guide ger konsekvens,
arbetsytan låter Andreas jämföra riktningar sida vid sida, och
mikrorörelserna matar flowet i `docs/DESIGN-FLOW-TILL-CLAUDE.md`.

Install (Claude Code): `claude mcp add screenbench -- npx -y screenbench@latest mcp --dir ./design`

## 2. ui-design-mcp — riktiga appar som referens

https://github.com/arminkhaleghirod/ui-design-mcp

MCP-server som söker i en lokal katalog (ui-catalogue): runt 5 600
designer och 3 800 skärmar från 192 lanserade appar, så agenten
tittar på verkliga finansappar innan den designar. Koden är MIT;
skärmbilderna tillhör sina skapare — referens, inte att kopiera.

Varför för Walter: samma idé som ThinkUI (riktiga skärmar i stället
för AI:ns standardboxar) utan prenumeration eller anropsgräns.

Undvik varianter som skrapar betaltjänsters backends (Mobbin/Refero/
ScreensDesign) bakom deras betalväggar — gråzon juridiskt och mot
tjänsternas villkor.

## 3. Proper UI — färdiga skärmar att installera

https://www.properui.dev/mcp

Gratis, MIT, inget konto eller API-nyckel: sökbara skärmar, flöden
och sektioner med källkod som agenten kan installera, via MCP
(`https://properui.dev/api/mcp` eller lokalt paket).

Svaghet: allt kommer ur ett enda designsystem och är inte skärmar
från lanserade produkter. Rakt av kan det bli generiskt — använd som
byggmaterial under Walters egna tokens, inte som identitet.

## Plus: 21st.dev gratis

Bläddra hela biblioteket gratis, kopiera/installera 2 komponenter om
dagen, riktiga appflöden som inspiration, MCP till Claude Code.
Räcker för enstaka komponenter utan att betala.

## Varning: shadcn/ui rakt av

shadcn/ui och dess MCP är gratis och bra som komponentkälla, men
standardutseendet är i dag själva signaturen för vibe-kodade appar.
Komponenter därifrån bara under Walters egna tokens och typografi,
aldrig med standardtemat.

## Uppdrag till Claude

Testa ScreenBench och ui-design-mcp först på Walters första skärm,
jämför med ThinkUI:s 12 gratisanrop på samma skärm, och redovisa vad
varje väg gav. Andreas väljer riktning. Inga prenumerationer, kort
eller engångsköp utan Andreas uttryckliga ja. Installera inget
permanent utan att redovisa vad och varför.
