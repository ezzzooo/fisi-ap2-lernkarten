// Teil 1: Konzeption und Administration von IT-Systemen
// Format: [Bereich, Thema, Prüfungen, Frage, Antwort]
(window.CARDS = window.CARDS || []).push(...[

// Virtualisierung
["fisi1","Virtualisierung","S25,S22","Was unterscheidet Hypervisor Typ 1 und Typ 2?","Typ 1 läuft direkt auf der Hardware (z. B. ESXi, Hyper-V). Typ 2 läuft als Programm auf einem Betriebssystem (z. B. VirtualBox)."],
["fisi1","Virtualisierung","S25","Nenne zwei Vorteile von Servervirtualisierung.","Hardware wird besser ausgelastet, man spart Strom und Platz, und neue Server sind in Minuten bereitgestellt."],
["fisi1","Virtualisierung","W23","Was unterscheidet einen Container von einer VM?","Eine VM hat ein eigenes Betriebssystem. Container teilen sich den Kernel des Hosts und sind dadurch kleiner und schneller gestartet."],
["fisi1","Virtualisierung","Basis","Ist ein Snapshot ein Backup?","Nein. Er liegt auf demselben Speicher wie die VM und ist weg, wenn dieser ausfällt."],
["fisi1","Virtualisierung","W25","Worauf achtest du bei einem Virtualisierungshost, worauf bei einem Datenbankserver?","Virtualisierungshost: viele CPU-Kerne und viel RAM. Datenbankserver: schneller Speicher mit vielen IOPS (SSD/NVMe) und viel RAM."],

// Cloud
["fisi1","Cloud","W24,S24,S26","Was bedeuten IaaS, PaaS und SaaS?","IaaS: gemietete Server und Speicher (z. B. AWS EC2). PaaS: Plattform für eigene Anwendungen (z. B. Azure App Service). SaaS: fertige Software wie Microsoft 365."],
["fisi1","Cloud","W21","Was ist der Unterschied zwischen Public, Private und Hybrid Cloud?","Public: Ressourcen eines Anbieters, die viele Kunden teilen. Private: nur für ein Unternehmen. Hybrid: Kombination aus beidem."],
["fisi1","Cloud","W24,W21","Nenne zwei Vorteile einer Cloud-Lösung.","Sie lässt sich schnell skalieren und man zahlt nur, was man nutzt. Eigene Hardware muss man nicht anschaffen und warten."],
["fisi1","Cloud","W24,W22","Nenne zwei Risiken einer Cloud-Lösung.","Man wird abhängig vom Anbieter (Vendor-Lock-in), und ohne Internet geht nichts. Bei Servern außerhalb der EU gibt es Datenschutzprobleme."],
["fisi1","Cloud","S26","Welche Cloud eignet sich bei sehr hohen Datenschutzanforderungen?","Eine Private Cloud, weil man Standort und Zugriff selbst kontrolliert. Nachteil: Sie ist teurer."],
["fisi1","Cloud","S26","Was braucht man, um personenbezogene Daten in der Cloud speichern zu dürfen?","Einen Auftragsverarbeitungsvertrag mit dem Anbieter, einen DSGVO-konformen Serverstandort und Schutzmaßnahmen wie Verschlüsselung."],
["fisi1","Cloud","S26","Was macht ein Load Balancer?","Er verteilt Anfragen auf mehrere Server. Fällt einer aus, bekommt er über den Health Check keine Anfragen mehr."],

// Storage & RAID
["fisi1","Storage & RAID","S24,W26","Wie viele Platten brauchen RAID 0, 1, 5, 6 und 10 mindestens?","RAID 0 und 1: zwei. RAID 5: drei. RAID 6 und 10: vier."],
["fisi1","Storage & RAID","S25,W26","Wie viele Plattenausfälle verkraften RAID 1, 5, 6 und 10?","RAID 1 und 5 verkraften einen Ausfall, RAID 6 zwei beliebige. RAID 10 verkraftet einen sicher, mehrere nur, wenn sie in verschiedenen Spiegeln liegen."],
["fisi1","Storage & RAID","W24,W26","Wie berechnet man die Nettokapazität bei RAID 5, 6 und 10?","RAID 5: (n − 1) × Plattengröße. RAID 6: (n − 2) × Plattengröße. RAID 10: die Hälfte."],
["fisi1","Storage & RAID","W24,S23","Was ist eine Hot-Spare-Platte?","Eine eingebaute Reserveplatte. Fällt eine Platte aus, springt sie automatisch ein und der Rebuild startet sofort."],
["fisi1","Storage & RAID","W25","Was ist das Mix-and-Match-Prinzip bei Festplatten?","Man mischt Platten aus verschiedenen Chargen, damit nicht mehrere mit demselben Produktionsfehler gleichzeitig ausfallen."],
["fisi1","Storage & RAID","W26","Worauf achtest du bei neuen Platten für ein bestehendes RAID?","Gleiche Schnittstelle, mindestens gleiche Kapazität, CMR statt SMR und eine Serie, die für RAID oder NAS gedacht ist."],
["fisi1","Storage & RAID","Basis","Was unterscheidet DAS, NAS und SAN?","DAS hängt direkt am Server. Ein NAS stellt Dateien im Netz bereit (SMB, NFS). Ein SAN ist ein eigenes Speichernetz mit Blockzugriff (iSCSI, Fibre Channel)."],

// Rechnen
["fisi1","Rechnen","S23,W24","Was ist der Unterschied zwischen TB und TiB?","TB ist dezimal (10¹² Byte), TiB binär (2⁴⁰ Byte). 1 TB sind etwa 0,91 TiB."],
["fisi1","Rechnen","W26","RAID 5 aus fünf Platten à 8 TB: Wie groß ist die Nettokapazität in TB und in GiB?","4 × 8 TB = 32 TB. Das sind 32 × 10¹² Byte / 1024³ ≈ 29.802 GiB."],
["fisi1","Rechnen","S24","24 TB Nutzdaten, Platten à 4 TB: Wie viele Platten brauchst du bei RAID 5, 6 und 10?","Für die Daten sind es 6 Platten. RAID 5 braucht 7, RAID 6 braucht 8, RAID 10 braucht 12."],
["fisi1","Rechnen","S23","6 TiB sind zu 80 % belegt, pro Jahr kommen 400 GiB dazu. Wie viel ist nach 4 Jahren belegt?","6 × 1024 × 0,8 = 4.915 GiB. Dazu kommen 4 × 400 = 1.600 GiB, zusammen 6.515 GiB ≈ 6,4 TiB."],
["fisi1","Rechnen","S26","Die Komponenten brauchen 400 W. Welches Netzteil nimmst du bei 20 % Reserve, und was zieht es bei 90 % Wirkungsgrad aus dem Netz?","400 × 1,2 = 480 W, also ein 500-W-Netzteil. Aus dem Netz zieht es 400 / 0,9 ≈ 444 W."],
["fisi1","Rechnen","W23","3 Server mit je 0,5 kW laufen rund um die Uhr. Was kostet das bei 0,35 €/kWh im Jahr?","3 × 0,5 kW × 8.760 h × 0,35 € = 4.599 €."],
["fisi1","Rechnen","S25","Die USV hält 50 min. Das Aggregat braucht 5 min und muss bei 20 % Restladung laufen. Bei welchem Ladestand muss es starten?","5 min sind 10 % von 50 min. 20 % + 10 % = 30 %."],
["fisi1","Rechnen","S26,W25","Wie viel Ausfall pro Jahr erlauben 99 %, 99,9 % und 99,99 % Verfügbarkeit?","99 %: 87,6 Stunden. 99,9 %: 8,76 Stunden. 99,99 %: etwa 53 Minuten."],
["fisi1","Rechnen","S26","Ein Webshop hat 99,9 % Verfügbarkeit, jede Stunde Ausfall kostet 800 €. Wie hoch ist der Verlust pro Jahr?","8,76 Stunden × 800 € = 7.008 €."],
["fisi1","Rechnen","W21","Wie berechnet man die Verfügbarkeit aus MTBF und MTTR?","Verfügbarkeit = MTBF / (MTBF + MTTR)."],

// Verfügbarkeit
["fisi1","Verfügbarkeit","S23","Was bedeuten die USV-Klassen VFD, VI und VFI?","VFD (Offline) schaltet erst beim Stromausfall um. VI (Line-Interactive) gleicht Spannungsschwankungen aus. VFI (Online) versorgt die Last immer über den Wechselrichter."],
["fisi1","Verfügbarkeit","W21,W22,S24","Nenne drei Maßnahmen, um einen Server ausfallsicherer zu machen.","Redundante Netzteile, RAID mit Hot-Spare, eine USV oder ein Cluster mit Failover."],
["fisi1","Verfügbarkeit","W25","Welche drei Phasen zeigt die Badewannenkurve?","Am Anfang Frühausfälle durch Fertigungsfehler, dann eine lange Phase mit wenigen Zufallsausfällen, am Ende Ausfälle durch Verschleiß."],
["fisi1","Verfügbarkeit","W25","Wann gibt man MTBF an und wann MTTF?","MTBF bei Geräten, die nach einem Ausfall repariert werden. MTTF bei Teilen, die man ersetzt, z. B. Festplatten."],
["fisi1","Verfügbarkeit","S23,S26","Was bedeuten RTO und RPO?","RTO: Wie lange darf der Ausfall maximal dauern? RPO: Wie viel Datenverlust (als Zeitraum) ist maximal akzeptabel?"],
["fisi1","Verfügbarkeit","W25,S26","Nenne drei BIOS/UEFI-Einstellungen zur Absicherung.","Admin-Passwort setzen, Secure Boot aktivieren, Booten von USB sperren, TPM einschalten."],

// Backup & Archiv
["fisi1","Backup & Archiv","W22,W23,S22","Was sichern Voll-, differenzielle und inkrementelle Sicherung?","Voll: alles. Differenziell: alles seit der letzten Vollsicherung. Inkrementell: alles seit der letzten Sicherung."],
["fisi1","Backup & Archiv","W23,W25","Welche Sicherungen brauchst du zum Wiederherstellen?","Bei differenziell die Vollsicherung und die letzte differenzielle. Bei inkrementell die Vollsicherung und alle inkrementellen danach."],
["fisi1","Backup & Archiv","S25,W26","Was besagt die 3-2-1-Regel?","3 Kopien der Daten auf 2 verschiedenen Medien, davon 1 außer Haus."],
["fisi1","Backup & Archiv","W25","Wie funktioniert das Großvater-Vater-Sohn-Prinzip?","Tägliche (Sohn), wöchentliche (Vater) und monatliche (Großvater) Sicherungen werden rotiert. So hat man mit wenigen Medien lange Zeiträume abgedeckt."],
["fisi1","Backup & Archiv","W25,W26","Nenne zwei Gründe für Bandlaufwerke (LTO).","Sie sind günstig pro TB und lange haltbar. Weil sie offline gelagert werden, sind sie vor Ransomware sicher."],
["fisi1","Backup & Archiv","W25,W26","Was ist der Unterschied zwischen Backup und Archivierung?","Ein Backup ist eine Kopie zum Wiederherstellen und wird überschrieben. Ein Archiv bewahrt Daten langfristig und unveränderbar auf."],
["fisi1","Backup & Archiv","W23,W26","Was bedeutet revisionssicher archivieren?","Die Daten sind unveränderbar (z. B. WORM-Band), vollständig, auffindbar und werden über die gesetzliche Frist aufbewahrt."],
["fisi1","Backup & Archiv","W26","Welche Sicherung passt für einen Fileserver, welche für eine Datenbank?","Fileserver: wöchentlich voll, täglich differenziell. Datenbank: täglich voll und dazu stündlich die Transaktionslogs."],

// IT-Sicherheit
["fisi1","IT-Sicherheit","S24,W23","Was sind die drei Schutzziele der IT-Sicherheit?","Vertraulichkeit, Integrität und Verfügbarkeit."],
["fisi1","IT-Sicherheit","S25,S22","Nenne drei Maßnahmen, um einen Server zu härten.","Unnötige Dienste und Ports abschalten, Updates einspielen, Standardpasswörter ändern, Host-Firewall aktivieren."],
["fisi1","IT-Sicherheit","S25","Was bedeutet Least Privilege?","Jeder bekommt nur die Rechte, die er für seine Arbeit wirklich braucht."],
["fisi1","IT-Sicherheit","S25","Was bedeutet Zero Trust?","Kein Gerät und kein Nutzer gilt automatisch als vertrauenswürdig, auch nicht im internen Netz. Jeder Zugriff wird geprüft."],
["fisi1","IT-Sicherheit","S24,W25","Was unterscheidet Virus, Wurm und Trojaner?","Ein Virus hängt sich an Dateien. Ein Wurm verbreitet sich selbst über das Netz. Ein Trojaner tarnt sich als nützliches Programm."],
["fisi1","IT-Sicherheit","S24,W24","Woran erkennst du eine Phishing-Mail?","Zeitdruck oder Drohung, eine falsche Absenderadresse, Links mit fremdem Ziel und die Aufforderung, Zugangsdaten einzugeben."],
["fisi1","IT-Sicherheit","S26","Was ist ein DDoS-Angriff?","Viele Rechner, meist ein Botnetz, überlasten gleichzeitig einen Dienst, bis er nicht mehr erreichbar ist."],
["fisi1","IT-Sicherheit","W26","Warum speichert man Passwörter mit bcrypt und nicht mit SHA-256?","bcrypt ist absichtlich langsam und nutzt ein Salt. Das bremst Brute-Force aus und macht Rainbow Tables nutzlos."],
["fisi1","IT-Sicherheit","W25,W26","Nenne zwei Faktoren, die man bei 2FA kombinieren kann.","Wissen (Passwort), Besitz (Handy oder Token) und Biometrie (Fingerabdruck)."],

// Kryptografie
["fisi1","Kryptografie","S23,S26","Was unterscheidet symmetrische und asymmetrische Verschlüsselung?","Symmetrisch: ein gemeinsamer Schlüssel, schnell (AES). Asymmetrisch: öffentlicher und privater Schlüssel, langsamer (RSA)."],
["fisi1","Kryptografie","S26","Warum nutzen TLS und VPN eine hybride Verschlüsselung?","Asymmetrisch wird nur der Sitzungsschlüssel sicher ausgetauscht. Die Daten selbst werden schnell symmetrisch verschlüsselt."],
["fisi1","Kryptografie","W21,W23","Sind MD5, DES, SHA-256 und AES-256 heute noch sicher?","MD5 und DES gelten als unsicher. SHA-256 und AES-256 sind sicher."],
["fisi1","Kryptografie","W24,W21","Was steht in einem X.509-Zertifikat?","Der Inhaber, sein öffentlicher Schlüssel, der Aussteller (CA), die Gültigkeit und die Signatur der CA."],
["fisi1","Kryptografie","S26","Welche Aufgaben hat eine Zertifizierungsstelle (CA)?","Sie prüft die Identität des Antragstellers, stellt Zertifikate aus und sperrt sie bei Bedarf (CRL, OCSP)."],
["fisi1","Kryptografie","S26","Wie läuft ein TLS-Handshake grob ab?","Client und Server einigen sich auf Version und Verfahren. Der Server schickt sein Zertifikat, der Client prüft es, dann wird ein Sitzungsschlüssel ausgehandelt."],

// Datenschutz
["fisi1","Datenschutz","S24,W22","Nenne je ein Beispiel für Zutritts-, Zugangs- und Zugriffskontrolle.","Zutritt: Chipkarte an der Tür. Zugang: Passwort am PC. Zugriff: Dateirechte."],
["fisi1","Datenschutz","S24,W21","Was ist bei einer Datenpanne zu tun und bis wann?","Den Datenschutzbeauftragten informieren und innerhalb von 72 Stunden die Aufsichtsbehörde. Bei hohem Risiko auch die Betroffenen."],
["fisi1","Datenschutz","W21","Was ist der Unterschied zwischen Anonymisierung und Pseudonymisierung?","Anonymisiert ist der Personenbezug endgültig weg. Pseudonymisiert lässt er sich über eine getrennt gespeicherte Zuordnung wiederherstellen."],
["fisi1","Datenschutz","S24","Nenne drei Grundsätze der DSGVO.","Zweckbindung, Datenminimierung und Speicherbegrenzung."],

// Lizenzen
["fisi1","Lizenzen","S25,S24","Wann lohnt sich eine User CAL, wann eine Device CAL?","User CAL, wenn ein Mitarbeiter mehrere Geräte nutzt. Device CAL, wenn sich mehrere Leute ein Gerät teilen, z. B. im Schichtbetrieb."],
["fisi1","Lizenzen","S25,W23","Was ist der Unterschied zwischen Update und Upgrade?","Ein Update behebt Fehler und Lücken. Ein Upgrade ist eine neue Hauptversion mit neuen Funktionen und kostet oft extra."],

// Befehle
["fisi1","Befehle","W23","Was bedeutet chmod 754?","Der Eigentümer darf lesen, schreiben und ausführen, die Gruppe lesen und ausführen, alle anderen nur lesen."],
["fisi1","Befehle","S23","Wie startest du ein Programm täglich um 16:10 Uhr unter Windows und unter Linux?","Windows: schtasks /Create /SC DAILY /ST 16:10. Linux in der crontab: 10 16 * * *"],
["fisi1","Befehle","S26","Was ist GRUB?","Der Bootloader unter Linux. Er lädt den Kernel und zeigt beim Start ein Auswahlmenü."],
["fisi1","Befehle","S26","Wie beendest du ein hängendes Programm?","Unter Windows über den Task-Manager oder taskkill /PID. Unter Linux mit kill PID, notfalls kill -9."],

// Programmierung
["fisi1","Programmierung","W25","Was ergeben 17 / 5 und 17 % 5 bei Ganzzahlen?","17 / 5 = 3 und 17 % 5 = 2 (der Rest)."],
["fisi1","Programmierung","W25","Wie bekommst du die dritte Ziffer von links aus einer 7-stelligen Zahl?","(zahl / 10000) % 10"],
["fisi1","Programmierung","W25","Ein Array hat 50 Elemente. Was ist falsch an for (i = 0; i <= 50; i++)?","Der letzte Index ist 49. Bei i = 50 gibt es einen Laufzeitfehler, richtig ist i < 50."],
["fisi1","Programmierung","S25,W23","Was unterscheidet Syntax-, Logik- und Laufzeitfehler?","Syntaxfehler: Der Code kompiliert nicht. Logikfehler: Das Programm läuft, rechnet aber falsch. Laufzeitfehler: Absturz beim Ausführen, z. B. Division durch 0."],
["fisi1","Programmierung","W25","Was ist der Unterschied zwischen Black-Box- und White-Box-Test?","Beim Black-Box-Test prüft man nur Ein- und Ausgaben, ohne den Code zu kennen. Beim White-Box-Test testet man mit Blick in den Code."],
["fisi1","Programmierung","W26","In welchen ASCII-Bereichen liegen Ziffern, Groß- und Kleinbuchstaben?","Ziffern 48 bis 57, Großbuchstaben 65 bis 90, Kleinbuchstaben 97 bis 122."],

// SQL & Datenbanken
["fisi1","SQL & Datenbanken","W22,S22","In welcher Reihenfolge stehen die Teile eines SELECT-Befehls?","SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY."],
["fisi1","SQL & Datenbanken","Basis","Was ist der Unterschied zwischen WHERE und HAVING?","WHERE filtert Zeilen vor dem Gruppieren, HAVING filtert die Gruppen danach."],
["fisi1","SQL & Datenbanken","S26","Gib alle Kunden aus Hamburg nach Nachname sortiert aus.","SELECT * FROM Kunden WHERE Stadt = 'Hamburg' ORDER BY Nachname;"],
["fisi1","SQL & Datenbanken","W22","Zähle alle aktiven Kunden aus Köln.","SELECT COUNT(*) FROM Kunde WHERE Ort = 'Köln' AND Aktiv = TRUE;"],
["fisi1","SQL & Datenbanken","W22,S22","Was ist ein Primärschlüssel und was ein Fremdschlüssel?","Der Primärschlüssel identifiziert einen Datensatz eindeutig. Ein Fremdschlüssel verweist auf den Primärschlüssel einer anderen Tabelle."],
["fisi1","SQL & Datenbanken","W25,S26","Wie wird eine n:m-Beziehung umgesetzt?","Mit einer Zwischentabelle, die die Fremdschlüssel beider Tabellen enthält."],
["fisi1","SQL & Datenbanken","W22","Welchen Datentyp nimmst du für eine Postleitzahl?","CHAR(5), weil bei einer Zahl führende Nullen verloren gehen."],
["fisi1","SQL & Datenbanken","W25","Was bringt ein Index, und was kostet er?","Er beschleunigt das Suchen. Dafür wird das Schreiben langsamer und er braucht Speicher."],
["fisi1","SQL & Datenbanken","W25","Wozu dient Locking in einer Datenbank?","Datensätze werden während einer Änderung gesperrt, damit nicht zwei Nutzer gleichzeitig dasselbe ändern."],
["fisi1","SQL & Datenbanken","S26","Was ist eine Stored Procedure?","In der Datenbank gespeicherte SQL-Befehle, die man über ihren Namen aufruft."],
["fisi1","SQL & Datenbanken","Basis","Was fordern die 1., 2. und 3. Normalform?","1NF: nur atomare Werte. 2NF: Alles hängt vom ganzen Schlüssel ab. 3NF: Keine Nichtschlüsselspalte hängt von einer anderen ab."],

// IT-Betrieb
["fisi1","Verfügbarkeit","Basis","Was ist ein SLA?","Ein Vertrag über die Dienstgüte, z. B. zugesicherte Verfügbarkeit und Reaktionszeit."],
]);
