# Releases

## 1.70.0 — 2026-12-02
- Modelltests: the button in the top corner goes one page back (‹) instead of closing everything – a running Teil → its pause page → all tests; a Teil's intro or the Auswertung → the test's page → all tests
- only on the page with all tests is it ✕: tests opened from the start page go back to the start page (A1 / B1 · Übungen · Test), never to the Übungen page; tests opened from inside Übungen go back to Übungen
- start.js is gone: the start page asks the section to open its tests directly

## 1.69.0 — 2026-12-02
- A classic start every time the app opens: „Willkommen, Name!“ and two big buttons, A1 (telc · Start Deutsch 1) and B1 (telc · DTZ); then Übungen (the section as before) or Test (its Modelltests), and „‹ Andere Prüfung“ to go back
- no „Überspringen“ any more, and the ☆ Startseite stars in the sections are gone – the start page is the same for everyone

## 1.68.1 — 2026-12-02
- Modelltests: the clock, ❚❚ Pause and ✕ Schließen are back at the top on the phone too; only the part tabs and „Abgeben ›“ stay in the bar at the bottom (now clear of the iPhone's home bar)

## 1.68.0 — 2026-12-02
- Modelltests on the phone: all controls at the bottom, within reach of the thumb – the bar with the section, the clock, ❚❚ Pause and ✕ Schließen, and above it the part tabs (Teil 1 · Teil 2 …, with their time) and „Abgeben ›“ for the part on screen
- on a computer the top bar stays at the top; the part tabs and „Abgeben“ sit in the bottom bar there too

## 1.67.0 — 2026-12-02
- Startseite: a „☆ Startseite“ button in every section's label row (next to „Test“ in A1 / B1, top right in Üben) makes that section the welcome page – one at a time; tap it again (★) to remove it
- With a Startseite, the app opens on a welcome page: „Willkommen, Name!“, the section and its main parts as big buttons – A1 / B1: Übungen · Test; Themen, Wörter, Gespräche, Briefe, Hören: Liste · Karten; Grammatik: Regeln · Satzbau-Test; Sätze: Alltagssätze · Satzbau-Spiel; Üben: Aussprache · Diktat · Verben · Fehlerheft
- „Überspringen ›“ at the bottom right opens the app as before; start.js (shared by all sections) places the star and taps the section's own button for the chosen part

## 1.66.2 — 2026-11-18
- 👁 Aufrufe counted too few: the installed app starts at index.html, so its openings went to /deutsch-lernen/index.html, and the counter read only /deutsch-lernen. Now every opening – website or installed app, with or without ?u= – is counted as /deutsch-lernen, and the counter adds the older ones from both addresses
- the pill also shows this month: „1.234 Aufrufe · 56 im November“ – the month number starts again at 0 on the 1st
- GoatCounter keeps each counter answer for up to 4 hours, so new openings appear with that delay; the total is never shown smaller than the month

## 1.66.1 — 2026-11-18
- The update popup could lock the app: „Jetzt aktualisieren“ sometimes reloaded the old page from the browser's short-term cache (GitHub Pages allows 10 minutes), so the popup came straight back and no tab could be tapped. The update now loads the new page from the server every time (a one-off address, cleaned up at once), and a second try also restarts the offline worker
- never a dead end: if the new version still does not arrive after two tries in a session (no connection, a stubborn cache), the popup offers „Später – die App jetzt weiter benutzen“ and stays away for the rest of that session

## 1.66.0 — 2026-11-18
- A1 Modelltests: three more schwer tests in the telc Start Deutsch 1 format – Modelltest 10 (Umzug, Arbeit, Bank · Bitte um Hilfe beim Umzug), Modelltest 11 (Schule, Supermarkt, Bus und Bahn · Nachricht: Ich komme später) and Modelltest 12 (Amt, Arzt, Freizeit · Nachricht an den Chef); 12 A1 tests now, 6 of them schwer
- hard the A1 way: a time, day, room or price that is corrected in the same sentence, a phone number said wrong first, two options mentioned and both ruled out, ads that differ only in one detail (gebraucht / neu, Wochenende / werktags); every answer explained
- each with a form (Bürgerbüro, Sportverein, Volkshochschule), a short message with its three points checked automatically, and Sprechen with Tom and Lea (Wohnen, Einkaufen, Freizeit)
- tools/check-tests.mjs: A1 expects 3 leicht, 3 mittel, 6 schwer

## 1.65.2 — 2026-11-18
- „Test“ sits in the right corner of the label row; on a phone, where the labels need the whole width, it moves to the right end of the next line, and the labels are never broken in the middle

## 1.65.1 — 2026-11-18
- „Test“ is a button again: the colourful pill with the exam sheet and the gold star, next to the labels, which stay plain coloured words

## 1.65.0 — 2026-11-18
- The labels at the top of each section (A1 · telc · Start Deutsch 1, B1 · telc · DTZ, A1 · A2 · B1 …) are now coloured words with a dot between them instead of coloured boxes that looked like buttons; „Test“ is coloured text with a small outlined exam sheet too – still a tap opens the Modelltests
- A new version is no longer a button in the top bar: a popup „Neue Version verfügbar“ appears with one button, „Jetzt aktualisieren“, and cannot be closed (Escape, the back gesture or a tap beside it bring it straight back). Progress, Meine Angaben and a paused Modelltest stay. The app looks for a new version at start, when the connection comes back, and when it is brought to the front again after an hour

## 1.64.2 — 2026-11-18
- Sprechen Teil 2, colour photos instead of old black-and-white ones: Modelltest 13 (Behörden) – a woman with a form and a man wait in an office (Vitaly Gariev / Unsplash); Modelltest 14 (Gesundheit und Pflege) – a nurse shows a young patient in bed something in a folder (Navy Medicine / Unsplash); descriptions, model answers and rating words to match

## 1.64.1 — 2026-11-18
- Modelltest 3 (Feste feiern), Sprechen Teil 2: a real party now – friends in party hats help blow out the candles on a birthday cake (Vitaly Gariev / Unsplash) instead of a family meal; description, model answer and rating words to match

## 1.64.0 — 2026-11-18
- Sprechen Teil 2 (B1 Modelltests): a real photo to describe instead of a sentence about it – 16 free photos from Unsplash (fotos/, 800 px, about 0,9 MB together), each with the photographer's name and a link under it
- the description of each photo is now only its alt text (for screen readers), so you find the words yourself, as in the exam; the model answer and the words the rating looks for were rewritten to fit what each photo really shows
- the photos are in the offline cache; fotos/README.md lists every photo with its source
- tools/check-tests.mjs: every photo file exists and has a description, a photographer and a link

## 1.63.0 — 2026-11-18
- 👁 Aufrufe in the ⋯ menu: how often the app has been opened, from GoatCounter's public counter – loaded when the menu first opens; hidden offline or while the counter is switched off in GoatCounter
- on a phone the counter gets its own line under the icons, so the menu stays inside the screen

## 1.62.0 — 2026-11-18
- Visitor numbers with GoatCounter (deutsch-lernen.goatcounter.com): every page counts its views anonymously – no cookies, no personal data, nothing from Meine Angaben; not counted on localhost or while offline
- the sections run in frames inside the app, which GoatCounter skips, so the app counts each section as an event the first time it is opened in a session („Bereich: B1 · DTZ“ …) – you see which parts are used
- Meine Angaben says so in one sentence

## 1.61.0 — 2026-11-18
- B1 Modelltests: four more schwer tests on the topics that come up again and again in the DTZ – Modelltest 13 (Ausländerbehörde, Integrationskurs, Einbürgerung · Termin bei der Ausländerbehörde / Fehlzeiten im Kurs), Modelltest 14 (Krankenhaus, Pflege, Apotheke · Beschwerde an ein Krankenhaus / Bitte an den Pflegedienst), Modelltest 15 (Wohnungssuche, Nebenkosten, Reparaturen · Nebenkostenabrechnung / Antwort auf eine Wohnungsanzeige) and Modelltest 16 (Bahn, Reisen, Freizeit · Entschädigung für eine Verspätung / Abmeldung vom Sportverein); 16 B1 tests now, 10 of them schwer
- original texts in the DTZ format, not copies of real exam papers; the facts in the reading texts (Einbürgerung, elektronische Patientenakte, Mieterhöhung, Fahrgastrechte, Deutschlandticket) are as of 2026
- tools/check-tests.mjs: B1 expects 3 leicht, 3 mittel, 10 schwer

## 1.60.0 — 2026-11-18
- B1 Modelltests: three more schwer tests – Modelltest 10 (Verträge, Bank, Versicherung · Handyvertrag kündigen / Wasserschaden an die Nachbarin), Modelltest 11 (Kita, Ehrenamt, Umzug · Abholzeit an die Kita / Bewerbung für ein Ehrenamt) and Modelltest 12 (Arbeitsrecht, Weiterbildung, Umwelt · Überstunden an den Arbeitgeber / Spielplatz an die Stadt); 12 B1 tests now, 6 of them schwer
- the new ones are the hardest yet: longer recordings and texts, answers in other words, and traps – a date or time that changes in the message, an option that is said but then corrected, a word from the text in the wrong answer; Sprachbausteine with sondern, sodass, ob, Relativpronomen and fixed phrases (zur Verfügung stehen, aus betrieblichen Gründen)
- every Hören and Lesen answer explained, both letters with model and Leitpunkt check, Sprechen with partner and model answers as in the other tests
- tools/check-tests.mjs: B1 expects 3 leicht, 3 mittel, 6 schwer

## 1.59.1 — 2026-11-14
- Updating no longer clears the expense tracker's and the barcode scanner's offline copies: the three apps share one website, and the Update button and the offline worker now touch only Deutsch lernen's own cache and worker

## 1.59.0 — 2026-11-14
- New tab „Üben“ (🎯, last in the bar) with four parts: 🎙️ Aussprache · ✍️ Diktat · 🔁 Verben · 📒 Fehlerheft
- 🎙️ Aussprache: a sentence from the Alltagssätze or the Satzbau sentences (A1 / A2 / B1) with its English; ▶ Anhören and 🐢 Langsam, then 🎙️ Sprechen – the browser's speech recognition (de-DE) listens and every word turns green (understood) or red (with what was heard under it); loose about capitals, punctuation, ä/ae, ß/ss, numbers as digits and compounds heard as two words. Where the browser has no speech recognition (often Chrome on the iPhone) or it is refused, a box for the keyboard's 🎙 dictation takes its place, and the page says so
- ✍️ Diktat, A1 / A2 / B1 from the Satzbau sentences: hear it (normal or slow), type it, „Prüfen“ – every difference word by word: ä ö ü ß (also „ue“ for ü), capital letters (nouns, Sie, the start), wrong spelling, missing and extra words, missing or wrong punctuation, each with a short reason; keys ä ö ü ß Ä Ö Ü under the box for keyboards without them
- 🔁 Verben: rounds of 10 – person + verb → the form in Präsens, Perfekt (haben/sein + Partizip II) or Präteritum; choose tenses and regular / irregular / separable; score, streak, the misses at the end and „Nur die Fehler nochmal“; a hint for each miss (sein for movement and change, ge- in the middle of separable verbs, -te endings, vowel change with du and er). 125 verbs: those of Wörter erkennen plus 15 everyday ones (aufstehen, ankommen, einkaufen, fernsehen …)
- 📒 Fehlerheft: every wrong answer from the Modelltests (Hören, Lesen, Sprachbausteine, the Formular), the Satzbau-Spiel, the Grammatik Satzbau-Tests, Diktat and Verben, with the right answer, your answer, the reason and where it came from (recordings and texts included). „Wiederholen“ asks up to 12 again – as a choice, a word, a sentence to build from its blocks, or a dictation; right twice and it leaves the notebook. Filter by source, delete single ones; on this device only (dl:fehler)
- Tagesplan: a verb round counts 5 for 🧩 Grammatik anwenden, each right answer in the Fehlerheft 1; every sentence checked in Aussprache counts for 🎧 Hören und nachsprechen; a 📒 row shows how many mistakes wait, with „Wiederholen“
- Wörter erkennen: regular verbs on -s/-z had a wrong du-form in the table (du verpassst, du benutzst) – now du verpasst, du benutzt
- tools/check-ueben.mjs checks the Diktat and Aussprache comparisons, the sentences and the verb tables

## 1.58.1 — 2026-11-11
- Wörter › Häufig: the sample sentences use the word as the list writes it – „Leben“ gets sentences with das Leben, no longer ones with the verb leben, and „essen“ ones with the verb – wherever such a sentence exists (all but 46 of the 10.000 words)

## 1.58.0 — 2026-11-11
- Wörter › Häufig, by word type: a row of chips – Alle, Nomen, Verben, Adjektive, Adverbien, Pronomen, Artikel, Präpositionen, Konjunktionen, Zahlwörter, Partikeln – each with how many of its kind the chosen Top list holds; tap one to see only those (remembered on this phone). Every tile carries a dot in its type's colour, the colours of the texts
- the popup names the word type and, where the dictionary knows it, the base form (fuhr → fahren, besser → gut) and a noun's article and plural (der Mann · die Kinder, Plural von das Kind · die Leute, nur Plural)
- word types, base forms and genders come from LanguageTool's German tagger dictionary (Morphy data, CC-BY-SA 4.0), read by tools/make-haeufig.mjs; it also names first names and surnames, so about a hundred more of them are gone from the list
- Wörter › Häufig, a nicer look: a banner with a progress bar („12 von 100 angesehen“), the sizes on one rail, every step of the list as a band with its own colour and name (Die Basis, Jeden Tag … Ungefähr B1 …), word tiles with a number badge that turns into ✓ once opened (remembered on this phone), and a popup with rank, band, a frequency bar and the sentences as cards

## 1.57.0 — 2026-11-11
- Wörter: new view „Häufig“ next to „Texte“ – the most frequent German words as Top 50 / 100 / 200 / 500 / 1.000 / 2.000 / 5.000 / 10.000, most frequent first; tap a word for up to three sample sentences on B1 level with ▶, the word marked, and its English meaning
- haeufig-data.js made by tools/make-haeufig.mjs from FrequencyWords (OpenSubtitles, CC-BY-SA 4.0) and Tatoeba (CC-BY 2.0 FR): names and English are filtered out, sentences already in the app come first with their English, the rest translate on tap (EN); the file loads only when the view is opened

## 1.56.2 — 2026-11-03
- Tagesplan: the daily calendar reminder is removed again (section, reminder/*.ics and tools/make-reminders.mjs) – the plan stays clean

## 1.56.1 — 2026-11-03
- Tagesplan: catching up and working ahead only within the current week (Monday to Sunday) – ‹ › stop at Monday and Sunday, and the week row always shows this week

## 1.56.0 — 2026-11-03
- Tagesplan: ⏰ daily reminder – pick a time (06:00–22:30) and tap „📅 Zum Kalender“: the phone's calendar gets a daily 30-minute „🔥 Deutsch lernen: Tagesplan“ event with an alarm, so it rings every day even when the app is closed (a static site has no server for push messages)
- reminder/HH-MM.ics made by tools/make-reminders.mjs (daily repeat, local time, alarm at the start, link to the app); the plan remembers the chosen time and, after a change, says to delete the old one in the calendar

## 1.55.0 — 2026-11-03
- Tagesplan: choose the day you practise for – ‹ › in the plan or a tap on a day of the week, up to 7 days back (catch up a missed day: the streak counts it again) and 7 days ahead (work in advance)
- While another day is chosen, everything you practise counts for that day: a dashed note „⏪ Du holst Montag, 2.11. nach“ / „⏩ Du übst schon für …“ with „Zurück zu heute“, and the 🔥 chip shows the day („Mo 1/4“, dashed); the app always starts on today
- That day's topic, question and diary entry; days ahead count for the streak once they arrive. Each day now has its own plan (dl:plans; today's progress from before is kept)

## 1.54.0 — 2026-11-03
- Tagesplan is now a 30-minute routine for everyday German, no Modelltests: 🃏 Wiederholen (8 min, 20 Karten) · 🎧 Hören und nachsprechen (10 min, 15 Sätze) · 🧩 Grammatik anwenden (7 min, 10 Satzbau-Sätze) · 🗣️ Dein Deutsch (5 min, 3 eigene Sätze)
- 🗣️ Dein Deutsch: write – or dictate with the keyboard microphone – three sentences about your day, right in the plan; a question for each day's topic, ▶ Vorlesen, and every day's text kept as a diary („📔 Mein Tagebuch“) to see your progress
- A topic for each weekday (Mo Alltag · Di Arbeit · Mi Familie und Freizeit · Do Wohnen und Nachbarn · Fr Meinung sagen · Sa Freie Wahl · So Ruhetag – only 10 minutes of review make a full day)
- Streak with a minimum: any one block keeps it (a bad day still counts), all four make a full day – the week shows full days filled and kept days as a ring; after a missed day: „nur nie zweimal hintereinander“
- The Modelltests no longer feed the plan; the weekly test goal is gone

## 1.53.0 — 2026-11-03
- Tagesplan with a streak: a 🔥 chip in the top bar shows the days in a row and today's progress (2/4); a tap opens the plan – four short tasks a day (about 40 minutes): 🃏 20 Karten, 🎧 15 Sätze hören und laut nachsprechen, 🧩 10 Sätze im Satzbau-Spiel, ✍️ ein Brief im Modelltest oder 3 Sprechantworten – plus once a week a whole Modelltest
- The tasks tick themselves: the sections report each new card, every sentence read aloud, every finished Satzbau sentence, a written letter (20+ words), a spoken answer and a finished Modelltest; what was done elsewhere (course, Tandem) is ticked by hand with the circle
- A day with all four counts for the streak; the dialog shows the week (Mo–So), the record and a learning tip of the day; „Los“ opens the right section (the Modelltest last used, A1 or B1). Everything stays on the device

## 1.52.0 — 2026-11-03
- Offline badge: when the phone has no internet, a small amber „Offline“ appears next to the version number; it goes away by itself when the connection is back (and the app then looks for a new version)
- A tap on the badge – or on the version number while offline – says what still works (practice, games, Modelltests) and what needs internet (translating, the LanguageTool check, often speech recognition, updates)

## 1.51.2 — 2026-11-03
- Hören (A1 and B1 Modelltests): all 105 questions that had no explanation now show why on the result page – the deciding sentence from the recording, and where there is a trap, why the other option is wrong („„Nein, mit dem Fahrrad.“ – nicht mit dem Bus“)
- Every answer key checked against its recording – all correct; tools/check-tests.mjs now requires an explanation for every Hören and Lesen question

## 1.51.1 — 2026-11-03
- Satzbau: the level badge (A1 / A2 / B1) now stands right next to the sentence („I’d rather have a tea.“ B1) instead of next to „Satz 1 von 5“

## 1.51.0 — 2026-11-03
- Satzbau: every sentence shows its level – a small A1 / A2 / B1 badge next to „Satz 3 von 10“ and in the list at the end of a round; the long levels count as their level (A1+ = A1 …)
- Grammatik Satzbau-Tests: each sentence gets the level of the hardest grammar in it (A1 Präsens, Modalverben, Fragen · A2 Perfekt, weil/dass/wenn, Dativ, reflexiv · B1 Passiv, Konjunktiv II, Relativsatz, Plusquamperfekt, obwohl/nachdem …); the end of a test shows the mix („A1 ×1 A2 ×1 B1 ×3“), and the 🧩 icon says the topic’s range („Niveau A1–B1“)

## 1.50.0 — 2026-10-31
- New practice part in A1 and B1 Hören, „Aus dem Alltag – Durchsagen und Ansagen“: 10 more each, read aloud like the exam texts, not counted as an exam part
- A1: train delay to work out, U-Bahn exit side, gate change „nicht A 12, sondern A 22“, supermarket closing, doctor's holiday voicemail, hotline menu, parcel service, Kita calling, offer, weather
- B1 (DTZ): ICE Wagenreihung, Bürgeramt waiting numbers, health-insurance hold message, property manager changing the day, traffic news, Jobcenter, product recall, Kinderarzt recording, power cut, a pharmacy dialogue in two voices

## 1.49.0 — 2026-10-31
- Lesen with real-life ads and notices: every ad and notice is drawn as a pinned sheet of paper, one sheet per ad
- A1 Teil 2 and 3 rewritten with the wording of real ads and signs: VB, WG-Zimmer vs. 2-Zi.-Whg., EBK, KM + NK, (m/w/d), Minijob, Ruhetag, „gültig bis … solange der Vorrat reicht“, Parkscheibe, Ersatzhaltestelle
- B1 (DTZ) Teil 2 ads a–h and Teil 3 notices rewritten the same way
- New practice part in A1 and B1 Lesen, „Aus dem Alltag – Anzeigen und Aushänge“: 10 more each (A1 richtig/falsch, B1 a/b/c), not counted as an exam part – flat ads with KM/NK/Kaution/WBS, small print on a phone contract, job ads, product recall, Hausordnung, gym cancellation, Schienenersatzverkehr, Kita letter, meter reading, „zu verschenken“
- Fix: „&“ showed as „&amp;“ in texts (e.g. „Beruf & Computer“ in B1 Lesen Teil 1)

## 1.48.5 — 2026-10-19
- Lesen (A1 and B1 Modelltests) checked: all 18 tests, every answer key verified against its text – all correct
- 101 Lesen questions had no explanation on the result page; now every Lesen answer shows why, with the sentence from the text („Kinder unter 6 Jahren: Eintritt frei“ …)
- tools/check-tests.mjs: a Lesen question without an explanation is now an error

## 1.48.4 — 2026-10-19
- Schreiben B1 – fairer automatic marking (Kommunikative Gestaltung): even the model letters lost 5–10 of 15 points. Fixed: a date like „am 3. Mai“ or „z. B.“ no longer splits a sentence; usual closings count („Bitte sagen Sie uns Bescheid“, „Ich bin erreichbar …“, or a final question / request); „Liebe Frau Meier“ with Sie is correct formal style; 3 different linking words are enough for about 80 words (2 = half)
- Model letters improved where they lacked a closing sentence or linking words – all 27 model letters (A1 and B1, Aufgabe A and B) now reach full marks, so they show what a full-mark letter looks like
- Schreiben A1 Teil 1 (form): fair like an examiner – „in Darmstadt“, „zwei Kinder“, „42 Jahre alt“ or „Rumaenien“ (typed without ä) count as right

## 1.48.3 — 2026-10-19
- Sprechen (B1 and A1): if the phone stops listening during a long answer and does not allow listening again, the live text now says so („⏸ Das Handy hört nicht mehr zu – tippe ■ Stopp“) instead of silently ignoring what you say next; your text up to there is kept
- Checked: all B1 Sprechen parts use the fixed recording from 1.48.2; a long B1 answer is saved completely even when Safari ends its listening session in the middle

## 1.48.2 — 2026-10-19
- Fix: recording in Sprechen (A1 and B1 Modelltests), above all on phones. Phones give the microphone to one user at a time – the sound recorder and the speech recognition ran together, so one of them stayed empty. On iPhone and Android the speech recognition now listens alone (your words appear live); on a computer both still work together
- iPhone: one listening session until ■ Stopp, the last words are waited for; if Safari blocks the speech recognition (Diktierfunktion off, or the app opened from the home screen) the sound is recorded instead, with a clear hint how to switch it on – and the answer is rated by you instead of counting 0 points
- Android: listening goes on after a pause, and repeated words („ich heiße ich heiße …“) are merged away
- The pages in the app frame may now use the microphone (needed on iPhone)

## 1.48.1 — 2026-10-19
- Fix: Hören in the Modelltests on phones. Android often never reports that speech has started; the app then cut the recording off after the first line (often just the question), started it again, and gave the play back („Kein Ton – nochmal tippen“) – so recordings sounded wrong and could be played without limit. Now a recording that the phone is speaking is never cut off or restarted, the whole conversation plays once per tap, and a play is given back at most once per recording (only when the device really stayed silent)
- The same fix helps everywhere texts are read aloud with ▶ (A1/B1 practice, Alltag)

## 1.48.0 — 2026-10-16
- Satzbau-Spiel: ‹ › buttons (and the dots, and the arrow keys) move between the sentences of a round – a finished sentence shows its result and explanation again, an unfinished one can be skipped and built later; „Weiter“ goes to the next open sentence, the result comes when all ten are done
- After two wrong tries your answer stays in the box (green = right place, red = wrong place) and the right solution is shown below it as blocks
- Every sentence now gets its own explanation „Warum diese Reihenfolge?“ – clause by clause: position 1, the verb, the end of the sentence (Satzklammer), subordinate and relative clauses, nicht, the middle field – plus a 💡 tip for the rule (German with English); the tip also appears after the first wrong try and with 💡 Tipp
- Works the same in the Grammatik topic tests

## 1.47.0 — 2026-10-15
- Satzbau-Spiel: longer sentences in every level – A1 at least 7 words, A2 at least 10, B1 at least 13 (all 600 sentences of the 20 sets per level rewritten); A2+ and B1+ follow the same minimums
- Same grammar rules and the same mix per set as before; sentences still accept their other correct word orders, and the long-level sentences still fit their paragraph

## 1.46.0 — 2026-10-15
- Satzbau-Spiel: three new levels with long sentences – A1+, A2+ and B1+, 10 sets each (300 sentences, 9–15 words, mostly two clauses with und / aber / denn / weil / dass / wenn / obwohl / Relativsatz)
- A2+ and B1+: every sentence stands in a short paragraph – build the missing sentence from its blocks; once it is right, it appears in its place in the text
- Grammatik Satzbau-Tests: 10 paragraph tasks per topic (380 new long sentences); every test now has 2 long sentences in a paragraph and 3 short ones

## 1.45.2 — 2026-10-15
- Fix: the Satzbau game no longer freezes after switching to another app. If the phone cancelled a touch (app switch, home gesture, a call) while a finger was on a block, a ghost block stayed on screen and the next tap – often on ✕ – was swallowed; now a cancelled touch simply ends the drag, and every tap works right away

## 1.45.1 — 2026-10-15
- Grammatik: the 🧩 test icon no longer shows a ▶ – a running test is a small orange dot, your best score a small green badge; the icon now always sits at the right end of the topic’s title line (it used to drop onto its own line for long topic names)

## 1.45.0 — 2026-10-15
- Grammatik Satzbau-Tests: 30 sentences for every topic (380 new, 1140 in all) – six completely fresh tests per topic before a sentence comes back

## 1.44.0 — 2026-10-15
- Satzbau-Spiel: 20 sets per level instead of 10 – 300 new sentences (600 in all), so „Neues Spiel“ gives fresh sets for much longer; a round stays 10 sentences
- Grammatik: the Satzbau-Test is now a small 🧩 icon next to the topic name – the badge shows ▶ while a test is running or your best score; press and hold (or rest the mouse on it) to see what it does

## 1.43.1 — 2026-10-15
- Fix: the Satzbau game and the grammar tests no longer freeze. Closing (✕ or Fertig) really closes them – before, the game stayed on screen and blocked every tap; a finished test no longer comes back as „Test fortsetzen“
- Switching tabs or using the back button during a game, a grammar test, a Modelltest or the cards gives the app its bars back; coming back reopens the game exactly where you were
- The first-visit help tour no longer appears on top of the game

## 1.43.0 — 2026-10-14
- Grammatik Satzbau-Tests: 20 sentences for every topic (380 new, 760 in all) – four completely fresh tests per topic; after that the sentences come in new mixes, and two tests in a row never share a sentence

## 1.42.0 — 2026-10-14
- Grammatik: every topic has a 🧩 Satzbau-Test – build 5 sentences that use that topic’s grammar (Präpositionen, Relativsätze, Passiv, Zahlen …), with timer, hint, second try and the grammar point explained after each sentence; score out of 5 and your best result per topic on the button
- 380 new sentences (10 per topic): the next test takes the five you haven’t had; a test you leave halfway shows „▶ Test fortsetzen“

## 1.41.0 — 2026-10-14
- Satzbau-Spiel: a stopwatch per set ⏱ – it runs only while you build a sentence (not while you read the result, not while the game is closed), continues on „Weiterspielen“; every sentence shows its time in the result, every set its best time
- Bestenliste per level 🏆: ranked by points, then time, with 🥇🥈🥉, name, set and date; after each set you see your place. Kept on this device – everyone who plays on it can enter their name (✎ Name ändern) and compete

## 1.40.0 — 2026-10-14
- Satzbau-Spiel: 10 sets of 10 sentences per level – 300 sentences (was 90). „Neues Spiel“ always takes a set you haven’t played yet (after all ten: your weakest one), so a new game is never a repeat
- A game you leave in the middle is saved after every move: „▶ Weiterspielen“ on the card and in the overview continues exactly where you stopped
- New overview per level: every set with its stars and best score, the running set marked; after a set: „Neues Set“, „Set nochmal“ or the overview

## 1.39.0 — 2026-10-14
- New: Satzbau-Spiel – build German sentences from scrambled blocks (tap or drag them into place). 10 sentences per round, A1 / A2 / B1 (90 sentences): 1 point when right at once, ½ with a hint or on the second try; wrong blocks turn red, then the right order and the word-order rule (Verb auf Position 2, Satzklammer, Nebensatz …) – with a streak 🔥, stars, best score per level and the sentence read aloud. On the Sätze page and under Grammatik → Wortstellung
- Three new grammar topics: Verben im Präsens (endings, sein / haben / werden / wissen), Zahlen (numbers, ordinals, prices, fractions) and dieser · jener · welcher – each with examples and tips

## 1.38.0 — 2026-10-12
- Modelltests by difficulty: nine per level – 3 Leicht, 3 Mittel, 3 Schwer – grouped on the overview with a short explanation, a badge on every card and on the result page. The existing tests were measured (text length, sentence length, subordinate clauses, paraphrased answers, wrong options that appear in the text) and sorted; tests are renumbered 1–9 from easy to hard (ids unchanged, saved results stay)
- New: two hard A1 tests and two hard B1 (DTZ) tests – answers that change mid-conversation, traps, small calculations, paraphrased questions, longer texts; B1 with falls/obwohl/Relativsätze/Konjunktiv II in the gap text. Writing keys for the new A1 tasks; all new model letters pass the app’s own checks

## 1.37.1 — 2026-10-12
- A1/B1: Lösung off means no solution at all – also in Übungsmodus (it showed blurred). Lösung on + Übungsmodus: covered, tap to uncover; Lösung on alone: open. Tour and hold texts say so

## 1.37.0 — 2026-10-12
- Every tab explains its buttons without any extra button: press and hold a button (or rest the mouse on it) and a bubble says what it does – letting go does not press it
- A short tour the first time a tab is opened points at each button in turn (Weiter / Überspringen); Gespräche, Briefe, Hören and Grammatik/Sätze show a second short tour the first time a situation or item is opened. ⋯ → Tour replays it for the open tab
- A1/B1: the ? button is gone

## 1.36.0 — 2026-10-12
- Alltag (Hören scenes, Gespräche, Briefe, voice preview) speaks through speak.js too: sentence by sentence, never hangs, retries a sentence that does not start; the light-blue read-along follows across split sentences. Flipping Hören cards no longer cuts the running scene (it used to stop the speech and the scene waited forever)
- speak.js waits 120 ms after a stop before speaking (phone voices stutter otherwise) – now for A1/B1 and the tests too
- Feedback: e-mail only – „E-Mail-Entwurf öffnen“ (your mail app) or „In Gmail öffnen“ opens a ready draft to the team; then „Gesendet ✓“ clears it. GitHub removed

## 1.35.0 — 2026-10-12
- A1/B1: Übungsmodus is on by default, EN and Lösung off. In Übungsmodus each solution is covered until tapped; Lösung on opens all solutions at once
- A1/B1: a round ? at the start of the tool row explains every button as it looks (Karten, EN, Lösung, Übungsmodus, Mehrere Wörter, Test, ▶, Englisch zeigen, tap a word, [Platzhalter], the Prüfungsteile, ⋯) in German with English; it pulses until opened once
- Übungsmodus button readable when on in dark mode
- A1/B1: the Hören / Lesen / Schreiben / Sprechen nav shows German only, smaller, as rounded squares
- Full screen removed. New Feedback in the ⋯ row: Feedback / Fehler / Idee, the message (draft kept), optional technical info (version, section, device), sent by e-mail or as a GitHub issue

## 1.34.0 — 2026-10-12
- Modelltests keep their progress per test: do only Hören today and Lesen, Schreiben or Sprechen later, in any order – several tests can be in progress at once. Every test card shows Noch nicht begonnen / In Arbeit / Fertig and ✓ fertig · ● pausiert · ○ noch offen per Prüfungsteil with its mark, plus Weitermachen, Auswertung bisher and Neu beginnen
- Results show the pass mark of every Prüfungsteil done (A1: 60 % of its points; B1/DTZ: B1/A2 thresholds) and the combined line once two or more are done (A1: Zusammen …, at the end Gesamt; DTZ: Hören + Lesen zusammen, B1 ab 33 / A2 ab 20 of 45). Looking at the result no longer ends the test
- Hören no longer gets stuck: new speak.js reads A1/B1 practice and Modelltest texts sentence by sentence, keeps every utterance until it ends (Chrome lost the end event, the ▶ stayed on), retries a sentence that does not start (Safari), and moves on if the browser goes silent. In a Modelltest a play that produced no sound does not count (Kein Ton – nochmal tippen)
- Hören (blue), Lesen (green), Schreiben (orange), Sprechen (purple) have their own colour in the tests and on the A1/B1 practice pages; the running Prüfungsteil colours the whole test, and the practice nav fills the part you are reading

## 1.33.1 — 2026-10-12
- B1 Hören follows the telc pattern: Teil 1 (Ansagen am Telefon), Teil 3 (Gespräche) and Teil 4 (Aussagen) are heard twice, only Teil 2 (Radio) once – in all 7 Modelltests (▶ noch 2×) and in the instructions and exam info on the B1 page

## 1.33.0 — 2026-10-12
- Hören: 10 new everyday announcements (now 36 scenes, 144 questions) – Supermarkt vor Ladenschluss, Hotel-Informationen (Probealarm, Sauna, Frühstück), Wartezimmer beim Arzt, Wartenummern im Bürgeramt, Verkehrsmeldungen im Radio, Wochenend-Tipps im Radio, Flughafen (Gepäck, Verspätung, Flüssigkeiten), U-Bahn (Haltestelle, Bauarbeiten, Fahrkarten), Hotline-Menü am Telefon, Anrufbeantworter der Schule – each with gong / ring / beep, background sound, 4 exam-style questions and English

## 1.32.0 — 2026-10-12
- Alltagssätze for B1: every situation now has at least 6 groups and about 30 phrases – 44 new groups, 220 new phrases (now 111 groups, 552 phrases). New for example: sich vorstellen and Gäste empfangen, Sprache und Hobbys, Wertschätzung, Meinung sagen und widersprechen, zusagen, Dauer und Datum, Taxi und Zugausfall, Urlaub, Feiertage, Neuigkeiten, Nachbarn, Anstoßen, Beileid, das Thema wechseln und ein Gespräch beenden, Mailbox und Videoanruf, Termin am Telefon, Gesundheit, gute und schlechte Laune, Erlaubnis und Leihen, Hilfe bei Ämtern, höflich beschweren, im Geschäft, Preise, Umtausch und Pfand, im Restaurant, Schichten, Urlaub und Krankmeldung, neu im Job, Feedback, morgens und abends, Haushalt und Besuch

## 1.31.0 — 2026-10-12
- Alltagssätze: two new situations, 65 more phrases (now 18 situations, 332 phrases) – Im Büro (Hast du kurz eine Minute?, Wie läuft's?, Können wir kurz sprechen?, Gute Frage!, Bis wann brauchst du das?, Ist erledigt!, Anbei finden Sie …, Ich setze dich in Kopie, Mein Computer hängt) and Mit Freunden (Na, alles gut?, Krass!, Echt jetzt?, Kein Ding!, Lust auf Kino?, Ich hol dich ab, Das geht auf mich, Ich drück dir die Daumen!, Mach dir keinen Kopf; colloquial words like Bock, kaputt, pleite are labelled umgangssprachlich)

## 1.30.0 — 2026-10-11
- Grammatik: every one of the 35 topics now has a „💡 Tipps & typische Fehler“ box under its intro – 123 tips in all: memory tricks (aus, bei, mit, nach, seit, von, zu · DOGFU · TeKaMoLo …) and the most common B1 mistakes as ✗ wrong → ✓ right (…, weil ich habe → …, weil ich habe … am Ende; Ich habe nach Berlin gefahren → bin; Ich helfe dich → dir …), in German and English
- Examples that are correct but less natural are marked „geht, aber besser“ instead of ✗; the box is open by default and remembers if you close it

## 1.29.0 — 2026-10-11
- Alltagssätze: 7 new situations and about 120 more phrases (now 16 situations, 267 phrases) – Über mich (Woher kommst du? Was machst du beruflich?), Zeit & Termine (Ich bin spät dran, Wann passt es Ihnen?, Können wir das verschieben?), Unterwegs (Wie komme ich zum …?, Ist hier noch frei?, Muss ich umsteigen?), Wetter & Wochenende (Wie war dein Wochenende?), Telefon & Nachrichten (Kann ich etwas ausrichten?, Bin gut angekommen!), Wie es mir geht (Mir ist kalt, Ich habe keine Lust, Keine Sorge!), Zu Hause (Das Essen ist fertig!, Ich bin satt)
- New groups in existing situations: Unsicher sein (Kommt darauf an, Keine Ahnung) and Absagen (Leider kann ich nicht, Vielleicht ein anderes Mal)

## 1.28.0 — 2026-10-11
- New tab **Alltagssätze** (Sätze): about 150 everyday phrases in 9 situations – Hallo & Tschüss (Bis später!, Auf Wiederhören), Danke & Entschuldigung (Danke für Ihr Verständnis, Gern geschehen, Tut mir leid), Gefallen & Meinung (Das gefällt mir, Klingt gut, Schade), Vorschläge & Treffen (Los geht's!, Wollen wir …?, Ich freue mich darauf, dich zu sehen), Wünsche & Glückwünsche, Im Gespräch (Wie bitte?, Moment mal), Bitten & Hilfe, Einkaufen & Restaurant (Stimmt so), Bei der Arbeit (Mahlzeit!, Ich kümmere mich darum)
- Every phrase sits in a short example sentence, with ▶ read-aloud, English, tap-to-translate and Karten – the same layout as Grammatik

## 1.27.0 — 2026-10-11
- Briefe: 10 new letters (now 34) – formal: Jobcenter (Bildungsgutschein), Vermieter (Erlaubnis für einen Hund), Schule (Klassenfahrt, Ratenzahlung), Deutsche Bahn (Entschädigung für Verspätung), Arztpraxis (Befund anfordern), Sportverein (Kind anmelden), Stadtwerke (Nachzahlung und Abschlag); informal: Glückwunsch zur Geburt, Nachbarin (Blumen gießen im Urlaub), Freunde (Hilfe beim Umzug) – each with task, Leitpunkte, English, Wichtige Sätze and your own details filled in

## 1.26.0 — 2026-10-11
- Gespräche: 10 new everyday dialogues (now 34) – Jobcenter (Bildungsgutschein), Kita-Platz anmelden, Familienkasse (Kindergeld fehlt), Krankenkasse (neue Karte, neue Adresse), sich beim Chef krank melden, Integrationskurs anmelden, Fundbüro, Handyvertrag kündigen und neu abschließen, Schicht mit einer Kollegin tauschen, Fahrrad gestohlen bei der Polizei – each with situation, English, Wichtige Sätze and male / female voices

## 1.25.1 — 2026-10-11
- Wörter: a „?“ at the start of the S·V·O key explains AkkO and DatO – Wen oder was? / Wem?, examples, both in one sentence, how the article shows it (der → den / dem), and which verbs always take the dative; in German and English

## 1.25.0 — 2026-10-11
- Wörter: new optional S·V·O button – every sentence part gets a small coloured label after its last word (S Subjekt, V Verb, AkkO, DatO, PräpO, Adv, Gen, Präd, Attr, Konj), with a one-line key; off by default, remembered on your phone, also in Karten; hidden in Übungsmodus so it doesn't give answers away

## 1.24.0 — 2026-10-11
- Grammatik: eight new topics that were missing for B1 / DTZ, each with example sentences, English and read-aloud – Zeitangaben (um / am / im, Datum, Uhrzeit, vor / seit / in, wie oft), stellen – stehen (legen / liegen, setzen / sitzen, hängen), Partizip als Adjektiv, Nomen-Verb-Verbindungen (einen Antrag stellen, Bescheid geben, zur Verfügung stehen …), Imperativ, Fragewörter (welcher / was für ein, mit wem / womit), Plural, Possessivartikel (sein / ihr, Endungen)
- They sit next to the topics they belong to; Grammatik now has 35 topics, 334 items and about 1450 sentences

## 1.23.0 — 2026-10-11
- Grammatik: new topic **Artikel** (der, die, das) after Wortbildung – 26 items with example sentences, English and read-aloud: how to find the article (people, compounds, reading it from the sentence, plural, how to learn), der / die / das by ending and meaning, exceptions and traps (der See / die See …)
- Spickzettel (cheat sheet) at the top of the topic: six steps, then der in blue, die in red, das in green – endings and meaning groups, ●●● how sure each rule is, and the exceptions
- Artikel-Finder: type any noun (or an English word) – it says which rule fits, also for compound words (Geburtstags|feier → die), then checks the dictionary for the real article and plural and tells you when it is an exception

## 1.22.3 — 2026-10-11
- Fairer marking of Formale Richtigkeit (B1), as a telc examiner would: punctuation and letter-format slips (e.g. a comma after „Viele Grüße“) are still shown and explained but marked „kein Punktabzug“, and the same mistake made again counts only once („schon gezählt“)

## 1.22.2 — 2026-10-11
- A1 sample letters are now written the right way: greeting on its own line, „Viele Grüße“ / „Mit freundlichen Grüßen“ without a comma, your name on the next line (DIN 5008, like the B1 letters and Briefe); the A1 reading texts too
- Schreiben: a comma after the sign-off is explained clearly („Nach dem Gruß steht kein Komma“), and „Viele Gruße“ without ü is caught even offline

## 1.22.1 — 2026-10-11
- Schreiben: the mistakes are explained right under your text – number by number, wrong word → correction, with a plain reason in German and English (capital letters, missing umlauts, English words, word order of letters, endings, einladen + Akkusativ, sich freuen …); the best correction comes first (Getränke, not gedrängt)
- „Liebe große“ is recognised as a misspelled „Liebe Grüße“, and your name under the letter is no longer marked as a mistake; „5uhr“ is checked too

## 1.22.0 — 2026-10-11
- B1 practice exercises now follow the DTZ too: Hören in 4 Teile (Ansagen, Radio, Gespräche with richtig/falsch + a/b/c, Meinungen), Lesen in 5 Teile (Wegweiser, Anzeigen with x, kurze Texte, längerer Text, Brief mit Lücken), Schreiben with four DTZ-style model letters and phrases, Sprechen in 3 Teile (über sich sprechen, Foto und Erfahrungen, gemeinsam planen) – all with English, solutions and read-aloud
- The exam lines show DTZ facts: 45 tasks for Hören and Lesen together, Schreiben and Sprechen rated A2 or B1

## 1.21.0 — 2026-10-11
- B1 Modelltests are now in the format of the telc Deutsch-Test für Zuwanderer (DTZ, A2–B1) – seven new exams: Hören 4 Teile (20 Aufgaben, every text once), Lesen 5 Teile (25 Aufgaben), Schreiben with a choice of Aufgabe A or B, Sprechen in 3 Teile (über sich sprechen, Foto und Erfahrungen, gemeinsam planen) with the examiner and a virtual partner
- DTZ result: Hören + Lesen together (B1 from 33, A2 from 20 of 45), Schreiben and Sprechen as A2 or B1, and the overall result by the DTZ rule (B1 = Sprechen B1 plus Hören/Lesen or Schreiben B1); the B1 page's exam overview describes the DTZ
- Earlier B1 test results (old telc-B1 format) are cleared once; A1 is unchanged

## 1.20.0 — 2026-10-11
- Teilen: a share icon in the ⋯ menu opens "App teilen" – send the app's link by WhatsApp, E-Mail, SMS or Telegram, copy it, or use the phone's own share menu ("Andere Apps …")

## 1.19.2 — 2026-10-11
- Schreiben: the rating buttons (vollständig / teilweise / fehlt, A–D, "zählt als behandelt") are hidden – you see the app's rating and a small "Bewertung ändern" link that opens them; "fertig" closes them again

## 1.19.1 — 2026-10-11
- Schreiben: when the spelling check answers slowly or not at all, the app tries once more by itself before showing "Keine Verbindung"

## 1.19.0 — 2026-10-11
- Schreiben in the Modelltests is now evaluated by the app (no more "Selbst bewerten"): your letter is shown with each sentence coloured by the point it covers and every mistake underlined and numbered
- Marks broken down point by point (A1: each of the three points + Anrede/Gruß; B1: Leitpunkte, Kommunikative Gestaltung, Formale Richtigkeit), each with why it got those marks and a sentence that would have earned them
- Mistakes listed with the correction and the rule (German + English) – the app's own checks for typical B1 slips plus LanguageTool for spelling and grammar
- "So wirst du besser": what to do next time; you can still change any rating, and "↺ wie die App" gives it back

## 1.18.0 — 2026-10-10
- Two more Modelltests per level: Modelltest 6 and 7 for A1 and B1 – seven complete exams each, all with Hören, Lesen, Schreiben and Sprechen (virtual partners, recording and rating)

## 1.17.2 — 2026-10-10
- Marks checked against telc for both levels: A1 15 per Prüfungsteil (60, pass 36); B1 Lesen 75, Sprachbausteine 30, Hören 75, Schreiben 45, Mündlich 75 (300; written from 135, oral from 45)
- The exam information shows the grade ranges and what counts as good (A1: from 48 gut, from 54 sehr gut; B1: from 240 gut, from 270 sehr gut); every Modelltest result shows the bands with your band highlighted and your grade when passed

## 1.17.1 — 2026-10-10
- A1 points as at telc Start Deutsch 1: 15 points for each Prüfungsteil, 60 in all, passed from 36 (60 %) – on the page and in the Modelltests (it was the 100-point scale); earlier results are shown on the new scale
- Sprechen: the examiner and partners speak more slowly (Tempo slows them further)

## 1.17.0 — 2026-10-10
- Modelltests now include Sprechen (A1) and Mündlicher Ausdruck (B1): an examiner and virtual partners (Tom, Lea, Anna) speak with their own voices, ask you questions and answer yours; you record each answer with the microphone, hear it back and see what was understood; the result rates every answer automatically (gut / teilweise / fehlt, from the key points found) with a model answer – you can change each rating
- Scoring as in the exam: A1 out of 100 (pass from 60), B1 out of 300 (written from 135 and oral from 45)
- Two more Modelltests per level: Modelltest 4 and 5 for A1 and B1 – five complete exams each

## 1.16.4 — 2026-10-10
- A1: points are shown as in the exam result – every Prüfungsteil 25 points (Schreiben: Formular ≈ 8,3 + Mitteilung ≈ 16,7), the raw points only in brackets; the same in the Modelltests, including the writing self-assessment
- A big box for your own text below each writing task (A1 Mitteilung, B1 Musterbriefe), with a word count, kept on the device; the writing box in the tests is much bigger and sits full width below the task (it was squeezed into a narrow column beside it)

## 1.16.3 — 2026-10-09
- The Test pill is colourful: a violet–pink–orange gradient that slowly shifts, with a white exam sheet and a gold star; a paused test shows a pulsing dot
- New: Darstellung – automatisch (like the phone) ◐, hell ☀ or dunkel ☾ for the whole app, remembered on the device
- Tidier top bar: only the version and ⋯; ⋯ slides down a row of icons – Tempo, Darstellung, Meine Angaben, Übersetzen, Vollbild

## 1.16.2 — 2026-10-09
- Modelltests: every test opens on its Prüfungsteile (Hören, Lesen, Schreiben …) – start any of them in any order, come back for the rest later; a strip on every test screen shows all Prüfungsteile (✓ done, ● running, ○ to do); „Jetzt auswerten“ gives a partial result for the parts done so far
- The tests open from a small „Test“ pill next to the exam's name (A1 · Start Deutsch 1, B1 · Zertifikat Deutsch) instead of a big card

## 1.16.1 — 2026-10-09
- Modelltests: pause and resume (❚❚ in the top bar; leaving the test pauses it too, no time lost); every Teil has its own clock that runs only while it is open, and only that Teil is handed in when its time is up; the tests have their own card at the top of A1 and B1 instead of a button among the practice tools

## 1.16.0 — 2026-10-09
- New: Modelltests for A1 and B1 – three whole exams per level (Test button next to the cards). Strict timer per part like the real exam (handed in when the time is up), recordings play only as often as in the exam, then your marks with the real scoring (A1 out of 75 written points, B1 out of 225), pass or fail, and for every mistake the right answer and why. Writing: model answer and the marking criteria to score yourself. A running test survives a reload.

## 1.15.2 — 2026-10-09
- Fix: taps on iPhone. Safari no longer treats two quick taps as a zoom gesture anywhere in the app, so the second tap always counts (a word tapped twice in Wörter, ▶ again, quick tool switches in Karten); an open ⓘ panel closes and the tap still works; text in a card no longer grows and jumps after a tap; hover highlights don't stick after a tap

## 1.15.1 — 2026-10-09
- Fix: dates in „Meine Angaben“ can be entered again – every date opens the phone's calendar (the number pad had no „.“)
- Meine Angaben, more complete: wife, two children (Tochter/Sohn, birthdays), nationality, flat/floor, in Germany since, employer, tax / child-benefit / health-insurance numbers, IBAN and bank, and a dish, festival, sport and tradition from home; each letter keeps to the right child, and your age is worked out from your birthday
- Letters: order, booking and customer numbers, amounts and the new address of the moving letter get realistic examples

## 1.15.0 — 2026-10-09
- Karten in Briefe and Gespräche: three cards that each make sense on their own – the task (or situation), the whole letter (or conversation), the important phrases – instead of one small piece per card
- Karten: a card too long to fit at a readable size (a whole letter) keeps a comfortable size and scrolls instead of shrinking
- Briefe and Gespräche: ▶ and EN sit at the right of each paragraph and speech bubble, so the text reads straight through
- New: „Meine Angaben“ (person icon at the top) – your name, address, phone, child's name and so on fill in the [Platzhalter] in letters, conversations and sample answers; kept only on this device, never online. Dates in the letters are filled in from today (letter date, deadlines, appointments, past events)

## 1.14.0 — 2026-10-09
- New (A1, B1): every card shows on top what the question is worth – e.g. „2,5 Punkte · 2× hören“ – with the part and its number, set apart from the question
- New (A1, B1): „Prüfung im Überblick“ under the intro – every Prüfungsteil with time and points, the points of each Teil, the totals and the pass marks; and a points line under every Teil in the list
- Karten: ⓘ now drops down over the top of the card in its own colour, so the card keeps its size; in A1/B1 it also lists the scoring of the Teil, the Prüfungsteil and the whole exam
- Fix (A1): the pass mark now reads 60 of 100 points (36 of 60 raw points), as in the official scoring

## 1.13.0 — 2026-10-09
- New: Karten in every section, not only A1 – the cards icon (first in each tool bar; top right in Gespräche, Briefe and Hören) shows one item per screen, fitted to the screen: B1 and Themen one question, Wörter one sentence (colour views, fill, clear and Satzbau on the card), Grammatik one example, Gespräche one line in the speaker's voice, Briefe one part, Hören one question with the scene's player
- Karten: Übungsmodus in Grammatik, Gespräche and Briefe hides the German and keeps the English – say it, then tap
- Karten: in Hören the scene keeps playing while you move between its questions, and your answers stay

## 1.12.1 — 2026-10-09
- A1 Karten: each card now fits the screen — the text size adjusts so nothing needs scrolling; the app's header and tab bar step aside while cards are open
- A1 Karten: the bottom bar is a small glass pill with only ‹ › — double-tap ‹ for the first question, › for the last; tap the counter for Erste / Letzte and the part chooser
- A1 Karten: fewer words — icons only on top, ⓘ shows the instruction when wanted, small EN chips instead of „Englisch zeigen“
- A1: on phones the Karten icon sits on the same line as EN, Lösung, Üben and Wörter

## 1.12.0 — 2026-10-09
- New (A1): Karten – the cards icon next to „Mehrere Wörter“ shows one question per screen in large type: swipe left/right or use the bar at the bottom (first, previous, next, last, and a part chooser); icons on top for Hören ▶, EN, Lösung, Übungsmodus and Mehrere Wörter; on a phone turned sideways the question sits left and Hörtext/Lösung right. „Liste“ goes back to the normal view, which stays the default

## 1.11.0 — 2026-09-30
- New: 10 more Wörter-erkennen texts (now 30) — Feste und Feiertage, Bank und Geld, Medien und Handy, Umwelt und Natur, Deutsch lernen, each at A1 and B1 with every word tagged

## 1.10.1 — 2026-09-30
- Grammatik: tapping EN on an example now also shows the English of its orange label (all 1,113 examples), under the label; hidden until EN is tapped

## 1.10.0 — 2026-09-30
- Grammatik: every entry in the lists shows its English on the right (Präsens → present tense, aus → from, out of …), the hint moves under the German word, the group headings have English too, and the English also appears under the heading of an opened entry

## 1.9.1 — 2026-09-30
- Fix: translation on iPhone. Google's free endpoint often refuses iPhones behind iCloud Private Relay, so the translator and all word popups now fall back to a second Google address and then to MyMemory; the popup says which service answered
- Updates: files fetched right after an update now always come from the server, never from an old browser copy

## 1.9.0 — 2026-09-30
- New: translator icon next to the version — type a word or sentence in German or English and it is translated into the other language (only these two); ⇄ turns the direction round, 🔊 reads either side aloud, Kopieren copies the result
- Full screen: the round exit button and its edge tab sit higher, clear of the iPhone's home-swipe strip, so swiping and bringing it back work there; the tab is bigger

## 1.8.1 — 2026-09-30
- Full screen: swipe the round button to the right to tuck it away, as in the expense tracker; the small tab on the edge brings it back (remembered)

## 1.8.0 — 2026-09-30
- Tempo is one icon next to the version for the whole app: speedometer = normal, snail = slow (remembered)
- Removed „EN immer“; every sentence keeps its own EN button, and the Hören exam questions now have English too
- Gespräche / Briefe / Hören have no tool bar any more, so there is more room for the text

## 1.7.0 — 2026-09-30
- New: 8 more B1 Grammatik topics (now 26) — Die vier Fälle, Pronomen, Unregelmäßige Verben, da(r)- und wo(r)-, Das Wort „es“, Modalpartikeln, Adverbien, Wortbildung
- Removed the search boxes from every section

## 1.6.0 — 2026-09-30
- Phones: the section tabs sit at the bottom as an app-style bar with icons; each section's search and tools stay at the top
- New: full-screen button (next to the version) – hides the bars so the section fills the screen; the round blue button brings them back
- New: 10 more Wörter-erkennen texts (now 20) — Gesundheit, Kinder und Schule, Ämter und Behörden, Verkehr und Unterwegs, Wetter und Jahreszeiten, each at A1 and B1 with every word tagged

## 1.5.2 — 2026-09-30
- New: 12 more Hören scenes (now 26) — bus diversion, train cancelled with replacement buses, museum tour, voicemails from the property management and the Kita, radio news, supermarket checkout, pharmacy, booking a Bürgeramt appointment by phone, flat viewing, lunch in the canteen, moving a doctor's appointment

## 1.5.1 — 2026-09-30
- New: read along – the sentence turns light blue as far as it has been spoken, in Hören (with the text shown), Gespräche and Briefe; the line being spoken stays in view

## 1.5.0 — 2026-09-30
- New: tab „Hören“ — 14 B1 listening scenes that play inside the app with one ▶: station, train, S-Bahn, airport and shop announcements with a gong, radio traffic and weather, voicemails, and conversations in a restaurant, hotel, bank, at the doctor's, the Bürgeramt and at work, each with its own background sound; exam-style questions (richtig/falsch, a/b/c) with explanations, a hidden transcript and „2× hören“ as in the exam

## 1.4.3 — 2026-09-30
- Fix: the ♂ / ♀ signs are gone from Gespräche – they sat too low on phones; the blue and pink name colours already show who is who
- Better: clearer speech – high-quality and on-device voices are preferred, the pitch is only changed gently, and a new sentence waits a moment after the last one stops, which stops the stuttering on phones
- New: 🔊 Stimmen marks the best-quality voices and online voices that can stall
- Fix: on iPhone the robotic joke voices (Grandpa, Rocko, Eddy …) are never used, and speech starts right on the tap as Safari requires

## 1.4.2 — 2026-09-30
- New: „🔊 Stimmen“ in Gespräche — lists the German voices on your device, lets you hear each one and choose Mann 1, Mann 2, Frau 1 and Frau 2 yourself
- Better: dialogues look like a chat — one person on the left, the other on the right, blue for men and pink for women
- Fix: a man no longer speaks with a woman's voice at almost the same pitch; the pitch fallback is much stronger
- Fix: all seven tabs fit on a phone

## 1.4.1 — 2026-09-30
- Better: Gespräche speak with a male voice for men and a female voice for women, and two different voices when both speakers are men or both women; with only one voice on the phone, the pitch tells them apart
- New: „Meine Stimme: Mann / Frau“ in Gespräche, and ♂ / ♀ beside each speaker

## 1.4.0 — 2026-09-29
- New: 9 more B1 Grammatik topics — Modalverben, Reflexive Verben, Trennbare & untrennbare Verben, Infinitiv mit zu, Indirekte Fragen, n-Deklination, Negation, werden & lassen, Wortstellung

## 1.3.1 — 2026-09-29
- New: 12 more conversations — Bürgeramt, job interview, parent-teacher meeting, hairdresser, car garage, exchanging clothes, flat viewing, neighbour, post office, hotel, dentist, planning a leaving party
- New: 12 more letters — job application, noise complaint, mould, language school, faulty online order, hotel complaint, sick child, tax deadline, deposit refund, invitation to colleagues, cancelling a doctor's appointment, tips for a visiting friend

## 1.3.0 — 2026-09-29
- New: tab „Gespräche“ — 12 everyday conversations (doctor, paediatrician, specialist, internet provider, supermarket, restaurant, bank, DB ticket, Ausländerbehörde, landlord, pharmacy, friends talking about saving) with two-voice playback and „Rolle üben“
- New: tab „Briefe“ — 12 everyday letters in B1-exam style (school, Kindergeld, landlord, cancellation, leave, sick note, complaint, Ausländerbehörde, Kita, health insurer, change of address, friend) with task, model letter and „Selbst schreiben“
- New: B1 Grammatik topic „Zeitformen“ — all six tenses and how German expresses the continuous

## 1.2.0 — 2026-09-29
- New: fifth tab „B1 Grammatik“ — Präpositionen, Konjunktionen, Adjektive, Verben mit Präposition, Verben mit Dativ, Relativsätze, Konjunktiv II and Passiv
- New: pick a word on the left, see four to five B1 example sentences on the right — each a different use: case, meaning, position in the sentence or tense — with read-aloud, English translation and tap-to-translate for every word

## 1.1.0 — 2026-09-29
- New: fourth tab „Wörter erkennen“ — five topics, each with an A1 and a B1 text where every word can be coloured by word type, subtype, case, sentence role or TeKaMoLo
- New: tap a word to see its word type, case (with Wer?/Wen?/Wem?/Wessen?), gender, sentence role, base form, meaning and why it has that form
- New: practice mode — colours off, guess the word type, its subtype and case, with a score and „Nächstes Wort“
- New: every word has its subtype — e.g. Possessivartikel, unterordnende Konjunktion, Modalverb, Relativpronomen, Wechselpräposition — with its own colour view „Unterart“
- New: the popup shows all forms of the word — article, pronoun and adjective tables, verb conjugation, the noun's eight case forms, or the whole group for prepositions, conjunctions and adverbs
- New: B1 texts show words as coloured rounded boxes, A1 texts as coloured text
- New: texts start plain — tap a word once to colour it, again to open it; „Alle färben“ and „Leeren“ colour or clear every word
- New: TeKaMoLo view — every adverbial marked Temporal, Kausal, Modal or Lokal
- New: „Satzbau“ on every text — each sentence split into subject, verb, objects and Te/Ka/Mo/Lo parts, with the word-order rules

## 1.0.2 — 2026-09-29
- New: nouns show their article and plural in the popup — die Wohnung · Pl. die Wohnungen — also for plural forms and compound words

## 1.0.1 — 2026-09-29
- New: tapping a word shows its translation right in the popup — meaning, other meanings, base form, and the whole sentence in English
- New: „Mehrere Wörter“ translates the chosen words together, with each word on its own

## 1.0.0 — 2026-09-29
- New: one app for the three study pages — telc A1, telc B1 and Gesprächsthemen — switched from the top bar
- New: installable and offline, updates only when you press the version button
