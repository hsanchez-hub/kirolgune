<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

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

        if ($rola === 'admin') {
            $datuak['erabiltzaileak'] = User::count();
            $datuak['berretsitakoak'] = User::whereNotNull('email_verified_at')->count();
        }

        return response()->json($datuak);
    }
}
