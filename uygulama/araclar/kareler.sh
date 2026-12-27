#!/bin/bash
# Deneme sürümünün günlüğünü izler, her "KARE ad" satırında ekran görüntüsü alır.
# kareler.sh <günlük dosyası> <çıktı klasörü> <görüntü alan komut; son parametresi dosya adı olur>
G=$1;C=$2;shift 2;mkdir -p "$C";alinan=""
for _ in $(seq 1 700);do
 ad=$(grep -oaE 'KARE [0-9a-z-]+ \.' "$G" 2>/dev/null|tail -1|cut -d' ' -f2)
 if [ -n "$ad" ]&&[ "$ad" != "$alinan" ];then alinan=$ad;sleep 1;"$@" "$C/$ad.png";fi
 grep -qa 'DENETIM BITTI' "$G" 2>/dev/null&&break
 # Cihaz bağlantısı koparsa 'adb logcat' biter; beklemeyi uzatma
 [ -n "$IZLE" ]&&! kill -0 "$IZLE" 2>/dev/null&&break
 sleep 1
done
grep -oaE '(DENETIM|KARE|hatirlatma) .*' "$G"|tee "$C/denetim.txt"
grep -qa 'DENETIM BITTI' "$G"
