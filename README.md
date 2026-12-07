# FISI AP2 Lernkarten

Lernkarten-Web-App für die **Abschlussprüfung Teil 2 – Fachinformatiker/-in Systemintegration (AO 2020)**.

👉 **App öffnen:** https://ezzzooo.github.io/fisi-ap2-lernkarten/

## Inhalt
- 224 Lernkarten als Auswahlfragen mit 4 Antworten (umschaltbar auf klassisches Aufdecken) in drei Bereichen: *Konzeption & Administration von IT-Systemen*, *Analyse & Entwicklung von Netzwerken*, *Wirtschafts- und Sozialkunde*
- Themen aus den AP2-Prüfungen W2021 – W2026/27 (neueste Prüfung mit **NEU** markiert)
- **Rechentrainer** mit zufällig erzeugten Aufgaben, Eingabefeldern und Lösungsweg (Subnetting, IPv6, Binär/Hex, RAID, TB/TiB/GiB, Übertragungsdauer, Verfügbarkeit, MTBF, Netzteil, Stromkosten, USV, Modulo, KV-Beitrag, Rentabilität)
- **WiSo-Test** im Stil der programmierten Prüfung (Ankreuzen, Zuordnen, Rechnen) mit Punkten und IHK-Note
- Countdown bis zur schriftlichen Prüfung, Tagesziel und Lernserie
- Spaced Repetition (Leitner-System) – neuere Prüfungsthemen werden zuerst gelernt
- Prüfungsmodus (20 zufällige Karten), Suche, Fortschritt je Thema, Export/Import, Dark Mode, offline nutzbar (PWA)

## Hinweis
Alle Karten sind **eigene Formulierungen** zu den Prüfungsthemen. Es werden keine Original-Prüfungsaufgaben oder -lösungen der IHK/ZPA wiedergegeben; die Angabe „S25“ o. Ä. kennzeichnet lediglich, in welcher Prüfung ein Thema vorkam. Gesetzliche Werte (Beitragssätze etc.) vor der Prüfung bitte aktuell prüfen.

## Karten bearbeiten
Die Karten liegen in `data/fisi1.js`, `data/fisi2.js`, `data/wiso.js` und `data/neu.js`, die WiSo-Testaufgaben in `data/wiso-mc.js`, die Rechenaufgaben in `calc.js`. Format:
```js
["fisi2", "Thema", "S25,W24", "Frage?", "Richtige Antwort", ["Falsch 1", "Falsch 2", "Falsch 3"], "optionale Kurzfassung für die Auswahl"],
```
