<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PanelaController extends Controller
{
    public function ikusi(Request $request, string $rola)
    {
        $user = $request->user();
        abort_unless(in_array($rola, ['admin', 'harrera', 'begirale', 'bazkide', 'arrunta'], true)
            && $user->rola === $rola, 403);

        $datuak = [
            'izena' => $user->name,
            'rola' => $user->rola,
            'emaila' => $user->email,
            'posta_berretsita' => $user->hasVerifiedEmail(),
        ];

        $erreserbak = DB::table('erreserbak')->where('egoera', 'berretsita');
        $datuak['erreserbak'] = (clone $erreserbak)->when(!in_array($rola, ['admin', 'harrera'], true), fn ($q) => $q->where('user_id', $user->id))->count();
        $datuak['instalazioak'] = DB::table('instalazioak')->where('aktiboa', true)->count();
        $datuak['jarduerak'] = DB::table('jarduerak')->where('hasiera', '>=', now())->count();
        $okupatuak = (clone $erreserbak)->join('instalazioak', 'instalazioak.id', '=', 'erreserbak.instalazioa_id')
            ->where('instalazioak.aktiboa', true)->where('erreserbak.hasiera', '<=', now())->where('erreserbak.amaiera', '>', now())
            ->distinct()->count('instalazioak.id');
        $datuak['okupazioa'] = $datuak['instalazioak'] ? round(100 * $okupatuak / $datuak['instalazioak']) : null;

        if ($rola === 'admin') {
            $datuak['erabiltzaileak'] = User::count();
            $datuak['berretsitakoak'] = User::whereNotNull('email_verified_at')->count();
        }

        return response()->json($datuak);
    }
}
