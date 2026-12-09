# Reacti andmevoo veaparandus

Väike Reacti ja Vite'i kursuste kataloog. Rakendusel on otsing, kategooriafilter ja lemmikute haldus, mis töötab Contexti abil. Algses versioonis oli meelega mitu andmete edastamise ja oleku haldamise viga, mis on siin leitud ja parandatud.

## Käivitamine

Vajalik on Node.js.

```bash
npm install
npm run dev
```

Ava terminalis kuvatud kohalik aadress.

## Projekti struktuur

```
.
├── index.html
├── package.json
├── vite.config.js
└── src
    ├── components
    │   ├── CourseCard.jsx
    │   ├── CourseFilters.jsx
    │   ├── CourseList.jsx
    │   └── Header.jsx
    ├── context
    │   └── FavoritesContext.jsx
    ├── App.jsx
    ├── data.js
    ├── main.jsx
    └── style.css
```

## Komponentide hierarhia

```
main.jsx
└── FavoritesProvider
    └── App [C]
        ├── Header [C]
        ├── CourseFilters
        └── CourseList
            └── CourseCard [C]
```

`[C]` tähendab, et komponent loeb lemmikuid Contextist.

## Kuidas andmed liiguvad

**Propsid (ülevalt alla):**

- `data.js` → `App`: kursused ja kategooriad imporditakse.
- `App` → `CourseFilters`: `search`, `category`, `categories`, `showFavorites` ja nende muutmise funktsioonid.
- `App` → `CourseList`: filtreeritud kursuste massiiv `courses`.
- `CourseList` → `CourseCard`: `id`, `title`, `category`, `duration`, `level`.

**Olek (`useState`):**

- `search`, `category` ja `showFavorites` asuvad komponendis `App`, sest neid vajavad nii sisestusväljad (muudavad) kui ka nimekirja arvutus (kasutab). Nende ühine vanem on `App`.
- `favorites` asub komponendis `FavoritesProvider`, sest lemmikuid vajavad `Header`, `App` ja `CourseCard`.

**Context:**

- Context ja Provider asuvad failis `src/context/FavoritesContext.jsx`.
- Provider ümbritseb `App`-i failis `main.jsx`.
- Komponent loeb väärtused nii: `const { favorites, toggleFavorite } = useContext(FavoritesContext);`

Kuvatav nimekiri `visibleCourses` ei ole olek. See arvutatakse igal renderdamisel olekust (`search`, `category`, `showFavorites`, `favorites`), seega ei saa see olekutega vastuollu minna.

## Leitud vead ja parandused

### Viga 1: otsinguväli ei võtnud teksti vastu

**Fail:** `src/App.jsx`

**Probleem:** Otsinguväli oli seotud olekuga `search` (`value={search}`), aga selle `onChange` kutsus funktsiooni `setCategory`, mitte `setSearch`.

**Miks see põhjustas vale tulemuse:** Sisestatud tekst läks olekusse `category`, aga `search` jäi alati tühjaks. Kuna React näitab väljal alati oleku väärtust, jäi väli tühjaks ja midagi ei saanud kirjutada. Samal ajal oli `category` nüüd suvaline tekst, mis ei vastanud ühelegi kursuse kategooriale, seega kategooriafilter viskas kõik kursused välja ja kuvati teade "Ühtegi sobivat kursust ei leitud". Ka rippmenüü muutus tühjaks, sest uus väärtus ei vastanud ühelegi valikule.

**Parandus:** Väli kutsub nüüd `setSearch(event.target.value)`. Otsing ja kategooria on kaks eraldi olekut ja nüüd töötavad need samaaegselt.

### Viga 2: kursusekaardil puudusid pealkiri ja kestus

**Failid:** `src/components/CourseList.jsx` ja `src/components/CourseCard.jsx`

**Probleem:** `CourseList` andis kaardile edasi propsid `courseName` ja `duration`, aga `CourseCard` ootas propse `name` ja `length`. Kategooria, tase ja ID kattusid ning need ilmusid õigesti.

**Miks see põhjustas vale tulemuse:** Kui kaart küsib propsi, mida talle ei antud, on selle väärtus `undefined` ja React ei kuva midagi. Viga ei tulnud, seega oli seda raske märgata. See viga varjas ka teist asja: otsing `P` leidis kaks kursust õigesti pealkirja järgi ("Python andmeanalüüsis" ja "JavaScripti praktiline kursus"), aga pealkirja ei kuvatud, nii et tulemus tundus vale.

**Parandus:** Nimed on ühtlustatud andmete väljadega. `CourseList` annab edasi `title` ja `duration`, `CourseCard` võtab vastu `title` ja `duration` ning kuvab need.

### Viga 3: Provider ümbritses ainult päist

**Fail:** `src/App.jsx`

**Probleem:** `FavoritesProvider` oli ümber ainult komponendi `Header`. `CourseCard` ja `CourseList` asusid Provideri väljaspool.

**Miks see põhjustas vale tulemuse:** Komponent, mis asub Provideri väljaspool, saab konteksti vaikeväärtuse. Algses koodis oli see tühi lemmikute nimekiri ja tühi funktsioon `toggleFavorite`. Lemmiku nupu vajutamine kutsus seda tühja funktsiooni ega muutnud midagi, ja päis ei saanud kunagi uusi andmeid. Viga ei tulnud, sest vaikeväärtus nägi välja nagu päris.

**Parandus:** Provider on tõstetud faili `src/main.jsx` ja ümbritseb kogu `App`-i. Nii saavad `Header`, `CourseCard` ja `App` kõik samast lemmikute nimekirjast lugeda ja seda muuta. Lisaks muutsin konteksti vaikeväärtuse `null`-iks: kui komponent kunagi Providerist välja jääb, tuleb kohe selge viga, mitte vaikne mittetöötamine.

### Viga 4: lemmikute vaade oli alati tühi

**Fail:** `src/App.jsx`

**Probleem:** Kui nupp "Ainult lemmikud" oli sees, anti `CourseList`-ile `visibleCourses.filter(course => false)`. Arvutus `visibleCourses` ei kontrollinud lemmikuid üldse.

**Miks see põhjustas vale tulemuse:** Funktsioon `course => false` tagastab iga kursuse puhul `false`, seega eemaldati kõik kursused. Lemmikute vaade oli alati tühi, ükskõik mitu lemmikut oli märgitud.

**Parandus:** `App` loeb nüüd lemmikuid Contextist (`useContext(FavoritesContext)`) ja `visibleCourses` filtrile on lisatud kolmas tingimus: `const matchesFavorites = !showFavorites || favorites.includes(course.id);`. See sai võimalikuks alles pärast vea 3 parandamist, sest `App` pidi Provideri sees olema. Seetõttu mõjutasid need kaks viga teineteist.

## Muudatused rakenduse struktuuris

1. **Sisestusväljad on eraldi komponendis `CourseFilters`.** `App` tegi korraga liiga palju: hoidis olekut, filtreeris ja joonistas väljad. Olek jäi `App`-i, sest seda vajab ka nimekirja arvutus, ja `CourseFilters` saab väärtused ning muutmise funktsioonid propsidena.
2. **Kategooriad tulevad andmetest.** Varem olid `<option>` read `App.jsx` sees käsitsi kirjutatud, nüüd tuletatakse need failis `data.js` kursustest (`new Set`). Uus kategooria ilmub rippmenüüsse ilma, et `App.jsx` muutuks.
3. **Vormiväljadel on sildid.** Otsingul ja kategoorial on `<label>`, et väljad oleksid selged ka ekraanilugejale. Nupul "Ainult lemmikud" ja lemmiku nupul on `aria-pressed`.
4. **Konteksti vaikeväärtus on `null`.** Provideri puudumine annab kohe vea (vt viga 3).
5. **Otsing eemaldab tühikud** (`trim()`), et tühik lõpus ei peidaks tulemusi.
6. **Lisatud on `vite.config.js`**, et `@vitejs/plugin-react` oleks päriselt kasutusel.

## Testimine

| Kasutusjuht                                                   | Tulemus                                             |
| ------------------------------------------------------------- | --------------------------------------------------- |
| Otsin nime osa järgi (`rea`)                                  | jääb "Reacti alused"                                |
| Valin kategooria `Andmeanalüüs` ja kirjutan otsingusse `visu` | jääb ainult "Andmete visualiseerimine"              |
| Otsin olematut nime (`xyz`)                                   | kuvatakse teade "Ühtegi sobivat kursust ei leitud." |
| Lisan kaks kursust lemmikuks                                  | päise arv on 2 ja nupud näitavad "Lemmik"           |
| Eemaldan ühe lemmiku                                          | päise arv on 1                                      |
| Vajutan "Ainult lemmikud"                                     | nimekirjas on ainult alles jäänud lemmik            |
| Võrdlen päise arvu nimekirjaga                                | arvud klapivad                                      |
| Kontrollin, et kaardil on pealkiri ja kestus                  | kõigil viiel kaardil on mõlemad olemas              |
