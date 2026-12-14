# Erabiltzaileak eta baimenak — 3. Sprinta

Ubuntu Server 24.04.3 LTS sisteman probatua. Bigarren diskoaren partizioa `/datuak` helbidean muntatuta egon behar da. Erabili soilik administratzaileak berrikusitako erabiltzaile-fitxategia, proba-ingurunean.

```bash
cd scripts
chmod +x erabiltzaileak_sortu.sh
sudo ./erabiltzaileak_sortu.sh
sudo ls -lR /datuak/kirolgune
```

Taldeen karpetak: 750. Erabiltzaileen karpetak: 700. Kontuek ez dute pasahitzik ezarrita.

2026-12-14ko proba: lau kontu sortu dira, kg_admin erabiltzaileak bere karpetan fitxategia sortu du, kg_bazkide erabiltzaileari sarbidea ukatu zaio eta bigarren exekuzioa errorerik gabe amaitu da. Proba erabiltzaile eta talde berriekin egin da; ez erabili lehendik dauden sistemako kontuak.
