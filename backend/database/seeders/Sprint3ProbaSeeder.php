<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class Sprint3ProbaSeeder extends Seeder
{
    public function run(): void
    {
        if (!app()->environment('local', 'testing')) {
            throw new \RuntimeException('Proba datuak lokalean bakarrik.');
        }
        foreach (['Padel pista' => 'Padela', 'Futbol pista' => 'Futbola', 'Saskibaloi pista' => 'Saskibaloia'] as $izena => $mota) {
            DB::table('instalazioak')->updateOrInsert(['izena' => $izena], ['mota' => $mota, 'aktiboa' => true, 'updated_at' => now()]);
        }
        $id = DB::table('instalazioak')->where('izena', 'Saskibaloi pista')->value('id');
        DB::table('jarduerak')->updateOrInsert(['izena' => 'Saskibaloi entrenamendua (proba)', 'instalazioa_id' => $id], ['hasiera' => now()->addDay(), 'amaiera' => now()->addDay()->addHour(), 'plazak' => 12, 'updated_at' => now()]);
    }
}
