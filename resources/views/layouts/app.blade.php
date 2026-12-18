<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>@yield('baslik', 'Bulut Notlarım') | Ödev 03</title>
  <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>
<body>
  <nav class="nav">
    <div class="wrap nav-in">
      <a class="logo" href="{{ route('anasayfa') }}">☁ Bulut Notlarım</a>
      <div class="links">
        <a href="{{ route('anasayfa') }}">Ana sayfa</a>
        <a href="{{ route('hakkinda') }}">Hakkında</a>
        <a href="/api/notlar">API</a>
      </div>
    </div>
  </nav>

  @yield('icerik')

  <footer class="wrap footer">
    <p>Çalışma ortamı: <strong>Laravel {{ app()->version() }}</strong> · PHP {{ PHP_VERSION }}</p>
    <p>Bu sayfa bir eğitim ödevi için hazırlanmıştır. Kullanıcı verisi toplamaz.</p>
  </footer>
</body>
</html>
