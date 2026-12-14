<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable implements MustVerifyEmail
{
    use HasFactory, Notifiable, HasApiTokens;

    protected $fillable = ['name', 'abizena', 'jaiotze_data', 'email', 'password'];
    protected $hidden = ['password', 'remember_token'];

    public function sendEmailVerificationNotification()
    {
        $this->notify(new \App\Notifications\PostaBerretsi());
    }

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'jaiotze_data' => 'date:Y-m-d',
        ];
    }
}
