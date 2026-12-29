#!/bin/bash
# Açık bir Android cihazda ya da taklitçide deneme sürümünü kurup gezer
P=app.neonhayran.mobil
adb shell wm size 1080x2160
adb install -r "$1"&&adb shell pm grant $P android.permission.POST_NOTIFICATIONS
adb shell cmd locale set-app-locales $P --locales tr
adb logcat -c;adb logcat -v raw >/tmp/android.log & export IZLE=$!
adb shell am start -W -n $P/.MainActivity
bash araclar/kareler.sh /tmp/android.log "$2" bash araclar/android-goruntu.sh;S=$?
# Haber bildirimi: uygulamadan çıkılır, telefon örnek listeyi okuyup yalnız seçilen türün yeni haberini göstermeli
timeout 10 adb shell input keyevent HOME
bekle(){ for _ in $(seq 1 $1);do H=$(timeout 10 adb shell dumpsys notification --noredact|grep -aE 'android.title=.*(Deneme konseri|Eski haber|Görünmemeli)');[ -n "$H" ]&&break;sleep $2;done;}
bekle 30 2
# Süreç çıkarken kapandıysa haberi 15 dakikalık düzenli bakış getirmeli
[ -n "$H" ]||{ echo "DENETIM haber hemen gelmedi, düzenli bakış bekleniyor; süreç: $(timeout 10 adb shell pidof $P)"|tee -a "$2/denetim.txt";bekle 80 15;}
echo "DENETIM haber: $H"|tee -a "$2/denetim.txt"
timeout 20 adb shell cmd statusbar expand-notifications;sleep 3;timeout 20 adb exec-out screencap -p>"$2/13-haber.png";timeout 10 adb shell cmd statusbar collapse
timeout 20 adb shell "am start -W -a android.intent.action.VIEW -d 'app.neonhayran.mobil://haber?n=2#biletler' -n $P/.MainActivity";sleep 8
timeout 10 adb logcat -d -v raw|grep -aE 'DENETIM haber|WM-.*Haber|HaberIsi'|tee -a "$2/denetim.txt"
if [ "$(echo "$H"|grep -c .)" != 1 ]||! echo "$H"|grep -q 'Deneme konseri';then echo '::error::Haber bildirimi beklendiği gibi gelmedi';S=1;fi
# Taklitçi kapandıysa adb sonsuza kadar bekler; nedenini yaz ve hemen bitir
if ! timeout 10 adb get-state >/dev/null 2>&1;then
 echo "::error::Taklitçi deneme sırasında kapandı";free -m;sudo dmesg|grep -iE 'oom|killed|segfault|qemu'|tail -10
 exit 1
fi
adb shell dumpsys package com.google.android.webview|grep -m1 versionName
adb logcat -d -b crash|tail -40
exit $S
