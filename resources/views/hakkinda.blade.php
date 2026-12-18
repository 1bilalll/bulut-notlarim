@extends('layouts.app')

@section('baslik', 'Hakkında')

@section('icerik')
  <header class="hero small">
    <div class="wrap">
      <p class="eyebrow">Proje hakkında</p>
      <h1>Bu proje nasıl çalışıyor?</h1>
    </div>
  </header>

  <main class="wrap prose">
    <p>Bulut Notlarım, Laravel ile geliştirilmiş basit bir web uygulamasıdır.
      Notlar bir controller içinde tutulur ve hem HTML sayfası hem de JSON API olarak sunulur.</p>

    <h2>Kullanılan bileşenler</h2>
    <ul>
      <li><strong>Route:</strong> <code>routes/web.php</code> adresleri controller'a bağlar.</li>
      <li><strong>Controller:</strong> <code>NotController</code> veriyi hazırlar.</li>
      <li><strong>Blade:</strong> <code>resources/views</code> altındaki şablonlar sayfayı oluşturur.</li>
      <li><strong>API:</strong> <code>/api/notlar</code> uç noktası JSON döner.</li>
    </ul>

    <h2>Yayın ortamları</h2>
    <ul>
      <li><strong>GCP Compute Engine:</strong> Nginx + PHP-FPM üzerinde gerçek Laravel uygulaması.</li>
      <li><strong>Cloudflare Workers:</strong> Aynı görünüm ve API, JavaScript ile yeniden yazıldı.</li>
    </ul>
  </main>
@endsection
