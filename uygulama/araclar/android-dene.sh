#!/bin/bash
# Açık bir Android cihazda ya da taklitçide deneme sürümünü kurup gezer
P=app.neonhayran.mobil
adb shell wm size 1080x2160
adb install -r "$1"&&adb shell pm grant $P android.permission.POST_NOTIFICATIONS
adb shell cmd locale set-app-locales $P --locales tr
adb logcat -c;adb logcat -v raw >/tmp/android.log & export IZLE=$!
adb shell am start -W -n $P/.MainActivity
bash araclar/kareler.sh /tmp/android.log "$2" bash araclar/android-goruntu.sh;S=$?
# Taklitçi kapandıysa adb sonsuza kadar bekler; nedenini yaz ve hemen bitir
if ! timeout 10 adb get-state >/dev/null 2>&1;then
 echo "::error::Taklitçi deneme sırasında kapandı";free -m;sudo dmesg|grep -iE 'oom|killed|segfault|qemu'|tail -10
 exit 1
fi
adb shell dumpsys package com.google.android.webview|grep -m1 versionName
adb logcat -d -b crash|tail -40
exit $S
