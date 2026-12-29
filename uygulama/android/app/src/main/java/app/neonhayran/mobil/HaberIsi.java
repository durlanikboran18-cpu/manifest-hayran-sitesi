package app.neonhayran.mobil;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.util.Log;
import androidx.annotation.NonNull;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.work.BackoffPolicy;
import androidx.work.Constraints;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.ExistingWorkPolicy;
import androidx.work.NetworkType;
import androidx.work.OneTimeWorkRequest;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;
import androidx.work.Worker;
import androidx.work.WorkerParameters;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.TimeUnit;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Haber bildirimleri: arada bir sitenin son bildirimlerine bakar, yenisi varsa telefonda gösterir.
 * Firebase kullanılmaz. Ayarı uygulama.js "haber" adıyla Preferences'a yazar; kapalıysa internete hiç çıkılmaz.
 */
public class HaberIsi extends Worker {

    public HaberIsi(@NonNull Context c, @NonNull WorkerParameters p) {
        super(c, p);
    }

    private static Constraints internet() {
        return new Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build();
    }

    // Android'in izin verdiği en sık aralık 15 dakika; pil tasarrufunda daha seyrek çalışır
    static void kur(Context c) {
        WorkManager.getInstance(c).enqueueUniquePeriodicWork("haber", ExistingPeriodicWorkPolicy.KEEP,
            new PeriodicWorkRequest.Builder(HaberIsi.class, 15, TimeUnit.MINUTES).setConstraints(internet()).setBackoffCriteria(BackoffPolicy.LINEAR, 10, TimeUnit.SECONDS).build());
    }

    static void simdi(Context c) {
        WorkManager.getInstance(c).enqueueUniqueWork("haber-simdi", ExistingWorkPolicy.KEEP,
            new OneTimeWorkRequest.Builder(HaberIsi.class).setConstraints(internet()).setBackoffCriteria(BackoffPolicy.LINEAR, 10, TimeUnit.SECONDS).build());
    }

    @NonNull
    @Override
    public Result doWork() {
        // İki iş aynı anda çalışırsa aynı haber iki kez gösterilmesin
        synchronized (HaberIsi.class) {
            try {
                bak();
            } catch (Exception e) {
                Log.w("Haber", "DENETIM haber hata " + e);
                // Bağlantı anlık koptuysa 10 saniye arayla iki kez daha bakılır
                if (getRunAttemptCount() < 2) return Result.retry();
            }
        }
        return Result.success();
    }

    private void bak() throws Exception {
        Context c = getApplicationContext();
        SharedPreferences p = c.getSharedPreferences("CapacitorStorage", Context.MODE_PRIVATE);
        String kayit = p.getString("haber", null);
        if (kayit == null || !NotificationManagerCompat.from(c).areNotificationsEnabled()) return;
        JSONObject ayar = new JSONObject(kayit);
        long son = Long.parseLong(p.getString("haber-son", "0")), yeni = son;
        String turler = ayar.getJSONArray("turler").toString();
        boolean tr = "tr".equals(ayar.optString("dil"));
        JSONArray l = new JSONArray(iste(ayar.getString("adres"), ayar.getString("anahtar")));
        // Liste yeniden eskiye gelir, eskiden başlanır
        for (int i = l.length() - 1; i >= 0; i--) {
            JSONObject b = l.getJSONObject(i);
            long id = b.getLong("id");
            if (id <= son) continue;
            yeni = Math.max(yeni, id);
            if (!turler.contains("\"" + b.getString("tur") + "\"")) continue;
            boolean en = !tr && !b.isNull("baslik_en");
            goster(c, ayar, id, b.getString("tur"), b.getString(en ? "baslik_en" : "baslik"), b.getString(en ? "metin_en" : "metin"));
        }
        // Bu sırada uygulamada kapatılıp açılmış olabilir, geriye gidilmez
        if (yeni > Long.parseLong(p.getString("haber-son", "0"))) p.edit().putString("haber-son", String.valueOf(yeni)).commit();
    }

    private static String iste(String adres, String anahtar) throws Exception {
        HttpURLConnection h = (HttpURLConnection) new URL(adres).openConnection();
        try {
            h.setConnectTimeout(15000);
            h.setReadTimeout(15000);
            h.setRequestProperty("apikey", anahtar);
            if (h.getResponseCode() != 200) throw new Exception("HTTP " + h.getResponseCode());
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] t = new byte[8192];
            try (InputStream g = h.getInputStream()) {
                for (int n; (n = g.read(t)) > 0 && o.size() < 200000; ) o.write(t, 0, n);
            }
            return o.toString("UTF-8");
        } finally {
            h.disconnect();
        }
    }

    private static void goster(Context c, JSONObject ayar, long id, String tur, String baslik, String metin) {
        if (Build.VERSION.SDK_INT >= 26) c.getSystemService(NotificationManager.class)
            .createNotificationChannel(new NotificationChannel("haber", ayar.optString("kanal", "manifest"), NotificationManager.IMPORTANCE_HIGH));
        // Dokununca uygulama ilgili sayfada açılır (uygulama.js, appUrlOpen)
        Uri u = Uri.parse("app.neonhayran.mobil://haber?n=" + id + "#" + ("sarki".equals(tur) ? "sarkilar" : "biletler"));
        PendingIntent ac = PendingIntent.getActivity(c, (int) id, new Intent(Intent.ACTION_VIEW, u, c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        try {
            NotificationManagerCompat.from(c).notify("haber", (int) id, new NotificationCompat.Builder(c, "haber")
                .setSmallIcon(R.drawable.ic_bildirim).setColor(0xFFFF4F9E).setContentTitle(baslik).setContentText(metin)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(metin)).setPriority(NotificationCompat.PRIORITY_HIGH)
                .setAutoCancel(true).setContentIntent(ac).build());
            Log.i("Haber", "DENETIM haber gösterildi " + id);
        } catch (SecurityException e) {
            Log.w("Haber", "izin yok");
        }
    }
}
