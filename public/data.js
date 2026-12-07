/* data.js – Näringslabbet. Kolhydrater, proteiner och fetter,
   kemi åk 7–9 (Lgr22 KE.7-9.1.6). Alla frågor och förklaringar är appens
   enda sanning; verify.cjs kontrollerar dem mot ett handskrivet facit. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'I maten',
      scen: 'talrik',
      intro: 'Nivå 1. I maten. Vilket näringsämne finns det mest av? Vilket svar stämmer?',
      fel1: 'Inte riktigt. Tänk på om maten mest består av stärkelse och socker, av protein eller av fett.',
      uppgifter: [
        { q: 'Du äter en potatis. Vilket näringsämne får du mest av?',
          svar: ['Kolhydrater', 'Protein', 'Fett'], ratt: 0,
          bra: 'Rätt! Potatis består mest av stärkelse, som är en kolhydrat. Kolhydrater ger kroppen energi.',
          fel2: 'Potatis är mest stärkelse. Stärkelse är en kolhydrat som ger energi.' },
        { q: 'Du äter en äggvita. Vilket näringsämne är den rik på?',
          svar: ['Protein', 'Fett', 'Kolhydrater'], ratt: 0,
          bra: 'Rätt! Ägg är rik på protein. Proteinet bygger upp kroppens celler och muskler.',
          fel2: 'Äggvitan är nästan bara protein. Protein bygger och reparerar kroppens celler.' },
        { q: 'Du brer smör på mackan. Vad är smör mest av?',
          svar: ['Fett', 'Protein', 'Kolhydrater'], ratt: 0,
          bra: 'Rätt! Smör innehåller mycket fett. Fett ger mycket energi och lagras i kroppen.',
          fel2: 'Smör är mest fett. Fett ger mycket energi per gram och lagras i kroppens fettväv.' },
        { q: 'Pasta och bröd är gjorda av mjöl. Vilket näringsämne ger de mest av?',
          svar: ['Kolhydrater', 'Protein', 'Fett'], ratt: 0,
          bra: 'Rätt! Mjöl består mest av stärkelse, en kolhydrat. Därför ger pasta och bröd energi.',
          fel2: 'Mjöl är mest stärkelse, alltså kolhydrater, som kroppen använder som bränsle.' },
        { q: 'Bönor och linser äter man i stället för kött. Vad är de rika på?',
          svar: ['Protein', 'Fett', 'Kolhydrater'], ratt: 0,
          bra: 'Rätt! Bönor och linser är rika på protein. De ger kroppen aminosyror utan att komma från djur.',
          fel2: 'Bönor och linser är en viktig proteinkälla. Proteinet ger kroppens byggstenar.' }
      ]
    },
    {
      namn: 'I kroppen',
      scen: 'kropp',
      intro: 'Nivå 2. I kroppen. Vad gör näringsämnena där? Vilket svar stämmer?',
      fel1: 'Inte riktigt. Tänk på vad kroppen behöver: snabbt bränsle, byggstenar eller ett lager för senare.',
      uppgifter: [
        { q: 'Vad använder kroppen kolhydrater till?',
          svar: ['Energi till muskler och hjärna', 'Att bygga muskler', 'Att lagra vitaminer'], ratt: 0,
          bra: 'Rätt! Kolhydrater bryts ner till socker som cellerna använder som bränsle, särskilt hjärnan och musklerna.',
          fel2: 'Kolhydrater är kroppens snabba bränsle. De blir socker som musklerna och hjärnan använder.' },
        { q: 'Vad använder kroppen protein till?',
          svar: ['Att bygga och reparera celler', 'Att ge snabb energi', 'Att isolera mot kyla'], ratt: 0,
          bra: 'Rätt! Protein är kroppens byggstenar: muskler, hud, hår och enzymer byggs av aminosyror från proteinet.',
          fel2: 'Protein bygger och reparerar kroppen. Muskler, hud och enzymer består av protein.' },
        { q: 'Vad använder kroppen fett till?',
          svar: ['Att lagra energi och skydda organen', 'Att bygga muskler', 'Att transportera syre'], ratt: 0,
          bra: 'Rätt! Fett lagrar energi, isolerar mot kyla och skyddar inre organ. Det bär också vitaminerna A, D, E och K.',
          fel2: 'Fett är kroppens energilager. Det isolerar, skyddar organen och bär vitaminerna A, D, E och K.' },
        { q: 'Vilket näringsämne ger ingen energi men behövs ändå?',
          svar: ['Vitaminer och mineraler', 'Kolhydrater', 'Fett'], ratt: 0,
          bra: 'Rätt! Vitaminer och mineraler ger ingen energi, men kroppen behöver dem för att fungera, till exempel för synen och skelettet.',
          fel2: 'Vitaminer och mineraler ger ingen energi. De behövs ändå, bland annat för synen och skelettet.' },
        { q: 'Vad händer med energi som kroppen inte gör av med?',
          svar: ['Den lagras som fett', 'Den försvinner ut genom huden', 'Den blir vitaminer'], ratt: 0,
          bra: 'Rätt! Överskottsenergi lagras som fett i kroppen, oavsett om den kom från kolhydrater, protein eller fett.',
          fel2: 'Energi som blir över lagras som fett, vad den än kom ifrån. Kroppen sparar den till senare.' }
      ]
    },
    {
      namn: 'Valen',
      scen: 'energi',
      intro: 'Nivå 3. Valen. Jämför näringsämnena och välj det svar som stämmer.',
      fel1: 'Inte riktigt. Läs frågan en gång till och tänk på skillnaden mellan kolhydrater, protein och fett.',
      uppgifter: [
        { q: 'Vilket näringsämne ger mest energi per gram?',
          svar: ['Fett', 'Protein', 'Kolhydrater'], ratt: 0,
          bra: 'Rätt! Fett ger 37 kilojoule per gram, mer än dubbelt så mycket som kolhydrater och protein, som ger cirka 17.',
          fel2: 'Fett ger mest energi per gram, ungefär 37 kilojoule. Kolhydrater och protein ger cirka 17.' },
        { q: 'Vad är fibrer, som finns i fullkornsbröd och grönsaker?',
          svar: ['Kolhydrater som tarmen inte tar upp', 'Ett slags protein', 'Ett flytande fett'], ratt: 0,
          bra: 'Rätt! Fibrer är kolhydrater som kroppen inte kan bryta ner. De ger tarmarna något att arbeta med och gör att man känner sig mätt.',
          fel2: 'Fibrer är kolhydrater som inte tas upp. De hjälper tarmarna och ger mättnad.' },
        { q: 'Vilket fett är bäst för hjärtat?',
          svar: ['Omättat fett från olja, nötter och fisk', 'Mättat fett från smör och kött', 'Fett som stelnar i rumstemperatur'], ratt: 0,
          bra: 'Rätt! Omättat fett, som i rapsolja, nötter och fet fisk, är bättre för hjärtat än mättat fett från smör och kött.',
          fel2: 'Omättat fett från olja, nötter och fisk är bättre för hjärtat än mättat fett från smör och kött.' },
        { q: 'Varför kallas några aminosyror essentiella?',
          svar: ['Kroppen kan inte tillverka dem själv', 'De finns bara i godis', 'De ger ingen energi alls'], ratt: 0,
          bra: 'Rätt! Nio aminosyror måste komma från maten eftersom kroppen inte kan bygga dem själv. Proteinet i maten ger dem.',
          fel2: 'Essentiella aminosyror måste komma från maten. Kroppen kan inte tillverka dem själv.' },
        { q: 'En idrottare äter pasta före loppet. Varför?',
          svar: ['Kolhydraterna fyller musklernas energiförråd', 'Pastan bygger muskler direkt', 'Pastan gör kroppen sval'], ratt: 0,
          bra: 'Rätt! Kolhydraterna omvandlas till socker som lagras i musklerna. Det räcker för en hård ansträngning.',
          fel2: 'Kolhydraterna lagras som socker i musklerna och ger energi under loppet.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Näringslabbet. Vilka näringsämnen finns i maten, och vad gör de i kroppen? Läs frågan och tryck på svaret som stämmer. Du får en ledtråd om du väljer fel.',
    klarniva: 'Snyggt! Nu går vi vidare till nästa nivå.',
    klar: 'Alla nivåer är klara! Nu kan du kolhydrater, proteiner och fetter.'
  };

  G.LF = { nivaer: nivaer, FRASER: FRASER, ANTAL: 15 };
})();
