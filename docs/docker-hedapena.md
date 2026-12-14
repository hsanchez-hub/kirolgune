# Docker bidezko hedapena

Proba-ingurune isolatua: Laravel Apache bidez eta MySQL 8.4. Datu-baseak bolumen iraunkorra dauka eta ez du kanpoko atakarik. APIa 127.0.0.1:8080 helbidean bakarrik dago eskuragarri. Ez du lehendik dagoen MySQL edukiontzia erabiltzen.

Proiektuaren erroan .env.deploy fitxategia sortu (ez igo GitHubera):

```dotenv
APP_KEY=base64:ORDEZKATU
DB_PASSWORD=ORDEZKATU
DB_ROOT_PASSWORD=ORDEZKATU
APP_URL=http://localhost:8080
FRONTEND_URL=http://localhost:3000
MAIL_MAILER=log
```

Hiru sekretu desberdin sortu. APP_KEY 32 byte ausazkoen base64 kodetzea da.

```sh
docker compose --env-file .env.deploy -f compose.deploy.yaml up -d --build
docker compose --env-file .env.deploy -f compose.deploy.yaml exec api php artisan migrate --force
docker compose --env-file .env.deploy -f compose.deploy.yaml ps
```

Egiaztatu http://localhost:8080/up. Proba lokalean posta logetan geratzen da. Produkzioan SMTP kredentzial berriak, HTTPS alderantzizko proxya, APP_URL publikoa eta Vercel konfigurazioa falta dira. Ez erabili benetako erabiltzaile-daturik probetan. Ez erabili down -v datuak ezabatu nahi ez badira.