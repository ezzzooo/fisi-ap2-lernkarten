// Teil 2: Analyse und Entwicklung von Netzwerken
(window.CARDS = window.CARDS || []).push(...[

// IPv4 & Subnetting
["fisi2","IPv4 & Subnetting","W24,S24,S26","Welche IPv4-Bereiche sind privat?","10.0.0.0/8, 172.16.0.0/12 und 192.168.0.0/16."],
["fisi2","IPv4 & Subnetting","W24,S23","Ein Client hat eine 169.254.x.x-Adresse. Was bedeutet das?","Er hat keine Antwort vom DHCP-Server bekommen und sich selbst eine APIPA-Adresse gegeben."],
["fisi2","IPv4 & Subnetting","S25,S26","Wie viele Hosts passen in ein /26-, /27- und /28-Netz?","/26: 62, /27: 30, /28: 14. Formel: 2 hoch Hostbits minus 2."],
["fisi2","IPv4 & Subnetting","S22","Netz-ID und Broadcast von 198.51.100.77/27?","Die Blockgröße ist 32, also Netz-ID 198.51.100.64 und Broadcast 198.51.100.95."],
["fisi2","IPv4 & Subnetting","W26","Netz-ID und Broadcast von 134.250.67.20/21?","Die Blockgröße im 3. Oktett ist 8, also Netz-ID 134.250.64.0 und Broadcast 134.250.71.255."],
["fisi2","IPv4 & Subnetting","S26","Ein /24-Netz soll in Subnetze für je 28 Hosts geteilt werden. Welches Präfix, und wo beginnt das 2. Subnetz?","/27 (30 Hosts). Das 2. Subnetz beginnt bei .32."],
["fisi2","IPv4 & Subnetting","W26","Ein /21-Netz wird in /25-Netze geteilt. Wie viele Subnetze entstehen?","2 hoch (25 − 21) = 16 Subnetze."],
["fisi2","IPv4 & Subnetting","S24","Wie entscheidet ein PC, ob er ein Paket direkt zustellt oder ans Gateway schickt?","Er vergleicht mit seiner Subnetzmaske die eigene Netz-ID mit der des Ziels. Ist sie gleich, stellt er direkt zu, sonst geht es ans Gateway."],
["fisi2","IPv4 & Subnetting","S24","Wie läuft ARP ab?","Der PC fragt per Broadcast, wer die IP hat. Das Gerät antwortet per Unicast mit seiner MAC-Adresse."],
["fisi2","IPv4 & Subnetting","S26","Welche Ziel-MAC hat ein Broadcast?","FF:FF:FF:FF:FF:FF"],

// IPv6
["fisi2","IPv6","S24","Nenne zwei Vorteile von IPv6 gegenüber IPv4.","Viel größerer Adressraum, sodass kein NAT mehr nötig ist, und Autokonfiguration per SLAAC."],
["fisi2","IPv6","S22,S24,S26","Woran erkennst du Link-Local-, ULA- und öffentliche IPv6-Adressen?","Link-Local beginnt mit fe80, ULA (privat) mit fd, öffentliche Adressen mit 2 oder 3."],
["fisi2","IPv6","S25,W24","Wie viele /64-Netze kann man aus einem /56 bilden?","2 hoch 8 = 256."],
["fisi2","IPv6","S24","Was ist der Unterschied zwischen SLAAC und DHCPv6?","Bei SLAAC bildet der Client seine Adresse selbst aus dem Präfix, das der Router ankündigt. Bei DHCPv6 vergibt ein Server die Adressen zentral."],

// Routing
["fisi2","Routing","S24,W25","Was steht in einer Routingtabelle?","Zielnetz, Subnetzmaske und Next Hop oder Interface. Für alles Unbekannte gibt es die Default Route 0.0.0.0/0."],
["fisi2","Routing","S26","Wie trägst du auf Router A eine statische Route ins Netz 10.0.2.0/24 über 172.16.0.2 ein?","ip route 10.0.2.0 255.255.255.0 172.16.0.2"],
["fisi2","Routing","W23,S26","Was ist der Unterschied zwischen statischem und dynamischem Routing?","Statische Routen trägt der Admin von Hand ein. Beim dynamischen Routing tauschen die Router ihre Routen aus und umgehen Ausfälle selbst."],
["fisi2","Routing","W26","Was ist der Nachteil von RIP gegenüber OSPF?","RIP zählt nur Hops und achtet nicht auf die Bandbreite. OSPF rechnet mit Kosten nach Bandbreite und nimmt schnellere Wege."],
["fisi2","Routing","W26","Warum setzt man OSPF auf Interfaces zu Client-Netzen auf passive?","Dort gibt es keine weiteren Router. So werden keine Updates verschickt und keine gefälschten Routen angenommen."],
["fisi2","Routing","W25,S25","Was ist Router on a Stick?","Ein Router routet zwischen VLANs über einen einzigen Port. Dafür bekommt er pro VLAN ein Subinterface, und der Switchport ist ein Trunk."],
["fisi2","Routing","S26","Was macht VRRP?","Zwei Router teilen sich eine virtuelle Gateway-IP, die die Clients eintragen. Fällt der aktive Router aus, übernimmt der andere."],

// VLAN & Switching
["fisi2","VLAN & Switching","W24,W25,W26","Nenne zwei Vorteile von VLANs.","Netze werden logisch getrennt, was die Sicherheit erhöht. Man braucht weniger Hardware und kleinere Broadcast-Domänen."],
["fisi2","VLAN & Switching","W24,W26","Was bedeuten tagged und untagged an einem Switchport?","Untagged (Access) gehört zu genau einem VLAN, dort hängen Endgeräte. Tagged (Trunk) führt mehrere VLANs mit 802.1Q-Tag, z. B. zum Router oder nächsten Switch."],
["fisi2","VLAN & Switching","W26","Ein PC hängt an einem Trunk-Port statt an einem Access-Port. Was passiert?","Er bekommt keine Verbindung, weil er mit getaggten Frames nichts anfangen kann. Der Port muss auf Access im richtigen VLAN."],
["fisi2","VLAN & Switching","W25","Warum bekommen VoIP-Telefone ein eigenes VLAN?","Sprache lässt sich per QoS bevorzugen, und der Telefonverkehr ist vom Datennetz getrennt."],
["fisi2","VLAN & Switching","S25,S23","Was macht Spanning Tree bei zwei Leitungen zwischen zwei Switches?","Es blockiert eine Leitung, damit keine Schleife entsteht. Fällt die aktive aus, wird die blockierte freigeschaltet."],
["fisi2","VLAN & Switching","S25,S23","Was bringt Link Aggregation (LACP)?","Mehrere Leitungen werden zu einer gebündelt. Das ergibt mehr Bandbreite, und fällt eine aus, läuft es weiter."],
["fisi2","VLAN & Switching","S26","Was ist der Unterschied zwischen fest konfigurierter MAC und Sticky MAC bei Port Security?","Die feste MAC trägt der Admin ein. Bei Sticky lernt der Switch die erste MAC selbst und speichert sie."],
["fisi2","VLAN & Switching","S26","Wann hilft Port Security gegen einen Angreifer, wann nicht?","Sie hilft, wenn er ein fremdes Gerät ansteckt. Sie hilft nicht, wenn er ein erlaubtes Gerät nutzt oder dessen MAC fälscht."],
["fisi2","VLAN & Switching","W25","Nach einem Switch-Tausch geht der Glasfaser-Uplink nicht. Nenne zwei mögliche Ursachen.","Die Konfiguration liegt auf dem falschen Port, das SFP-Modul hat eine andere Wellenlänge als die Gegenseite, oder Sende- und Empfangsfaser sind vertauscht."],

// DHCP
["fisi2","DHCP","S23,S25","Wie läuft DHCP ab?","Discover, Offer, Request, Acknowledge (DORA)."],
["fisi2","DHCP","S25","Warum ist der DHCP-Discover ein Broadcast?","Der Client hat noch keine IP und kennt den DHCP-Server nicht."],
["fisi2","DHCP","W24,S23","Clients in einem neuen VLAN bekommen keine IP vom zentralen DHCP-Server. Warum?","DHCP-Broadcasts kommen nicht über den Router. Auf dem VLAN-Interface fehlt ein DHCP-Relay (ip helper-address)."],
["fisi2","DHCP","W26","Der Switch ist DHCP-Server, aber ein PC im VLAN 20 bekommt nur APIPA. Was kann in der Konfiguration falsch sein?","Der DHCP-Pool liegt nicht im selben Netz wie das VLAN-Interface."],
["fisi2","DHCP","S26","Welche Infos stehen in einer DHCP-Antwort?","IP-Adresse, Subnetzmaske, Gateway, DNS-Server, Domänenname und Lease-Zeit."],

// DNS
["fisi2","DNS","S23,S25","Wie wird www.ihk.de iterativ aufgelöst?","Der DNS-Server fragt nacheinander den Root-Server, den .de-Server und den Nameserver von ihk.de."],
["fisi2","DNS","Basis","Wofür stehen die DNS-Einträge A, AAAA, CNAME, MX und PTR?","A: Name zu IPv4. AAAA: Name zu IPv6. CNAME: Alias. MX: Mailserver. PTR: IP zu Name."],
["fisi2","DNS","S25,S24,W26","Clients mit 8.8.8.8 als DNS finden interne Server nicht. Warum?","Ein öffentlicher DNS-Server kennt die internen Namen nicht. Die Clients müssen den internen DNS-Server nutzen."],
["fisi2","DNS","S23","Was schützt DNSSEC?","Echtheit und Unverfälschtheit der DNS-Antworten durch digitale Signaturen. Verschlüsselt wird nichts."],
["fisi2","DNS","S26","Was ist Split-Horizon-DNS?","Ein Name liefert intern die private und extern die öffentliche IP."],

// NAT
["fisi2","NAT & PAT","W23,W24","Was ist der Unterschied zwischen NAT und PAT?","NAT tauscht die private gegen die öffentliche IP. PAT ändert zusätzlich den Port, damit viele Geräte eine öffentliche IP gleichzeitig nutzen können."],
["fisi2","NAT & PAT","W25","Warum kommt ein Paket mit privater Absender-IP ohne NAT nicht durchs Internet?","Private Adressen werden im Internet nicht geroutet, eine Antwort fände nicht zurück."],
["fisi2","NAT & PAT","W25","Warum funktioniert NAT auch bei TLS-verschlüsselten Verbindungen?","TLS verschlüsselt nur die Nutzdaten. IP-Adressen und Ports im Header kann der Router weiter ändern."],
["fisi2","NAT & PAT","S24,W25","Wie macht man einen internen Webserver von außen erreichbar?","Mit Portweiterleitung (Destination NAT): Anfragen an die öffentliche IP auf Port 443 gehen an die interne IP des Servers."],

// Firewall & DMZ
["fisi2","Firewall & DMZ","S25,W26","Was ist der Unterschied zwischen Paketfilter und Stateful Inspection?","Ein Paketfilter prüft jedes Paket einzeln. Stateful Inspection merkt sich Verbindungen und lässt Antworten automatisch durch."],
["fisi2","Firewall & DMZ","S25,W22,S26","In welcher Reihenfolge baut man Firewall-Regeln auf?","Oben die erlaubten Dienste, so genau wie möglich. Ganz unten eine Regel, die alles andere verbietet."],
["fisi2","Firewall & DMZ","W26","Was ist der Unterschied zwischen Allowlist und Blocklist?","Bei der Allowlist ist alles verboten außer dem, was drinsteht. Bei der Blocklist ist alles erlaubt außer dem, was drinsteht."],
["fisi2","Firewall & DMZ","S25,S22","Was ist eine DMZ, und welche Server gehören hinein?","Ein eigenes Netz zwischen Internet und LAN. Dort stehen Server, die von außen erreichbar sein müssen, z. B. Webserver oder Mail-Relay."],
["fisi2","Firewall & DMZ","S25,S26","Nenne zwei Funktionen einer Next-Generation-Firewall.","Sie erkennt Anwendungen statt nur Ports und hat ein IPS eingebaut. Außerdem kann sie HTTPS aufbrechen und prüfen."],
["fisi2","Firewall & DMZ","S22","Was ist der Unterschied zwischen IDS und IPS?","Ein IDS erkennt Angriffe und meldet sie. Ein IPS blockiert sie zusätzlich."],
["fisi2","Firewall & DMZ","S26","Nenne zwei Dinge, vor denen eine Firewall nicht schützt.","Phishing und Social Engineering, Schadsoftware vom USB-Stick und Angriffe von bereits infizierten Rechnern im LAN."],
["fisi2","Firewall & DMZ","S26,S22","Was ist ein Reverse Proxy?","Ein Server vor den Webservern, der Anfragen von außen annimmt und weitergibt. Er kann TLS übernehmen, cachen und Last verteilen."],
["fisi2","Firewall & DMZ","Basis","Welche Ports nutzen SSH, DNS, HTTPS, RDP und IMAPS?","SSH 22, DNS 53, HTTPS 443, RDP 3389, IMAPS 993."],

// VPN & Sicherheit
["fisi2","VPN & Sicherheit","S23,W25","Was ist der Unterschied zwischen Site-to-Site- und Client-to-Site-VPN?","Site-to-Site verbindet ganze Standorte über ihre Router. Client-to-Site verbindet einzelne Geräte, z. B. im Homeoffice, mit dem Firmennetz."],
["fisi2","VPN & Sicherheit","W25","Welche Schutzziele erfüllt ein VPN?","Vertraulichkeit, Integrität und Authentizität."],
["fisi2","VPN & Sicherheit","W25","Ein Mitarbeiter kommt nicht ins VPN. Was prüfst du?","Ob er Internet hat, ob Zugangsdaten oder Zertifikat stimmen und ob das Netz vor Ort den VPN-Port blockiert."],
["fisi2","VPN & Sicherheit","S23","Ein IPsec-VPN funktioniert hinter einem Hotspot mit NAT nicht. Was hilft?","NAT-Traversal: IPsec wird in UDP 4500 verpackt."],
["fisi2","VPN & Sicherheit","W24","Der Browser meldet einen Zertifikatsfehler. Nenne zwei mögliche Ursachen.","Das Zertifikat ist abgelaufen, der Name passt nicht zur Adresse, oder die ausstellende CA ist unbekannt."],
["fisi2","VPN & Sicherheit","S26","Was ist ein Man-in-the-Middle-Angriff?","Ein Angreifer schaltet sich unbemerkt zwischen zwei Partner und liest oder verändert ihre Daten."],
["fisi2","VPN & Sicherheit","S26","Wie funktioniert ARP-Spoofing, und woran erkennst du es im Mitschnitt?","Der Angreifer gibt sich per gefälschter ARP-Antwort als Gateway aus. Im Mitschnitt gehört dieselbe IP plötzlich zu zwei MAC-Adressen."],

// WLAN
["fisi2","WLAN","S24,W21","Was unterscheidet WPA2-Personal und WPA2-Enterprise?","Personal nutzt ein Passwort für alle. Enterprise meldet jeden Nutzer einzeln über RADIUS an, so lassen sich einzelne Konten sperren."],
["fisi2","WLAN","W21","Was macht ein RADIUS-Server?","Er prüft zentral die Anmeldung, vergibt die Rechte, z. B. das VLAN, und protokolliert die Nutzung."],
["fisi2","WLAN","S24,S22","Wie funktioniert ein Gäste-WLAN mit Captive Portal?","Gäste melden sich auf einer Webseite mit einem Ticket an. Sie landen in einem eigenen Netz und kommen nur ins Internet."],
["fisi2","WLAN","S24","Welche 2,4-GHz-Kanäle überlappen sich nicht?","Die Kanäle 1, 6 und 11."],

// E-Mail
["fisi2","E-Mail","W24,S23","Wofür sind SPF, DKIM und DMARC da?","SPF legt fest, welche Server für die Domain senden dürfen. DKIM signiert Mails. DMARC sagt, was mit Mails passiert, die durchfallen."],
["fisi2","E-Mail","S24","Was ist der Unterschied zwischen IMAP und POP3?","Bei IMAP bleiben die Mails auf dem Server und sind auf allen Geräten gleich. POP3 lädt sie herunter."],

// Monitoring & Analyse
["fisi2","Monitoring & Analyse","W21","Was ist der Unterschied zwischen SNMP GET und TRAP?","Bei GET fragt der Manager einen Wert ab. Bei einem TRAP meldet sich das Gerät von selbst, z. B. bei einem Fehler."],
["fisi2","Monitoring & Analyse","W24,W26","Ein Ping auf einen Webserver schlägt fehl, die Seite lädt aber. Warum?","ICMP wird vom Server oder einer Firewall blockiert."],
["fisi2","Monitoring & Analyse","W21,S26","Wie funktioniert traceroute?","Es schickt Pakete mit TTL 1, 2, 3 und so weiter. Jeder Router, bei dem die TTL abläuft, meldet sich zurück."],
["fisi2","Monitoring & Analyse","W21,S26","Was bedeuten Sternchen in der traceroute-Ausgabe?","Dieser Router antwortet nicht, meist weil ICMP gefiltert wird. Das muss kein Fehler sein."],
["fisi2","Monitoring & Analyse","S26","Wie läuft der TCP-Handshake ab?","SYN, SYN-ACK, ACK."],
["fisi2","Monitoring & Analyse","S26,W22","Mit welchem Filter zeigst du in Wireshark nur Verkehr von und zu 10.0.0.5?","ip.addr == 10.0.0.5"],
["fisi2","Monitoring & Analyse","W26","Was ist 127.0.0.1?","Die Loopback-Adresse, also das eigene Gerät."],
["fisi2","Monitoring & Analyse","Basis","Was ist der Unterschied zwischen TCP und UDP?","TCP ist verbindungsorientiert und bestätigt jedes Paket. UDP schickt ohne Bestätigung und ist dadurch schneller, z. B. für DNS oder VoIP."],
["fisi2","Monitoring & Analyse","Basis","Nenne die sieben OSI-Schichten.","Bitübertragung, Sicherung, Vermittlung, Transport, Sitzung, Darstellung, Anwendung."],

// WAN & Verkabelung
["fisi2","WAN & Verkabelung","S25,W25","Nenne zwei Vorteile eines Business-Anschlusses.","Feste öffentliche IP und ein SLA mit kurzer Entstörzeit."],
["fisi2","WAN & Verkabelung","W25","Zwei unabhängige Leitungen haben je 99 % Verfügbarkeit. Wie hoch ist die Gesamtverfügbarkeit?","1 − 0,01 × 0,01 = 99,99 %."],
["fisi2","WAN & Verkabelung","W25,S22","Wie lange dauert eine 2-GiB-Datei über 50 Mbit/s mit 10 % Overhead?","2 × 1024³ × 8 × 1,1 Bit / 50.000.000 Bit/s ≈ 378 Sekunden, also gut 6 Minuten."],
["fisi2","WAN & Verkabelung","W22","Wie viel Bandbreite brauchen 12 Gespräche mit G.711 bei 10 % Overhead?","12 × 64 kbit/s × 1,1 = 844,8 kbit/s pro Richtung."],
["fisi2","WAN & Verkabelung","W26","Was ist der Unterschied zwischen Dark Fiber und Richtfunk?","Dark Fiber ist eine gemietete Glasfaser, die man mit eigener Technik betreibt. Richtfunk ist eine Funkstrecke und braucht Sichtverbindung."],
["fisi2","WAN & Verkabelung","W22,W23","Nenne zwei Gründe für Glasfaser statt Kupfer zwischen zwei Gebäuden.","Glasfaser schafft weit mehr als 100 m und ist unempfindlich gegen elektrische Störungen."],
["fisi2","WAN & Verkabelung","W26","Was sind Primär-, Sekundär- und Tertiärbereich der Verkabelung?","Primär: zwischen Gebäuden. Sekundär: zwischen den Etagen. Tertiär: auf der Etage bis zur Dose."],
["fisi2","WAN & Verkabelung","W22,W25","Was bewirkt QoS bei VoIP?","Sprachpakete werden bevorzugt verschickt, dadurch gibt es weniger Verzögerung und keine Aussetzer."],
["fisi2","Physische Sicherheit","W26","Nenne drei Maßnahmen, um einen Netzwerkschrank in einem öffentlichen Gebäude zu schützen.","Abschließen und den Zugang protokollieren, in einem Raum ohne Publikumsverkehr aufstellen und Standardpasswörter der Geräte ändern."],
["fisi2","Physische Sicherheit","W26","Was muss auf ein Hinweisschild zur Videoüberwachung?","Dass überwacht wird, wer verantwortlich ist, der Zweck, die Speicherdauer und ein Kontakt für weitere Infos."],
]);
