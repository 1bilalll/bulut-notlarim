<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\View\View;

class NotController extends Controller
{
    /**
     * Ders notları. Basit tutmak için veritabanı yerine bir dizi kullanılıyor.
     */
    private function notlar(): array
    {
        return [
            [
                'id' => 1,
                'etiket' => 'Ağ',
                'baslik' => 'AWS VPC',
                'ozet' => 'Bulutta yalıtılmış sanal ağ. Subnet, route table, Internet Gateway ve Security Group ile yönetilir.',
            ],
            [
                'id' => 2,
                'etiket' => 'DNS',
                'baslik' => 'Route 53',
                'ozet' => 'Alan adını IP adresine çeviren DNS servisi. Sağlık kontrolü ve trafik yönlendirme yapar.',
            ],
            [
                'id' => 3,
                'etiket' => 'Sunucu',
                'baslik' => 'GCP Compute Engine',
                'ozet' => 'Google Cloud üzerinde sanal Linux sunucu. Kurulum, güncelleme ve güvenlik bizim sorumluluğumuzda.',
            ],
            [
                'id' => 4,
                'etiket' => 'Edge',
                'baslik' => 'Cloudflare Workers',
                'ozet' => 'Sunucu yönetmeden kodu dünya genelindeki edge noktalarında çalıştıran serverless platform.',
            ],
        ];
    }

    public function anasayfa(): View
    {
        return view('home', ['notlar' => $this->notlar()]);
    }

    public function hakkinda(): View
    {
        return view('hakkinda');
    }

    public function apiListe(): JsonResponse
    {
        return response()->json([
            'platform' => 'Laravel ' . app()->version(),
            'toplam' => count($this->notlar()),
            'notlar' => $this->notlar(),
        ]);
    }

    public function apiTek(int $id): JsonResponse
    {
        $not = collect($this->notlar())->firstWhere('id', $id);

        if (! $not) {
            return response()->json(['hata' => 'Not bulunamadı'], 404);
        }

        return response()->json($not);
    }
}
