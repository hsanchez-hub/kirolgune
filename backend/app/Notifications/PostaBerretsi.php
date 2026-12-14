<?php

namespace App\Notifications;

use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Notifications\Messages\MailMessage;

class PostaBerretsi extends VerifyEmail
{
    protected function buildMailMessage($url)
    {
        return (new MailMessage)
            ->subject('KirolGune — Berretsi zure posta elektronikoa')
            ->greeting('Ongi etorri KirolGunera!')
            ->line('Eskerrik asko kontua sortzeagatik. Berretsi zure posta elektronikoa beheko botoia sakatuz.')
            ->action('Posta elektronikoa berretsi', $url)
            ->line('Esteka iraungiko da. Konturik sortu ez baduzu, ez duzu ezer egin behar.')
            ->salutation('KirolGune taldea');
    }
}
