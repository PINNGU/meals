# Meals

Tap a meal, get its Lidl shopping list. Plain HTML/CSS/JS, works offline, data stays on the phone.

## Put it on GitHub Pages

1. Sign in at github.com, tap **+ > New repository**. Name it `meals`, choose **Public**, create it.
2. Open **uploading an existing file** and add all the files, not the zip and not a folder: `index.html`, `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png`, `icon-maskable.png`. Tap **Commit changes**.
3. Go to **Settings > Pages**. Source: **Deploy from a branch**. Branch: **main**, folder **/ (root)**. Save.
4. Wait a minute or two, then open `https://YOUR-NAME.github.io/meals/` in Chrome on the phone.
5. Chrome menu (three dots) > **Add to Home screen** > **Install**.
6. Open it once with internet and leave it open for about a minute so the photos are saved.

Clearing Chrome's site data for this address deletes your meals and photos.

## Import format

```json
{
  "name": "Piletina sa rižom",
  "servings": 6,
  "nutrition": { "kcal": 520, "protein": 38, "carbs": 55, "fat": 15 },
  "ingredients": [
    { "name": "piletina", "amount": 900, "unit": "g", "buy": true },
    { "name": "riža", "amount": 450, "unit": "g", "buy": true },
    { "name": "začini", "buy": true },
    { "name": "ulje", "amount": 30, "unit": "ml", "buy": false }
  ]
}
```

Only `name` and `ingredients` are required. `nutrition` is per serving. Optional: `"photo": "https://..."`.
For several meals use a list: `[ {...}, {...} ]`.

## Photo sources

Photos are linked for personal use and belong to their owners. Product photos: lidl.rs, cenoteka.rs, keepitfit.rs. Others: Wikimedia Commons; open `https://commons.wikimedia.org/wiki/File:NAME` for the author and licence.

| In the app | Source | File |
|---|---|---|
| pileći karabatak | Lidl | ab4e8353539f4966bd252fd628b988cb.png |
| piletina | Lidl | ff1c5f97e74b4a75a7ba32d093437ec2.png |
| crni luk | Lidl | a815e1eca09b42e2abb60078d9ec961d.png |
| jaja | Lidl | 3a98bed331c1477f8026361450123787.png |
| mleko | Lidl | f9897dc6e84c4cb6b63fd708381d2c92.png |
| paradajz | Lidl | c2c7e6870ffc479abf329d0f9dc7e8b0.png |
| zelena salata | Lidl | 3dd060733b1149b4aea6e47d0fb3798d.png |
| grčki jogurt | Lidl | ba72698de7484074a7738c8432c42e44.png |
| kačkavalj | Lidl | 14c6551f6bee4ae2b6f4d60a000b580c.png |
| šunka | Lidl | 2385b516f88b4486a218bc0b386ed92e.png |
| paradajz sos | Lidl | 4789ce07a7d94157900125d8a1cd8b93.png |
| kukuruz | Lidl | a830e9f7017e4840a31e374f03698a59.png |
| pavlaka | Lidl | 345ab508f41d41fea2fe63c6982d9632.png |
| krompir | Lidl | 3f946ca9ac0248b49f60a79826c98bb4.jpg |
| limun | Lidl | f9da6fa3f0a245649f0e37919ca99f70.png |
| sir | Lidl | 40685db11b4f4c2ea92c2a4af1574d07.png |
| kobasice | Lidl | f07651cb49844ef1a755fa1626a261e1.png |
| pavlaka za kuvanje | Lidl | 95f54cd39a964ebbaad1cde93cebe211.png |
| začin c | Cenoteka | 2023/11/zacin-c-500g-655521f6272e9.jpeg |
| šampinjoni | Cenoteka | 2023/11/sampinjoni-400g-6555676dd1276.jpeg |
| kupus | Cenoteka | 2023/11/kupus-mladi-1kg-655522ed57580.jpeg |
| spanać | Cenoteka | 2023/11/frikom-spanac-u-briketima-400g-6555233152cf5.jpeg |
| pomfrit | Cenoteka | 2023/11/frikom-pomfrit-poluprzen-1kg-6555232d56048.jpeg |
| zamrznuto povrće | Cenoteka | 2023/11/frikom-carska-mesavina-400g-65552317546b4.jpeg |
| pasulj | Cenoteka | 2026/01/crveni-pasulj-freshona-425ml-69791cd08a20a.webp |
| tortilje | Cenoteka | 2026/10/novo-tortilla-mexicana-original-8kom-320g-6ac49063d73ee.png |
| pljeskavice | Cenoteka | 2024/04/jokic-dry-aged-burger-400g-661438b511795.png |
| mleveno meso | Wikimedia Commons | Hackfleisch-1.jpg |
| riblji fileti | Cenoteka | 2023/11/oslic-1kg-65553d8910ba4.jpeg |
| maslinovo ulje | Cenoteka | 2023/11/maslinovo-ulje-monini-extra-virgin-1l-655521bff1ab2.jpeg |
| ulje | Cenoteka | 2025/07/ulje-dijamant-1l-6883303779dc9.webp |
| kečap | Lidl | bd4662ab8aff489bb5dd85aab41f47a8.png |
| mlevena paprika | Cenoteka | 2026/03/slatka-paprika-aleva-100g-69c3ad3d9aade.jpeg |
| njoke | Wikimedia Commons | Flickr - cyclonebill - Gnocchi.jpg |
| gauda | Wikimedia Commons | Gouda cheese slices.jpg |
| rendani sir | Wikimedia Commons | Flickr - cyclonebill - Parmesan.jpg |
| lepinjice | Wikimedia Commons | バンズ (6912353717).jpg |
| soja sos | Wikimedia Commons | Soy sauce 2.jpg |
| špargla | Wikimedia Commons | Asparagus Prepped for Cooking.jpg |
| začini | Wikimedia Commons | Set of Spices.jpg |
| začini za shawarmu | Wikimedia Commons | Set of Spices.jpg |
| šitake | Wikimedia Commons | Fresh shiitake mushrooms.jpg |
| burger sos | Wikimedia Commons | Thousand-Island-Dressing.jpg |
| brašno | Cenoteka | 2023/11/brasno-danubius-t-500-1kg-65551d82c6ca1.jpeg |
| kvasac | Cenoteka | 2023/11/suvi-kvasac-c-10g-65551e856113a.jpeg |
| crni pasulj | Wikimedia Commons | Black beans (1126084559).jpg |
| leblebije | Cenoteka | 2026/01/freshona-leblebije-425ml-697b89935bbbb.webp |
| kari začin | Wikimedia Commons | CurryPowder jar.jpg |
| paprike | Wikimedia Commons | Yellow, orange and red bell peppers.jpg |
| sirće | Cenoteka | 2023/11/alkoholno-sirce-nectar-1l-65553d19518b2.jpeg |
| mlevena junetina | Wikimedia Commons | Hackfleisch-1.jpg |
| kuskus | Wikimedia Commons | Couscous.jpg |
| kokošja kocka | Wikimedia Commons | Brühwürfel-1.jpg |
| biber | Cenoteka | 2024/03/biber-c-crni-mleveni-5g-6608495f69338.png |
| njoke sa pečurkama | Wikimedia Commons | Gnocchi mit Rucola und Pilzen (5370762286).jpg |
| burgeri sa jajima | Wikimedia Commons | Mushroom cheeseburger.jpg |
| burger salata | Wikimedia Commons | Taco salad at McLoone's Pier House.jpg |
| shawarme | Wikimedia Commons | Beef Shawarma.jpg |
| pizza | Wikimedia Commons | Sausage, mushroom, onion, jalapeno pizza.jpg |
| chilli | Wikimedia Commons | Chili con carne 1.jpg |
| burrito | Wikimedia Commons | Bean and cheese burrito.jpg |
| riba u rerni | Wikimedia Commons | 100 gram fish fillet (115 grams raw weight).JPG |
| lazanja | Wikimedia Commons | Lasagna.jpg |
| kari piletina | Wikimedia Commons | Chicken curry and rice.jpg |
| slatko-kisela piletina | Wikimedia Commons | Sweet and Sour Chicken.JPG |
| ☆ kuskus i meso | Wikimedia Commons | Grillspyd med couscous (6420125781).jpg |
| riža | KeepItFit | 1408_golden-sun-golden-sun-pirinac-dugog-zrna.png |
