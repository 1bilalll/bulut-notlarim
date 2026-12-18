@extends('layouts.app')

@section('baslik', 'Ana sayfa')

@section('icerik')
  <header class="hero">
    <div class="wrap">
      <p class="eyebrow">Bulut Teknolojileri Eğitimi · Ödev 03</p>
      <h1>Bulut Notlarım</h1>
      <p class="lead">Eğitimde öğrendiğim bulut servislerinin kısa notları.
        Bu sürüm Laravel ile yazıldı ve Google Cloud üzerindeki bir Linux sunucuda çalışıyor.</p>
      <p class="author">Hazırlayan: <strong>Bilal Arslan</strong></p>
    </div>
  </header>

  <main class="wrap">
    <section class="cards">
      @foreach ($notlar as $not)
        <article class="card">
          <span class="tag">{{ $not['etiket'] }}</span>
          <h2>{{ $not['baslik'] }}</h2>
          <p>{{ $not['ozet'] }}</p>
          <a class="more" href="/api/notlar/{{ $not['id'] }}">JSON olarak gör →</a>
        </article>
      @endforeach
    </section>

    <section class="api">
      <h2>API uç noktaları</h2>
      <ul>
        <li><code>GET /api/notlar</code> Tüm notları JSON olarak döner.</li>
        <li><code>GET /api/notlar/{id}</code> Tek bir notu döner.</li>
      </ul>
    </section>
  </main>
@endsection
