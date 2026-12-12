# Näringslabbet – kolhydrater, proteiner och fetter

Näringslabbet – kolhydrater, proteiner och fetter is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://naringslabbet.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/naringslabbet

> Kemi åk 7–9: vilket näringsämne maten består av, vad kolhydrater, proteiner och fetter gör i kroppen och hur mycket energi de ger. Tre nivåer, 15 uppgifter.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Kemi åk 7–9: vilket näringsämne maten består av, vad kolhydrater, proteiner och fetter gör i kroppen och hur mycket energi de ger. Tre nivåer, 15 uppgifter.

![Näringslabbet – kolhydrater, proteiner och fetter](public/kort.png)

**Spela:** https://naringslabbet.skolappar.org · **På Skolappar:** [skolappar.org/app/naringslabbet](https://www.skolappar.org/app/naringslabbet) · öppen källkod (MIT)

## Om appen

Näringslabbet tränar kunskapskravet att beskriva kolhydrater, proteiner och fetter och deras funktioner i människokroppen (KE.7-9.1.6) – ett område som annars mest finns i läroboken.

Appen har tre nivåer med fem uppgifter var. Varje uppgift är en fråga, tre stora kort och ett tryck. Frågan står skriven och läses upp med förinspelad röst, så appen fungerar både med och utan ljud. Scenen ovanför frågan ritas i kod och byter karaktär per nivå: en tallrik med bröd, ägg och smör och etiketterna kolhydrater, protein och fett; en kropp med muskler, fettlager och hjärna; staplar för kilojoule per gram och tallriksmodellen.

Nivå 1, I maten: potatis och pasta består mest av kolhydrater, äggvita av protein, smör av fett, bönor av både protein och kolhydrater. Nivå 2, I kroppen: kolhydrater ger snabb energi, protein bygger och reparerar celler, fett lagrar energi, isolerar och skyddar organen, vitaminer och mineraler ger ingen energi, och överskottsenergi lagras som fett. Nivå 3, Valen: fett ger cirka 37 kJ per gram mot cirka 17 för kolhydrater och protein, fibrer är kolhydrater som tarmen inte tar upp, omättat fett är bättre för hjärtat än mättat, nio aminosyror måste komma från maten och en idrottare äter pasta före ett lopp.

Rätt svar på första försöket ger en stjärna och en kort förklaring. Ett fel svar kostar ingen stjärna: eleven får en ledtråd, och efter två fel pulserar rätt kort. Varje nivå avslutas med antal stjärnor och en rad eleven kan berätta för sin lärare. Fakta är hämtade från Livsmedelsverket och NE:s skolmaterial, som anges i lärarrutan tillsammans med Lgr22-citatet.

## Läroplanen

Näringslabbet följer Lgr22 och tränar det här centrala innehållet:

- **Kemi, åk 7–9 – Kemin i naturen, i samhället och i människokroppen:** Kolhydrater, proteiner och fetter samt deras funktioner i människokroppen. (KE.7-9.1.6)

## Om Skolappar

Näringslabbet är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Näringslabbet körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
