package app.neonhayran.mobil;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle b) {
        super.onCreate(b);
        HaberIsi.kur(getApplicationContext());
    }

    // Uygulamadan çıkarken bir kez bakılır, 15 dakikalık sıra beklenmez
    @Override
    public void onStop() {
        super.onStop();
        if (!isChangingConfigurations()) HaberIsi.simdi(getApplicationContext());
    }
}
