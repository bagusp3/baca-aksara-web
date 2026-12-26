// Bentuk huruf sama dengan di aplikasi (core/Huruf.kt).
const HURUF = {" ":[20,""],"A":[68,"M2 100 L34 0 L66 100 M13 66 L55 66"],"B":[64,"M2 0 L2 100 M2 0 L32 0 A24 24 0 0 1 32 48 L2 48 M32 48 L36 48 A26 26 0 0 1 36 100 L2 100"],"C":[82,"M80 16 A48 50 0 1 0 80 84"],"H":[64,"M2 0 L2 100 M62 0 L62 100 M2 50 L62 50"],"T":[64,"M0 0 L64 0 M32 0 L32 100"],"a":[64,"M62 70 A30 30 0 1 0 2 70 A30 30 0 1 0 62 70 M62 40 L62 100"],"b":[64,"M2 0 L2 100 M2 70 A30 30 0 1 1 62 70 A30 30 0 1 1 2 70"],"c":[56,"M53.2 48.8 A30 30 0 1 0 53.2 91.2"],"d":[64,"M62 70 A30 30 0 1 0 2 70 A30 30 0 1 0 62 70 M62 0 L62 100"],"e":[64,"M3 70 L62 70 A30 30 0 1 0 53.2 91.2"],"f":[40,"M40 6 A17 17 0 0 0 16 20 L16 100 M0 42 L36 42"],"g":[64,"M62 70 A30 30 0 1 0 2 70 A30 30 0 1 0 62 70 M62 40 L62 110 A29 29 0 0 1 6 120"],"h":[56,"M2 0 L2 100 M2 67 A26 26 0 0 1 54 67 L54 100"],"i":[8,"M4 40 L4 100 M4 16 L4 17"],"j":[28,"M24 40 L24 118 A20 20 0 0 1 0 136 M24 16 L24 17"],"k":[48,"M2 0 L2 100 M44 42 L2 76 M17 65 L48 100"],"l":[8,"M4 0 L4 100"],"m":[84,"M2 40 L2 100 M2 61 A20 20 0 0 1 42 61 L42 100 M42 61 A20 20 0 0 1 82 61 L82 100"],"n":[56,"M2 40 L2 100 M2 67 A26 26 0 0 1 54 67 L54 100"],"o":[64,"M32 40 A30 30 0 1 0 32 100 A30 30 0 1 0 32 40"],"p":[64,"M2 40 L2 140 M2 70 A30 30 0 1 1 62 70 A30 30 0 1 1 2 70"],"q":[64,"M62 70 A30 30 0 1 0 2 70 A30 30 0 1 0 62 70 M62 40 L62 140"],"r":[38,"M2 40 L2 100 M2 67 A26 26 0 0 1 37 43"],"s":[50,"M45 50 C38 37 4 36 4 54 C4 72 47 66 47 84 C47 104 8 104 2 90"],"t":[40,"M18 10 L18 84 A15 15 0 0 0 40 95 M0 40 L38 40"],"u":[56,"M2 40 L2 73 A26 26 0 0 0 54 73 L54 40 M54 40 L54 100"],"v":[54,"M2 40 L27 100 L52 40"],"w":[78,"M2 40 L20 100 L39 40 L58 100 L76 40"],"x":[52,"M2 40 L50 100 M50 40 L2 100"],"y":[56,"M2 40 L28 98 M54 40 L13 140"],"z":[50,"M2 40 L48 40 L2 100 L48 100"]};
const NS = "http://www.w3.org/2000/svg", TENANG = matchMedia("(prefers-reduced-motion: reduce)").matches;

function tulis(kata, tebal, tinggi) {
  let x = tebal / 2, ekor = 0;
  const svg = document.createElementNS(NS, "svg");
  for (const c of kata) {
    const [lebar, d] = HURUF[c];
    if (d) {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", d); p.setAttribute("transform", `translate(${x} 0)`); svg.append(p);
      if ("gjpqy".includes(c)) ekor = 40;
    }
    x += lebar + tebal + (c === " " ? 0 : 6);
  }
  const w = x - tebal / 2 - 6, h = 100 + ekor + tebal;
  svg.setAttribute("viewBox", `0 ${-tebal / 2} ${w} ${h}`);
  svg.setAttribute("stroke-width", tebal); svg.setAttribute("aria-hidden", "true");
  if (tinggi) svg.style.width = `calc(${w / 100} * ${tinggi})`;
  return svg;
}
for (const e of document.querySelectorAll("[data-huruf]")) {
  const s = document.createElement("span"); s.textContent = e.textContent;
  s.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)";
  e.replaceChildren(s, tulis(e.dataset.huruf, 24, "var(--judul)"));
}

const KATA = {
  mata: { eja: "em, a, te, a", gambar: "👀" },
  bola: { eja: "be, o, el, a", gambar: "⚽" },
  ibu: { eja: "i, be, u", gambar: "👩" },
};
const WARNA = ["#f0605a", "#ffa91f", "#35b58a", "#9a6be0"];
const $ = (id) => document.getElementById(id);
const wadah = $("planet"), hasil = $("hasil"), tombol = $("gabung");
let kini = "mata", giliran = 0, audio = null;

function putar(nama) {
  audio?.pause();
  const a = audio = new Audio(`suara/${nama}.m4a`);
  return new Promise((ok) => {
    a.onended = a.onerror = a.onpause = ok;
    a.play().catch(ok);
  });
}
const tunggu = (ms) => new Promise((ok) => setTimeout(ok, ms));
async function bunyikan(b) {
  b.classList.add("bunyi");
  await putar("f_" + b.dataset.b);
  b.classList.remove("bunyi");
}
function pasang(kata) {
  giliran++; audio?.pause(); kini = kata; hasil.textContent = ""; tombol.disabled = false; tombol.textContent = "Gabungkan Bunyinya";
  $("eja").textContent = KATA[kata].eja; $("kata-eja").textContent = kata;
  wadah.classList.remove("rapat");
  wadah.replaceChildren(...[...kata].map((c, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.b = c; b.style.setProperty("--w", WARNA[i]); b.setAttribute("aria-label", "Bunyi huruf " + c);
    const g = tulis(c, 15); g.setAttribute("viewBox", `-8 -8 ${HURUF[c][0] + 16} 116`); b.append(g);
    b.onclick = () => { giliran++; tombol.disabled = false; bunyikan(b); };
    return b;
  }));
}
tombol.onclick = async () => {
  const ini = ++giliran; tombol.disabled = true; hasil.textContent = ""; wadah.classList.remove("rapat");
  for (const b of [...wadah.children]) { await bunyikan(b); if (ini !== giliran) return; }
  wadah.classList.add("rapat"); await tunggu(TENANG ? 0 : 450);
  if (ini !== giliran) return;
  hasil.textContent = `${kini} ${KATA[kini].gambar}`;
  await putar("w_" + kini);
  if (ini === giliran) { tombol.disabled = false; tombol.textContent = "Ulangi"; }
};
for (const b of document.querySelectorAll(".pilih button")) b.onclick = () => {
  for (const x of b.parentElement.children) x.setAttribute("aria-pressed", x === b);
  pasang(b.textContent);
};
pasang("mata");

// Video ada di YouTube dan baru dimuat setelah diketuk. Isi kodenya dari youtu.be/KODE; selama kosong, bagiannya tersembunyi.
const YOUTUBE = { mendatar: "VxLJEJee7yA", tegak: "cwoy6_5_Af8" };
const promo = $("promo"), sempit = matchMedia("(max-width: 760px)").matches && YOUTUBE.tegak;
const kode = sempit || YOUTUBE.mendatar;
if (kode) {
  $("video").hidden = false;
  if (sempit) { promo.classList.add("tegak"); promo.querySelector("img").src = "video/tegak.jpg"; }
  promo.onclick = () => {
    giliran++; audio?.pause(); tombol.disabled = false;
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${kode}?autoplay=1&playsinline=1&rel=0`;
    f.title = "Video perkenalan Baca Aksara"; f.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    f.referrerPolicy = "strict-origin-when-cross-origin"; f.className = promo.className;
    promo.replaceWith(f);
  };
}
