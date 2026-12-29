package app.neonhayran.mobil;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle b) {
        super.onCreate(b);
        HaberIsi.kur(getApplicationContext());
    }

    // Uygulamadan çıkarken bir kez bakılır, 15 dakikalık sıra beklenmez. onStop değil: belleği az telefonda süreç oraya varmadan kapatılabiliyor
    @Override
    public void onPause() {
        super.onPause();
        if (!isChangingConfigurations()) HaberIsi.simdi(getApplicationContext());
    }
}
