# Testprotokoll: skärmläsare (NVDA på Windows)

Syfte: kontrollera att en person som använder skärmläsare kan förstå och använda hela startsidan och de juridiska sidorna. Det här är ett manuellt test som automatiska verktyg inte kan ersätta. Räkna med ungefär en timme. Resultatet fyller du i tillgänglighetsdeklarationen (datum, versioner, vad som fungerade).

## Förberedelser

1. Ladda ned **NVDA** (gratis) från nvaccess.org och installera. Notera versionen (NVDA → Hjälp → Om).
2. Testa med **Firefox** och **Chrome** (NVDA fungerar bäst med Firefox, men många använder Chrome). Notera webbläsarversionerna.
3. Stäng av skärmen eller titta bort om du kan. Då upptäcker du det som bara syns, men inte hörs.
4. Starta NVDA och öppna `https://institut-lemoine.fr/`.
5. Gör testet i en vanlig webbläsare med **inga** egna tillgänglighetsinställningar påslagna på sidan, och upprepa sedan avsnitt F med inställningarna påslagna.

## Viktiga NVDA-kommandon

| Vad | Tangent |
|---|---|
| Läs allt från början | NVDA+Nedåtpil |
| Nästa/föregående rubrik | H / Skift+H |
| Nästa länk | K |
| Nästa landmärke (region) | D |
| Lista över rubriker, länkar, landmärken | NVDA+F7 |
| Nästa knapp / formulärfält | B / F |
| Stoppa tal | Ctrl |

(NVDA-tangenten är Insert eller Caps Lock.)

## A. Första intrycket

- [ ] Sidans titel läses upp när sidan laddas.
- [ ] Första Tab-trycket går till **"Aller au contenu principal"**, och Enter flyttar fokus till huvudinnehållet.
- [ ] Informationsrutan ("Votre vie privée") öppnas och läses upp som en dialogruta. Man kan inte nå sidan bakom den. **"J'ai compris"** stänger den, och fokus hamnar sedan på rimlig plats.

## B. Struktur

- [ ] Listan över landmärken (NVDA+F7) innehåller sidhuvud, navigering, huvudinnehåll och sidfot.
- [ ] Rubrikerna (H) ger en begriplig disposition: en `h1`, sedan `h2` för varje sektion, utan hopp.
- [ ] Navigeringsmenyn läses som en lista med länkar. På smal skärm: menyknappen säger om menyn är öppen eller stängd.
- [ ] Logotypen läses som en länk med rätt namn ("Institut Lemoine Accessibilité"), inte som "bild" eller ett meningslöst namn.

## C. Innehåll

- [ ] Läs allt från början (NVDA+Nedåtpil). Texten ger mening, utan upprepningar som "grafik" eller okända tecken.
- [ ] Dekorationen (strecken och brailleprickarna i hero-bilden) **läses inte upp**.
- [ ] Knapparna "Nous contacter" och "Découvrir nos actions" har begripliga namn och leder rätt.
- [ ] Pilen "→" i knappen stör inte (den ska vara dold för skärmläsare).
- [ ] E-postlänken läses som en länk till `contact@institut-lemoine.fr`.

## D. Tillgänglighetsmenyn

- [ ] Knappen "Accessibilité" läses med namn och tillstånd (öppen eller stängd).
- [ ] Alla alternativ (textstorlek, kontrast, avstånd, läsvänlig typsnitt, animationer, loupe) går att nå med Tab och ändra med tangentbordet.
- [ ] Varje ändring **meddelas** ("Taille du texte : …"), eller så hörs ändringen på annat sätt.
- [ ] Escape stänger menyn och fokus går tillbaka till knappen.

## E. "Lire en grand" och PDF-läsaren

- [ ] "Lire en grand" öppnar en dialogruta som läses upp, med titel. Stängningsknappen ("Fermer") finns, och Escape stänger. Fokus går tillbaka till knappen som öppnade den.
- [ ] Knappen "Texte facile à lire" visar om den är intryckt, och bytet meddelas.
- [ ] PDF-läsaren: "Ouvrir en lecture accessible" laddar, läser upp status ("Chargement du document…") och visar rubriker och stycken i rätt ordning.

## F. Upprepa med inställningar

- [ ] Med **kontrast** (svart på vitt och gult på svart): inget innehåll försvinner eller blir oläsligt.
- [ ] Med **mycket stor text** och **vidare avstånd**: inget klipps bort, och inget kräver sidledes rullning.

## G. De juridiska sidorna

- [ ] Mentions légales, Politique de confidentialité och Déclaration d'accessibilité har en tydlig `h1` och går att läsa från början till slut.
- [ ] Länken "Retour à l'accueil" fungerar, och logotypen leder till startsidan.
- [ ] Sidfotens länkar har begripliga namn.

## H. 404-sidan

- [ ] Gå till en adress som inte finns (`/finns-inte`). Sidan förklarar felet, och länken tillbaka fungerar.

## Så här dokumenterar du

För varje punkt som **inte** fungerar: skriv ner sidan, vad du gjorde, vad du hörde och vad du förväntade dig. Skicka listan, så rättar vi. Notera även:

- Datum för testet.
- NVDA-version, Windows-version, webbläsare och version.
- Vem som testade, och om personen har vana av skärmläsare.

När testet är klart uppdaterar vi tillgänglighetsdeklarationen med datum och versioner. Det är först då texten "Tests avec lecteurs d'écran" kan ändras från "pas encore réalisés".

## Rekommendation

Ett test av dig själv är ett bra första steg. Ett test av någon som **använder skärmläsare i vardagen** är mycket mer värt, eftersom den personen hör saker du inte lägger märke till. Be gärna någon i din krets eller en förening för synskadade att testa, och erbjud ersättning för tiden.
