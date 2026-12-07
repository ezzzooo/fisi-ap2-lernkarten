// Rechentrainer: Aufgabengeneratoren mit zufälligen Werten und Lösungsweg
(() => {
"use strict";
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const de = (n, d = 2) => Number(n).toLocaleString("de-DE", { maximumFractionDigits: d });
const ipStr = n => [24, 16, 8, 0].map(s => (n >>> s) & 255).join(".");
const maskOf = p => p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0;
const bin8 = n => n.toString(2).padStart(8, "0");

// Feldtypen: num (Zahl, tol = absolute Toleranz), ip (IPv4-Adresse), text (exakter Text, z. B. IPv6/CIDR)
const G = [];
const add = (id, topic, deck, gen) => G.push({ id, topic, deck, gen });

/* ---------- IPv4 ---------- */
add("v4net", "IPv4: Netz & Broadcast", "fisi2", () => {
  const p = R(17, 30);
  const first = pick([10, 172, 192, 134, 81, 198]);
  const ip = ((first << 24) | (R(0, 255) << 16) | (R(0, 255) << 8) | R(1, 254)) >>> 0;
  const m = maskOf(p), net = (ip & m) >>> 0, bc = (net | (~m >>> 0)) >>> 0;
  const hosts = 2 ** (32 - p) - 2;
  const oct = p <= 24 ? (p <= 16 ? 2 : 3) : 4; // betroffenes Oktett
  const block = 2 ** (8 * oct - p);
  return {
    q: `Gegeben ist die Adresse <b>${ipStr(ip)}/${p}</b>. Bestimme Subnetzmaske, Netzadresse, Broadcast-Adresse und die Anzahl nutzbarer Hosts.`,
    f: [
      { l: "Subnetzmaske", t: "ip", a: ipStr(m) },
      { l: "Netzadresse", t: "ip", a: ipStr(net) },
      { l: "Broadcast", t: "ip", a: ipStr(bc) },
      { l: "Nutzbare Hosts", t: "num", a: hosts },
    ],
    s: `/${p} → Maske ${ipStr(m)}. Im ${oct}. Oktett beträgt die Blockgröße ${block}.<br>
        Die Netzadresse ist das größte Vielfache von ${block} ≤ dem Oktettwert → <b>${ipStr(net)}</b>.<br>
        Broadcast = nächste Netzadresse − 1 → <b>${ipStr(bc)}</b>.<br>
        Hosts = 2<sup>${32 - p}</sup> − 2 = <b>${de(hosts, 0)}</b>.`,
  };
});

add("v4split", "IPv4: Subnetze bilden", "fisi2", () => {
  const n = pick([2, 4, 8, 16, 3, 5, 6]);
  const bits = Math.ceil(Math.log2(n)), p = 24 + bits;
  const size = 2 ** (8 - bits), k = R(2, Math.min(2 ** bits, 6));
  const base = `192.168.${R(1, 254)}`;
  return {
    q: `Das Netz <b>${base}.0/24</b> soll in <b>mindestens ${n}</b> gleich große Subnetze geteilt werden. Neues Präfix? Nutzbare Hosts je Subnetz? Netzadresse und Broadcast des <b>${k}. Subnetzes</b>?`,
    f: [
      { l: "Neues Präfix (Zahl)", t: "num", a: p },
      { l: "Hosts je Subnetz", t: "num", a: size - 2 },
      { l: `Netzadresse Subnetz ${k}`, t: "ip", a: `${base}.${(k - 1) * size}` },
      { l: `Broadcast Subnetz ${k}`, t: "ip", a: `${base}.${k * size - 1}` },
    ],
    s: `${n} Subnetze → 2<sup>${bits}</sup> = ${2 ** bits} ≥ ${n} → ${bits} Bit leihen → /${p}.<br>
        Blockgröße 256 / ${2 ** bits} = ${size} → Hosts ${size} − 2 = <b>${size - 2}</b>.<br>
        Subnetz 1 beginnt bei .0, Subnetz ${k} bei (${k} − 1) × ${size} = <b>.${(k - 1) * size}</b>, Broadcast .${k * size - 1}.`,
  };
});

add("v4hosts", "IPv4: Präfix für Hostanzahl", "fisi2", () => {
  const h = pick([R(3, 6), R(10, 14), R(20, 30), R(40, 62), R(70, 126), R(130, 254), R(300, 510), R(600, 1022), R(1100, 2000)]);
  const bits = Math.ceil(Math.log2(h + 2)), p = 32 - bits;
  return {
    q: `Ein Subnetz muss <b>${h}</b> Hosts aufnehmen. Welches ist das größtmögliche Präfix (kleinstes Netz)? Wie viele Hosts sind dann nutzbar?`,
    f: [{ l: "Präfix (Zahl)", t: "num", a: p }, { l: "Nutzbare Hosts", t: "num", a: 2 ** bits - 2 }],
    s: `${h} Hosts + Netz + Broadcast = ${h + 2} Adressen → nächste Zweierpotenz 2<sup>${bits}</sup> = ${2 ** bits} → ${bits} Host-Bits → <b>/${p}</b> mit <b>${2 ** bits - 2}</b> Hosts.`,
  };
});

add("v4count", "IPv4: Subnetze zählen", "fisi2", () => {
  const p1 = R(16, 23), p2 = R(p1 + 2, Math.min(p1 + 7, 28));
  const n = 2 ** (p2 - p1), per = 2 ** (32 - p2) - 2;
  return {
    q: `Ein /${p1}-Netz wird in /${p2}-Subnetze aufgeteilt. Wie viele Subnetze entstehen, und wie viele Host-Adressen sind <b>insgesamt</b> nutzbar?`,
    f: [{ l: "Anzahl Subnetze", t: "num", a: n }, { l: "Nutzbare Hosts gesamt", t: "num", a: n * per }],
    s: `${p2} − ${p1} = ${p2 - p1} Bit → 2<sup>${p2 - p1}</sup> = <b>${n}</b> Subnetze.<br>Je Subnetz 2<sup>${32 - p2}</sup> − 2 = ${per} Hosts → ${n} × ${per} = <b>${de(n * per, 0)}</b>.`,
  };
});

add("bin", "Binär & Hex", "fisi2", () => {
  const v = R(1, 255), mode = R(0, 2);
  if (mode === 0) return { q: `Wandle die Dezimalzahl <b>${v}</b> in eine 8-stellige Binärzahl um.`, f: [{ l: "Binär", t: "text", a: bin8(v) }], s: `128 64 32 16 8 4 2 1 → ${bin8(v).split("").join(" ")} = <b>${bin8(v)}</b>` };
  if (mode === 1) return { q: `Wandle die Binärzahl <b>${bin8(v)}</b> in eine Dezimalzahl um.`, f: [{ l: "Dezimal", t: "num", a: v }], s: bin8(v).split("").map((b, i) => b === "1" ? 2 ** (7 - i) : null).filter(Boolean).join(" + ") + ` = <b>${v}</b>` };
  return { q: `Wandle die Dezimalzahl <b>${v}</b> in eine Hexadezimalzahl um.`, f: [{ l: "Hex", t: "text", a: v.toString(16).toUpperCase() }], s: `${v} = ${Math.floor(v / 16)} × 16 + ${v % 16} → <b>${v.toString(16).toUpperCase()}</b> (A=10 … F=15)` };
});

/* ---------- IPv6 ---------- */
add("v6count", "IPv6: Subnetze", "fisi2", () => {
  const from = pick([48, 52, 56, 60]), mode = R(0, 1);
  const pre = `2001:db8:${R(0x100, 0xfff).toString(16)}`;
  if (mode === 0) {
    const n = 2 ** (64 - from);
    return { q: `Du hast das Präfix <b>${pre}::/${from}</b>. Wie viele /64-Subnetze kannst du bilden?`, f: [{ l: "Anzahl /64-Netze", t: "num", a: n }], s: `64 − ${from} = ${64 - from} Bit → 2<sup>${64 - from}</sup> = <b>${de(n, 0)}</b>` };
  }
  const k = pick([2, 4, 8, 16, 3, 6, 12]), bits = Math.ceil(Math.log2(k));
  return { q: `Das Präfix <b>${pre}::/${from}</b> soll in mindestens <b>${k}</b> gleich große Netze geteilt werden. Welches Präfix haben die neuen Netze?`, f: [{ l: "Neues Präfix (Zahl)", t: "num", a: from + bits }], s: `2<sup>${bits}</sup> = ${2 ** bits} ≥ ${k} → ${bits} Bit → /${from} + ${bits} = <b>/${from + bits}</b>` };
});

/* ---------- Storage ---------- */
add("raid", "RAID-Kapazität", "fisi1", () => {
  const lvl = pick([0, 1, 5, 6, 10]);
  const n = lvl === 1 ? 2 : lvl === 10 ? pick([4, 6, 8]) : R(lvl === 6 ? 4 : 3, 12);
  const c = pick([2, 4, 6, 8, 10, 12, 16, 18, 20]);
  const net = lvl === 0 ? n * c : lvl === 1 || lvl === 10 ? n * c / 2 : lvl === 5 ? (n - 1) * c : (n - 2) * c;
  const f = lvl === 0 ? "n × K" : lvl === 1 || lvl === 10 ? "n / 2 × K" : lvl === 5 ? "(n − 1) × K" : "(n − 2) × K";
  return { q: `RAID ${lvl} aus <b>${n}</b> Festplatten à <b>${c} TB</b>. Wie groß ist die Nettokapazität in TB?`, f: [{ l: "Netto (TB)", t: "num", a: net }], s: `RAID ${lvl}: ${f} = <b>${net} TB</b>` };
});

add("raidneed", "RAID: Plattenbedarf", "fisi1", () => {
  const lvl = pick([5, 6, 10]), data = R(5, 40), c = pick([2, 4, 6, 8]), hs = R(0, 1);
  const d = Math.ceil(data / c), n = (lvl === 5 ? d + 1 : lvl === 6 ? d + 2 : d * 2) + hs;
  return { q: `Es werden <b>${data} TB</b> Nettospeicher benötigt. Platten à <b>${c} TB</b>, RAID ${lvl}${hs ? " plus <b>1 Hot Spare</b>" : ""}. Wie viele Platten werden benötigt?`, f: [{ l: "Anzahl Platten", t: "num", a: n }], s: `${data} / ${c} = ${de(data / c)} → aufgerundet ${d} Datenplatten. RAID ${lvl}: ${lvl === 5 ? d + " + 1" : lvl === 6 ? d + " + 2" : d + " × 2"}${hs ? " + 1 Hot Spare" : ""} = <b>${n}</b>` };
});

add("units", "TB / TiB / GiB", "fisi1", () => {
  const mode = R(0, 2);
  if (mode === 0) { const tb = pick([1, 2, 4, 8, 10, 12, 16, 20, 32]); const g = tb * 1e12 / 2 ** 30; return { q: `Wie viele <b>GiB</b> sind <b>${tb} TB</b>? (2 Nachkommastellen)`, f: [{ l: "GiB", t: "num", a: +g.toFixed(2), tol: 0.6 }], s: `${tb} TB = ${tb} × 10¹² Byte; ÷ 1024³ = <b>${de(g)} GiB</b>` }; }
  if (mode === 1) { const tib = pick([1, 2, 4, 6, 8, 10]); const tb = tib * 2 ** 40 / 1e12; return { q: `Wie viele <b>TB</b> (dezimal) sind <b>${tib} TiB</b>? (2 Nachkommastellen)`, f: [{ l: "TB", t: "num", a: +tb.toFixed(2), tol: 0.01 }], s: `${tib} × 2⁴⁰ Byte = ${de(tib * 2 ** 40, 0)} Byte ÷ 10¹² = <b>${de(tb)} TB</b>` }; }
  const t = R(3, 12), occ = pick([60, 70, 75, 80, 90]), g = pick([200, 300, 400, 500, 750]), y = R(2, 6);
  const res = (t * 1024 * occ / 100 + g * y) / 1024;
  return { q: `Ein Speicher von <b>${t} TiB</b> ist zu <b>${occ} %</b> belegt. Der Bestand wächst um <b>${g} GiB pro Jahr</b>. Wie viel TiB werden in <b>${y} Jahren</b> belegt sein? (2 Nachkommastellen)`, f: [{ l: "TiB", t: "num", a: +res.toFixed(2), tol: 0.02 }], s: `${t} × 1024 × ${occ / 100} = ${de(t * 1024 * occ / 100)} GiB + ${g} × ${y} = ${de(g * y, 0)} GiB → ${de(t * 1024 * occ / 100 + g * y)} GiB ÷ 1024 = <b>${de(res)} TiB</b>` };
});

/* ---------- Übertragung ---------- */
add("transfer", "Übertragungsdauer", "fisi2", () => {
  const gib = pick([1, 2, 4, 5, 8, 10, 15, 20, 50]), mbit = pick([16, 50, 100, 250, 500, 1000]), oh = pick([0, 5, 10, 20]);
  const bits = gib * 2 ** 30 * 8 * (1 + oh / 100), s = bits / (mbit * 1e6);
  return { q: `Eine <b>${gib} GiB</b> große Datei wird über eine <b>${mbit} Mbit/s</b>-Leitung übertragen${oh ? `, Protokoll-Overhead <b>${oh} %</b>` : ""}. Wie lange dauert das in Sekunden? (ganzzahlig gerundet)`, f: [{ l: "Sekunden", t: "num", a: Math.round(s), tol: 1 }], s: `${gib} × 1024³ × 8 = ${de(gib * 2 ** 30 * 8, 0)} Bit${oh ? ` × ${1 + oh / 100} = ${de(bits, 0)} Bit` : ""}<br>÷ ${de(mbit * 1e6, 0)} Bit/s = <b>${de(s)} s</b> ≈ ${Math.floor(s / 60)} min ${Math.round(s % 60)} s<br>Achtung: Leitung dezimal (Mbit = 10⁶), Datei binär (GiB = 2³⁰).` };
});

add("voip", "Bandbreite VoIP/IoT", "fisi2", () => {
  if (R(0, 1)) { const n = R(5, 40), oh = pick([10, 20, 25]); const r = n * 64 * (1 + oh / 100); return { q: `<b>${n}</b> gleichzeitige Gespräche mit G.711 (64 kbit/s) plus <b>${oh} %</b> Overhead. Benötigte Bandbreite in kbit/s je Richtung?`, f: [{ l: "kbit/s", t: "num", a: +r.toFixed(1), tol: 0.1 }], s: `${n} × 64 × ${1 + oh / 100} = <b>${de(r, 1)} kbit/s</b>` }; }
  const n = pick([200, 500, 800, 1200]), b = pick([40, 64, 100, 128]), per = pick([1, 2, 6]);
  const r = n * b * 8 * per / 60 / 1000;
  return { q: `<b>${n}</b> Sensoren senden je <b>${b} Byte</b>, und zwar <b>${per}×</b> pro Minute. Wie viel kbit/s ergibt das? (2 Nachkommastellen)`, f: [{ l: "kbit/s", t: "num", a: +r.toFixed(2), tol: 0.02 }], s: `${n} × ${b} Byte × ${per} = ${n * b * per} Byte/min ÷ 60 = ${de(n * b * per / 60)} Byte/s × 8 = ${de(n * b * per * 8 / 60)} bit/s = <b>${de(r)} kbit/s</b>` };
});

/* ---------- Verfügbarkeit ---------- */
add("avail", "Verfügbarkeit", "fisi1", () => {
  const mode = R(0, 2);
  if (mode === 0) { const a = pick([99, 99.5, 99.9, 99.95, 99.99]); const h = 8760 * (100 - a) / 100; return { q: `Ein Dienst hat eine zugesicherte Verfügbarkeit von <b>${de(a)} %</b> (24/7). Wie viele Stunden Ausfall pro Jahr sind maximal erlaubt? (2 Nachkommastellen)`, f: [{ l: "Stunden", t: "num", a: +h.toFixed(2), tol: 0.01 }], s: `8.760 h × ${de(100 - a)} % = <b>${de(h)} h</b>${h < 1 ? ` = ${de(h * 60)} min` : ""}` }; }
  if (mode === 1) { const a1 = pick([95, 98, 99, 99.5]), a2 = pick([95, 98, 99, 99.5]); const t = (1 - (1 - a1 / 100) * (1 - a2 / 100)) * 100; return { q: `Zwei <b>unabhängige</b> Internetanbindungen haben ${de(a1)} % und ${de(a2)} % Verfügbarkeit (parallel/redundant). Wie hoch ist die Gesamtverfügbarkeit in %? (4 Nachkommastellen)`, f: [{ l: "%", t: "num", a: +t.toFixed(4), tol: 0.0001 }], s: `1 − (1 − ${a1 / 100}) × (1 − ${a2 / 100}) = 1 − ${de((1 - a1 / 100) * (1 - a2 / 100), 6)} = <b>${de(t, 4)} %</b><br>(In Reihe wäre es ${a1 / 100} × ${a2 / 100} = ${de(a1 * a2 / 100, 4)} %.)` }; }
  const a = pick([99, 99.5, 99.9]), e = pick([300, 500, 800, 1200]); const h = 8760 * (100 - a) / 100;
  return { q: `Ein Webshop ist zu <b>${de(a)} %</b> verfügbar. Jede Stunde Ausfall kostet <b>${e} €</b> Umsatz. Wie hoch ist der jährliche Verlust in €?`, f: [{ l: "€", t: "num", a: +(h * e).toFixed(2), tol: 0.5 }], s: `8.760 h × ${de(100 - a)} % = ${de(h)} h × ${e} € = <b>${de(h * e)} €</b>` };
});

add("mtbf", "MTBF & Verfügbarkeit", "fisi1", () => {
  if (R(0, 1)) { const m = pick([500000, 800000, 1000000, 1200000, 2000000]), n = pick([4, 8, 10, 12, 16, 20, 24]); const r = m / n; return { q: `Eine Festplatte hat eine MTBF von <b>${de(m, 0)} h</b>. Wie groß ist die MTBF eines Systems aus <b>${n}</b> solchen Platten (ein Ausfall irgendeiner Platte zählt)? Ergebnis in Stunden.`, f: [{ l: "Stunden", t: "num", a: Math.round(r), tol: 1 }], s: `${de(m, 0)} / ${n} = <b>${de(r, 0)} h</b> ≈ ${de(r / 8760, 1)} Jahre` }; }
  const mtbf = pick([2000, 5000, 8000, 10000]), mttr = pick([2, 4, 8, 24, 48]); const a = mtbf / (mtbf + mttr) * 100;
  return { q: `MTBF = <b>${de(mtbf, 0)} h</b>, MTTR = <b>${mttr} h</b>. Wie hoch ist die Verfügbarkeit in %? (3 Nachkommastellen)`, f: [{ l: "%", t: "num", a: +a.toFixed(3), tol: 0.001 }], s: `MTBF / (MTBF + MTTR) = ${mtbf} / ${mtbf + mttr} = <b>${de(a, 3)} %</b>` };
});

/* ---------- Strom & Netzteil ---------- */
add("psu", "Netzteil & Leistung", "fisi1", () => {
  const parts = [["Mainboard", pick([30, 40, 50]), 1], ["CPU", pick([65, 90, 120, 150]), R(1, 2)], ["Festplatte", pick([5, 6, 8]), R(2, 8)], ["Lüfter", pick([3, 4, 6]), R(2, 6)], ["RAM-Modul", 4, pick([4, 8])]];
  const sum = parts.reduce((s, [, w, n]) => s + w * n, 0), res = pick([20, 25, 30]), eta = pick([85, 90, 92, 94]);
  if (R(0, 1)) return { q: `Ein Server enthält: ${parts.map(([n, w, k]) => `${k} × ${n} à ${w} W`).join(", ")}. Mit <b>${res} %</b> Reserve – welche Ausgangsleistung muss das Netzteil mindestens haben? (W, 1 Nachkommastelle)`, f: [{ l: "Watt", t: "num", a: +(sum * (1 + res / 100)).toFixed(1), tol: 0.1 }], s: `Summe: ${parts.map(([, w, k]) => `${k}×${w}`).join(" + ")} = ${sum} W<br>× ${1 + res / 100} = <b>${de(sum * (1 + res / 100), 1)} W</b> → nächste marktübliche Größe wählen.` };
  return { q: `Die Komponenten eines Servers benötigen zusammen <b>${sum} W</b>. Das Netzteil hat einen Wirkungsgrad von <b>${eta} %</b>. Welche Leistung nimmt es aus dem Stromnetz auf? (W, 1 Nachkommastelle)`, f: [{ l: "Watt", t: "num", a: +(sum / (eta / 100)).toFixed(1), tol: 0.1 }], s: `P<sub>ein</sub> = P<sub>aus</sub> / η = ${sum} / ${eta / 100} = <b>${de(sum / (eta / 100), 1)} W</b> (Verlust ≈ ${de(sum / (eta / 100) - sum, 1)} W Wärme)` };
});

add("power", "Stromkosten", "fisi1", () => {
  const n = R(1, 8), w = pick([150, 250, 300, 400, 500, 600, 800]), p = pick([0.28, 0.3, 0.32, 0.35, 0.4]), h = pick([24, 12, 10, 8]), d = h === 24 ? 365 : pick([220, 250, 365]);
  const k = n * w / 1000 * h * d * p;
  return { q: `<b>${n}</b> Gerät(e) mit je <b>${w} W</b> laufen <b>${h} h</b> pro Tag an <b>${d}</b> Tagen im Jahr. Strompreis <b>${de(p)} €/kWh</b>. Jährliche Stromkosten in €?`, f: [{ l: "€", t: "num", a: +k.toFixed(2), tol: 0.02 }], s: `${n} × ${w / 1000} kW × ${h} h × ${d} = ${de(n * w / 1000 * h * d)} kWh × ${de(p)} € = <b>${de(k)} €</b>` };
});

add("ups", "USV-Laufzeit", "fisi1", () => {
  const t = pick([20, 30, 40, 50, 60]), start = pick([2, 3, 4, 5, 6]), min = pick([10, 15, 20, 25, 30]);
  const pct = start / t * 100 + min;
  return { q: `Die USV-Akkus halten bei Volllast <b>${t} min</b> (= 100 %). Das Notstromaggregat braucht <b>${start} min</b> bis zur Übernahme, bei <b>${min} %</b> Restladung muss es spätestens laufen. Bei welchem Ladestand (%) muss es gestartet werden?`, f: [{ l: "%", t: "num", a: +pct.toFixed(1), tol: 0.1 }], s: `1 % = ${de(t / 100)} min → ${start} min = ${de(start / t * 100, 1)} %<br>${min} % + ${de(start / t * 100, 1)} % = <b>${de(pct, 1)} %</b>` };
});

/* ---------- Programmierung ---------- */
add("mod", "Division & Modulo", "fisi1", () => {
  const len = R(5, 8), id = R(10 ** (len - 1), 10 ** len - 1), pos = R(2, len - 1);
  const k = len - pos, d = Math.floor(id / 10 ** k) % 10;
  return { q: `Gegeben ist die ${len}-stellige ID <b>${id}</b>. Welchen Wert liefert <code>(id / ${10 ** k}) % 10</code> bei Ganzzahldivision? (= die ${pos}. Ziffer von links)`, f: [{ l: "Ergebnis", t: "num", a: d }], s: `${id} / ${de(10 ** k, 0)} = ${Math.floor(id / 10 ** k)} (Rest wird abgeschnitten) → ${Math.floor(id / 10 ** k)} % 10 = <b>${d}</b>` };
});

/* ---------- WiSo ---------- */
add("kv", "Sozialversicherung", "wiso", () => {
  const b = R(25, 60) * 100, z = pick([2.2, 2.4, 2.5, 2.6, 2.8, 2.9, 3.1]);
  const r = b * (14.6 + z) / 2 / 100;
  return { q: `Bruttogehalt <b>${de(b, 0)} €</b>, allgemeiner KV-Beitragssatz <b>14,6 %</b>, Zusatzbeitrag <b>${de(z, 1)} %</b>. Wie hoch ist der Arbeitnehmeranteil zur Krankenversicherung in €?`, f: [{ l: "€", t: "num", a: +r.toFixed(2), tol: 0.01 }], s: `(14,6 % + ${de(z, 1)} %) / 2 = ${de((14.6 + z) / 2, 2)} % → ${de(b, 0)} € × ${de((14.6 + z) / 2, 2)} % = <b>${de(r)} €</b>` };
});

add("rent", "Rentabilität & Gewinn", "wiso", () => {
  if (R(0, 1)) { const ek = R(10, 90) * 10000, g = R(5, 150) * 1000 / 10 * 10; const r = g / ek * 100; return { q: `Reingewinn <b>${de(g, 0)} €</b>, Eigenkapital <b>${de(ek, 0)} €</b>. Eigenkapitalrentabilität in %? (2 Nachkommastellen)`, f: [{ l: "%", t: "num", a: +r.toFixed(2), tol: 0.01 }], s: `${de(g, 0)} / ${de(ek, 0)} × 100 = <b>${de(r)} %</b>` }; }
  const a = R(2, 9) * 10000, b = R(1, 6) * 10000, g = R(3, 20) * 5000; const r = g * b / (a + b);
  return { q: `GmbH: Gesellschafter A hält <b>${de(a, 0)} €</b>, B <b>${de(b, 0)} €</b> Stammkapital. Der Gewinn von <b>${de(g, 0)} €</b> wird nach Geschäftsanteilen verteilt. Wie viel erhält B?`, f: [{ l: "€", t: "num", a: +r.toFixed(2), tol: 0.01 }], s: `${de(g, 0)} × ${de(b, 0)} / ${de(a + b, 0)} = <b>${de(r)} €</b>` };
});

window.CALC = G;
window.CALC_TOPICS = [...new Set(G.map(g => g.topic))];
})();
