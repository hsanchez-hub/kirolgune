<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Auth\Events\Verified;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{
    public function erregistratu(Request $request)
    {
        $request->merge([
            'emaila' => Str::lower(trim((string) $request->input('emaila', ''))),
            'emailaKonfirmatu' => Str::lower(trim((string) $request->input('emailaKonfirmatu', ''))),
        ]);
        $datuak = $request->validate([
            'izena' => ['required', 'string', 'min:2', 'max:100'],
            'abizena' => ['required', 'string', 'min:2', 'max:100'],
            'jaiotzeData' => ['required', 'date_format:Y-m-d', 'before_or_equal:today'],
            'emaila' => ['required', 'email', 'max:150', 'unique:users,email'],
            'emailaKonfirmatu' => ['required', 'same:emaila'],
            'pasahitza' => ['required', 'string', 'max:72', Password::min(8)->mixedCase()->numbers()->symbols()],
        ]);
        $user = User::create([
            'name' => $datuak['izena'],
            'abizena' => $datuak['abizena'],
            'jaiotze_data' => $datuak['jaiotzeData'],
            'email' => $datuak['emaila'],
            'password' => Hash::make($datuak['pasahitza']),
        ]);
        event(new Registered($user));
        return response()->json(['message' => 'Begiratu zure posta elektronikoa.'], 201);
    }

    public function berretsi(Request $request, string $id, string $hash)
    {
        $user = User::findOrFail($id);
        abort_unless(hash_equals(sha1($user->getEmailForVerification()), $hash), 403);
        if (!$user->hasVerifiedEmail() && $user->markEmailAsVerified()) {
            event(new Verified($user));
        }
        return view('posta-berretsita', ['frontend' => config('app.frontend_url', 'http://localhost:3000')]);
    }

    public function saioaHasi(Request $request)
    {
        $datuak = $request->validate([
            'emaila' => ['required', 'email', 'max:150'],
            'pasahitza' => ['required', 'string', 'max:72'],
        ]);
        $user = User::where('email', Str::lower(trim($datuak['emaila'])))->first();
        if (!$user || !Hash::check($datuak['pasahitza'], $user->password)) {
            return response()->json(['message' => 'Posta edo pasahitza okerra da.'], 401);
        }
        if (!$user->hasVerifiedEmail()) {
            return response()->json(['message' => 'Berretsi posta elektronikoa lehenik.'], 403);
        }
        return response()->json([
            'token' => $user->createToken('kirolgune', ['*'], now()->addHours(8))->plainTextToken,
            'user' => $user,
        ]);
    }

    public function saioaItxi(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->noContent();
    }
}
