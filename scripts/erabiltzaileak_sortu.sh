#!/bin/bash

FITXATEGIA="erabiltzaileak.txt"
KARPETA="/datuak/kirolgune"

set -e

# Bigarren partizioa egiaztatu
if ! mountpoint -q /datuak; then
    echo "Errorea: /datuak ez dago muntatuta."
    exit 1
fi

# Erabiltzaileen fitxategia egiaztatu
if [ ! -f "$FITXATEGIA" ]; then
    echo "Errorea: fitxategia ez da existitzen."
    exit 1
fi

mkdir -p "$KARPETA"

# Erabiltzaileak fitxategitik irakurri
while IFS=: read -r ERABILTZAILEA TALDEA; do
    [ -z "$ERABILTZAILEA" ] && continue

    if ! getent group "$TALDEA" > /dev/null; then
        groupadd "$TALDEA"
    fi

    if ! id "$ERABILTZAILEA" > /dev/null 2>&1; then
        useradd -M -g "$TALDEA" -s /bin/bash "$ERABILTZAILEA"
    fi

    mkdir -p "$KARPETA/$TALDEA/$ERABILTZAILEA"

    chown root:"$TALDEA" "$KARPETA/$TALDEA"
    chmod 750 "$KARPETA/$TALDEA"

    chown "$ERABILTZAILEA:$TALDEA" "$KARPETA/$TALDEA/$ERABILTZAILEA"
    chmod 700 "$KARPETA/$TALDEA/$ERABILTZAILEA"

    echo "$ERABILTZAILEA: behar bezala prestatuta"

done < "$FITXATEGIA"

echo "Prozesua amaituta."
