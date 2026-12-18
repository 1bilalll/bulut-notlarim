// Bulut Notlarım - Cloudflare Workers sürümü
// Laravel projesindeki sayfalar ve /api/notlar uç noktası JavaScript ile yeniden yazıldı.

const YAZAR = "Ad Soyad"; // <-- Kendi adını yaz

// Laravel'deki NotController::notlar() ile aynı veri
const NOTLAR = [
  { id: 1, etiket: "Ağ", baslik: "AWS VPC",
    ozet: "Bulutta yalıtılmış sanal ağ. Subnet, route table, Internet Gateway ve Security Group ile yönetilir." },
  { id: 2, etiket: "DNS", baslik: "Route 53",
    ozet: "Alan adını IP adresine çeviren DNS servisi. Sağlık kontrolü ve trafik yönlendirme yapar." },
  { id: 3, etiket: "Sunucu", baslik: "GCP Compute Engine",
    ozet: "Google Cloud üzerinde sanal Linux sunucu. Kurulum, güncelleme ve güvenlik bizim sorumluluğumuzda." },
  { id: 4, etiket: "Edge", baslik: "Cloudflare Workers",
    ozet: "Sunucu yönetmeden kodu dünya genelindeki edge noktalarında çalıştıran serverless platform." },
];

// Laravel'deki public/css/style.css ile aynı tasarım
const CSS = `
:root{--bg:#f6f8fb;--ink:#1b2433;--muted:#5b6678;--brand:#2f6fed;--card:#fff;--line:#e3e8f0}
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--ink);line-height:1.6}
.wrap{max-width:960px;margin:0 auto;padding:0 20px}
.nav{background:var(--card);border-bottom:1px solid var(--line)}
.nav-in{display:flex;justify-content:space-between;align-items:center;height:60px}
.logo{font-weight:700;color:var(--ink);text-decoration:none}
.links a{margin-left:18px;color:var(--muted);text-decoration:none}
.links a:hover{color:var(--brand)}
.hero{background:linear-gradient(135deg,#f38020,#f6a13a);color:#fff;padding:56px 0}
.hero.small{padding:36px 0}
.hero h1{margin:0 0 10px;font-size:2.2rem}
.eyebrow{margin:0 0 6px;opacity:.85;font-size:.9rem;letter-spacing:.03em}
.lead{max-width:620px;opacity:.95}
.author{margin-top:16px;opacity:.9}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:18px;margin:32px 0}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px}
.card h2{margin:8px 0;font-size:1.15rem}
.card p{color:var(--muted);margin:0 0 12px;font-size:.95rem}
.tag{display:inline-block;background:#eaf0fe;color:var(--brand);font-size:.75rem;font-weight:600;padding:2px 10px;border-radius:999px}
.more{color:var(--brand);text-decoration:none;font-size:.9rem}
.api,.prose{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px 24px;margin:0 auto 32px}
.prose{margin-top:32px}
code{background:#eef1f6;padding:2px 6px;border-radius:4px;font-size:.9em}
.footer{color:var(--muted);font-size:.85rem;padding-bottom:32px}
.footer p{margin:4px 0}
`;

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Laravel'deki layouts/app.blade.php karşılığı
function sayfa(baslik, icerik) {
  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(baslik)} | Ödev 03</title>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <nav class="nav">
    <div class="wrap nav-in">
      <a class="logo" href="/">☁ Bulut Notlarım</a>
      <div class="links">
        <a href="/">Ana sayfa</a>
        <a href="/hakkinda">Hakkında</a>
        <a href="/api/notlar">API</a>
      </div>
    </div>
  </nav>
  ${icerik}
  <footer class="wrap footer">
    <p>Çalışma ortamı: <strong>Cloudflare Workers</strong> · JavaScript (V8)</p>
    <p>Bu sayfa bir eğitim ödevi için hazırlanmıştır. Kullanıcı verisi toplamaz.</p>
  </footer>
</body>
</html>`;
}

// home.blade.php karşılığı
function anasayfa() {
  const kartlar = NOTLAR.map((n) => `
      <article class="card">
        <span class="tag">${esc(n.etiket)}</span>
        <h2>${esc(n.baslik)}</h2>
        <p>${esc(n.ozet)}</p>
        <a class="more" href="/api/notlar/${n.id}">JSON olarak gör →</a>
      </article>`).join("");

  return sayfa("Ana sayfa", `
  <header class="hero">
    <div class="wrap">
      <p class="eyebrow">Bulut Teknolojileri Eğitimi · Ödev 03</p>
      <h1>Bulut Notlarım</h1>
      <p class="lead">Eğitimde öğrendiğim bulut servislerinin kısa notları.
        Bu sürüm Cloudflare Workers üzerinde, sunucusuz olarak çalışıyor.</p>
      <p class="author">Hazırlayan: <strong>${esc(YAZAR)}</strong></p>
    </div>
  </header>
  <main class="wrap">
    <section class="cards">${kartlar}
    </section>
    <section class="api">
      <h2>API uç noktaları</h2>
      <ul>
        <li><code>GET /api/notlar</code> Tüm notları JSON olarak döner.</li>
        <li><code>GET /api/notlar/{id}</code> Tek bir notu döner.</li>
      </ul>
    </section>
  </main>`);
}

// hakkinda.blade.php karşılığı
function hakkinda() {
  return sayfa("Hakkında", `
  <header class="hero small">
    <div class="wrap">
      <p class="eyebrow">Proje hakkında</p>
      <h1>Bu sürüm nasıl çalışıyor?</h1>
    </div>
  </header>
  <main class="wrap prose">
    <p>Cloudflare Workers PHP çalıştırmadığı için Laravel projesinin görünümü ve API'si
      JavaScript ile yeniden yazıldı. Veri ve tasarım Laravel sürümüyle aynıdır.</p>
    <h2>Laravel → Workers eşleşmesi</h2>
    <ul>
      <li><strong>routes/web.php</strong> → <code>fetch()</code> içindeki URL kontrolü</li>
      <li><strong>NotController</strong> → <code>NOTLAR</code> dizisi ve fonksiyonlar</li>
      <li><strong>Blade şablonları</strong> → JavaScript template string'leri</li>
      <li><strong>response()-&gt;json()</strong> → <code>Response.json()</code></li>
      <li><strong>public/css/style.css</strong> → <code>/css/style.css</code> adresinden sunulan CSS</li>
    </ul>
  </main>`);
}

function html(govde, durum = 200) {
  return new Response(govde, { status: durum, headers: { "content-type": "text/html; charset=utf-8" } });
}

function json(veri, durum = 200) {
  return new Response(JSON.stringify(veri, null, 2), {
    status: durum,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const yol = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method !== "GET") {
      return json({ hata: "Sadece GET desteklenir" }, 405);
    }

    // routes/web.php karşılığı
    if (yol === "/") return html(anasayfa());
    if (yol === "/hakkinda") return html(hakkinda());
    if (yol === "/css/style.css") {
      return new Response(CSS, { headers: { "content-type": "text/css; charset=utf-8" } });
    }
    if (yol === "/api/notlar") {
      return json({ platform: "Cloudflare Workers", toplam: NOTLAR.length, notlar: NOTLAR });
    }
    const eslesme = yol.match(/^\/api\/notlar\/(\d+)$/);
    if (eslesme) {
      const not = NOTLAR.find((n) => n.id === Number(eslesme[1]));
      return not ? json(not) : json({ hata: "Not bulunamadı" }, 404);
    }

    return html(sayfa("Bulunamadı", `<main class="wrap prose"><h1>404</h1><p>Sayfa bulunamadı. <a href="/">Ana sayfaya dön</a></p></main>`), 404);
  },
};
