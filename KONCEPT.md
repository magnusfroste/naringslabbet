# Näringslabbet – kolhydrater, proteiner och fetter (kemi åk 7–9)

**Mål (en sak):** eleven ska kunna säga vilket näringsämne ett livsmedel mest består av, vad kolhydrater, protein och fett gör i kroppen och hur mycket energi de ger.
**Målgrupp:** åk 7–9, kemi. **Tid:** en runda på ca 5 minuter, 3 nivåer × 5 uppgifter.
**Kärnmekanik:** en fråga, tre stora kort, ett tryck. Scenen ritas i kod och byter per nivå: en tallrik med bröd, ägg och smör och etiketterna kolhydrater/protein/fett; en kropp med muskler, fettlager och hjärna med tre förklaringar till höger; staplar för kilojoule per gram plus tallriksmodellen.
**Nivåer:** 1 *I maten* – vilket näringsämne livsmedlet mest består av (potatis, äggvita, smör, pasta, bönor). 2 *I kroppen* – vad kolhydrater, protein och fett gör, att vitaminer och mineraler inte ger energi, och att överskottsenergi lagras som fett. 3 *Valen* – energi per gram, fibrer, mättat/omättat fett, essentiella aminosyror och varför en idrottare äter pasta före ett lopp.
**Belöning:** stjärnor per nivå (bara vid rätt på första försöket) och en slutrad eleven kan berätta: "Jag vet vad kolhydrater, proteiner och fetter gör i kroppen och hur mycket energi de ger."
**Vad eleven lär:** stärkelse är en kolhydrat och ger snabb energi; protein bygger och reparerar celler och består av aminosyror, varav nio måste komma från maten; fett lagrar energi, isolerar, skyddar organen och bär vitaminerna A, D, E och K; fett ger cirka 37 kJ per gram mot cirka 17 för kolhydrater och protein; fibrer är kolhydrater som tarmen inte tar upp; omättat fett är bättre för hjärtat än mättat; överskottsenergi lagras som fett.
**Lgr22:** KE.7-9.1.6 – "Kolhydrater, proteiner och fetter samt deras funktioner i människokroppen."
**Källor:** Livsmedelsverket (näringsämnen och energi), NE:s skolmaterial (näringsämnen, aminosyror). Anges i appens lärarruta.
**Varför iPad:** allt ryms på en skärm (0 px scroll i fyra storlekar), korten är stora tryckytor, allt ljud är förinspelade mp3 (ingen talsyntes) och frågan står också skriven så appen fungerar med ljudet avstängt.

## Testplan (mätbara krav)
1. Spelbar med bara fingrar: hela rundan 15/15 i webbläsaren (touch-events, annars klick på samma koordinater).
2. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768, 768×1024, 390×844, 1440×900.
3. Svenska i elevens nivå, å/ä/ö, "du"; frågan skriven och uppläst.
4. Återkoppling: rätt = stjärna + förklaring; fel 1 = ledtråd utan stjärnförlust; fel 2 = rätt kort pulserar + förklaring.
5. Ingen inloggning, reklam, länk ut, tredjeparts-CDN (utom kotten.js), inga elevuppgifter.
6. Fakta kontrollerade i `verify.cjs` mot handskrivet facit (stärkelse, 37/17 kJ, nio aminosyror, fibrer, omättat fett, A/D/E/K, överskottsenergi).
7. Kottens hörn 80×80 tomt i start, spel och slut.
8. Kortbild: 1200×900 (4:3) från ett spelmoment, ingen pålagd text.
