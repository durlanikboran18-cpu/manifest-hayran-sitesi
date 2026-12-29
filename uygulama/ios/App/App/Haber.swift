import BackgroundTasks
import UIKit
import UserNotifications

/// Haber bildirimleri: arada bir sitenin son bildirimlerine bakar, yenisi varsa telefonda gösterir. Apple'ın push hizmeti kullanılmaz.
/// Ne sıklıkta çalışacağına iPhone karar verir (uygulama ne kadar sık açılırsa o kadar sık).
/// Ayarı uygulama.js "haber" adıyla Preferences'a yazar; kapalıysa internete hiç çıkılmaz.
enum Haber {
    static let kimlik = "app.neonhayran.mobil.haber"
    private static let on = "CapacitorStorage."

    struct Ayar: Decodable { let turler: [String]; let dil: String; let adres: URL; let anahtar: String }
    struct Bildirim: Decodable { let id: Int; let tur: String; let baslik: String; let metin: String; let baslik_en: String?; let metin_en: String? }

    static func kur() {
        BGTaskScheduler.shared.register(forTaskWithIdentifier: kimlik, using: nil) { gorev in
            sirala()
            let is_ = Task { await bak(); gorev.setTaskCompleted(success: !Task.isCancelled) }
            gorev.expirationHandler = { is_.cancel() }
        }
        NotificationCenter.default.addObserver(forName: UIApplication.didEnterBackgroundNotification, object: nil, queue: .main) { _ in
            sirala()
            // Uygulamadan çıkarken bir kez bakılır
            var arka = UIBackgroundTaskIdentifier.invalid
            let bitir = { if arka != .invalid { UIApplication.shared.endBackgroundTask(arka); arka = .invalid } }
            arka = UIApplication.shared.beginBackgroundTask(expirationHandler: bitir)
            Task { @MainActor in await bak(); bitir() }
        }
    }

    private static func ayar() -> Ayar? {
        UserDefaults.standard.string(forKey: on + "haber").flatMap { try? JSONDecoder().decode(Ayar.self, from: Data($0.utf8)) }
    }

    private static func sirala() {
        guard ayar() != nil else { return BGTaskScheduler.shared.cancel(taskRequestWithIdentifier: kimlik) }
        let r = BGAppRefreshTaskRequest(identifier: kimlik)
        r.earliestBeginDate = Date(timeIntervalSinceNow: 15 * 60)
        try? BGTaskScheduler.shared.submit(r)
    }

    private static func sonGorulen() -> Int { Int(UserDefaults.standard.string(forKey: on + "haber-son") ?? "") ?? 0 }

    static func bak() async {
        guard let a = ayar(), await UNUserNotificationCenter.current().notificationSettings().authorizationStatus == .authorized else { return }
        var istek = URLRequest(url: a.adres, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 15)
        istek.setValue(a.anahtar, forHTTPHeaderField: "apikey")
        guard let (veri, cevap) = try? await URLSession.shared.data(for: istek), (cevap as? HTTPURLResponse)?.statusCode == 200,
              let liste = try? JSONDecoder().decode([Bildirim].self, from: veri) else { return }
        let yeniler = liste.filter { $0.id > sonGorulen() }.sorted { $0.id < $1.id }
        for b in yeniler where a.turler.contains(b.tur) {
            let i = UNMutableNotificationContent()
            i.title = a.dil == "tr" ? b.baslik : b.baslik_en ?? b.baslik
            i.body = a.dil == "tr" ? b.metin : b.metin_en ?? b.metin
            i.sound = .default
            // Dokunuşu hatırlatmalarla aynı yol karşılar (uygulama.js, localNotificationActionPerformed)
            i.userInfo = ["cap_extra": ["hash": b.tur == "sarki" ? "sarkilar" : "biletler"]]
            // Kimlik aynı olduğu için iki kez çalışsa da tek bildirim görünür
            try? await UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: String(900_000_000 + b.id), content: i, trigger: nil))
            print("DENETIM haber gösterildi \(b.id)")
        }
        if let s = yeniler.last?.id, s > sonGorulen() { UserDefaults.standard.set(String(s), forKey: on + "haber-son") }
    }
}
