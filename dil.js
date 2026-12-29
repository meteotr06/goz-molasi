/* ============================================================
   DİL — Türkçe / English

   TASARIM KARARI: sözlüğün anahtarı Türkçe metnin KENDİSİ.
   Alternatifi her HTML öğesine data-c="anahtar" eklemekti; bu 179
   ayrı düzenleme demekti ve yeni oturmuş arayüzü bozma riski yüksekti.
   Bu yöntemde HTML'e hiç dokunulmuyor: sayfa yüklenince metin
   düğümleri geziliyor ve sözlükte TAM eşleşen varsa değiştiriliyor.

   "Tam eşleşme" şart: parça eşleştirmek, içinde Türkçe geçen her
   yeri bozardı.

   Dil seçimi: kayıtlı tercih → tarayıcı dili → Türkçe.
   ============================================================ */

const DIL_ANAHTAR = 'goz-molasi-dil';

const SOZLUK = {
  /* ---- 28.08.2026: HARF TABANLI OLMAYAN TARAMAYLA BULUNANLAR ----
     Yontem: sayfa iki dilde ayri ayri acilip metin dugumleri
     karsilastirildi; iki dilde BIREBIR AYNI kalan her metin aday
     sayildi (test-dil.html). Payda 338 metin, 34 aday.
     Neden onemli: eski denetim `cgiosu` harflerini ariyordu ve 34
     adayin ancak 19'unu gorebiliyordu -- 15'i harf tasimadigi ya da
     cumle parcasi oldugu icin gorunmuyordu. Harfe bakmak yerine iki
     dili karsilastirmak, dilin kendisine degil DAVRANISA bakiyor.
     Cumle parcalari da ayri anahtar: HTML'de `<b>` araya girince metin
     birden cok dugume boluniyor ve sozluk tam eslesme istiyor. */
  'seç': 'select',
  'Şimdi değil': 'Not now',
  'Bilgiler sekmesi': 'Info tab',
  'Sayaç sekmesi': 'Timer tab',
  'Küçük bir çalışmada daha iyi': 'Better in a small study',
  'Windows sürümünü': 'the Windows version',
  /* Istatistik cumlesi `<b>` ile parcalanmis: dort ayri dugum. */
  '8 saatlik bir günde': 'In an 8-hour day',
  '· toplam': '· total',
  'göz dinlenmesi': 'of eye rest',
  /* Bosta esigi cumlesi de parcali. */
  'Telefonda': 'On phones',
  ', bilgisayarda': ', on computers',
  'kapalı': 'off',
  'açık': 'on',
  /* ---- Kurulum şeridi ----
     DİKKAT: bu iki metinde hiç çğıöşü YOK; sınamanın harf tabanlı
     taraması onları göremez. 28.08.2026'da gözle bulundu. */
  'Uygulama olarak kurulabilir': 'Can be installed as an app',
  'Tarayıcı çubuğu olmadan, kendi penceresinde çalışır':
    'Runs in its own window, without the browser bar',
  /* ---- Tema adları ----
     `title` ve `aria-label` olarak yazılıyorlar; gözle görünmezler.
     DİKKAT: "Okyanus", "Kiraz", "Lavanta", "Buz", "Kum", "Zeytin",
     "Beyaz" Türkçe harf TAŞIMIYOR — sınamanın harf tabanlı denetimi
     onları göremez. Buraya elle eklendiler. */
  'Beyaz': 'White',
  'Gece moru': 'Night purple',
  'Dinginlik': 'Calm',
  'Okyanus': 'Ocean',
  'Orman': 'Forest',
  'Şafak': 'Dawn',
  'Gün batımı': 'Sunset',
  'Buz': 'Ice',
  'Lavanta': 'Lavender',
  'Kiraz': 'Cherry',
  'Bakır': 'Copper',
  'Kömür (renksiz)': 'Charcoal (colourless)',
  'Gökyüzü': 'Sky',
  'Kum': 'Sand',
  'Zeytin': 'Olive',
  'Açık (gündüz)': 'Light (daytime)',
  'Kâğıt (açık)': 'Paper (light)',
  /* ---- Gezinme etiketleri (HTML'de aria-label) ---- */
  'Bölümler': 'Sections',
  'Diğer uygulamalar': 'Other apps',
  /* ---- Ekran okuyucu ve ipucu metinleri ----
     Gözle görünmedikleri için görsel tarama bunları yakalayamaz.
     28.08.2026'da ölçüldü: İngilizce sayfada grafiğin aria-label'ı
     Türkçe okunuyordu. */
  'Link kopyalandı': 'Link copied',
  'Paylaş': 'Share',
  /* Rapor sekmesi: gun gezinme dugmeleri ve seviye cubugu. Yalniz
     `aria-label` olarak duruyorlar; ekran okuyucu Ingilizce kipte
     bunlari Turkce okuyordu (23.12.2026, test-dil.html). */
  'Önceki gün': 'Previous day',
  'Sonraki gün': 'Next day',
  'Seviye ilerlemesi': 'Level progress',
  /* ---- Hafta grafiği: gün adları ----
     Grafik yalnızca VERİ VARKEN çiziliyor; boş geçmişle sınama
     koşunca bu metinler DOM'da hiç olmuyor ve sınama geçiyordu. */
  'Bugün': 'Today',
  'Paz': 'Sun', 'Pzt': 'Mon', 'Sal': 'Tue', 'Çar': 'Wed',
  'Per': 'Thu', 'Cum': 'Fri', 'Cmt': 'Sat',
  /* ---- Mola ekranı: egzersizler ----
     BURASI SONRADAN ÜRETİLEN İÇERİK. Sayfa kurulduktan sonra
     yazıldığı için `sayfayiCevir` onu göremez; yazan satır `C()`
     kullanmak zorunda (arayuz.js, molaEkraniAc yakını).
     28.08.2026'da ölçüldü: İngilizce sayfada mola ekranı Türkçe
     kalıyordu — kullanıcının NE YAPACAĞINI söyleyen tek metin. */
  'Uzağa bak': 'Look far away',
  'Pencereden dışarı ya da odanın en uzak köşesine bak':
    'Look out the window, or at the farthest corner of the room',
  'Göz kırp': 'Blink',
  'Kapak kapandığında sen de tam kırp, gözünü sıkıca kapat':
    'Blink as the lid closes, shut your eyes tightly',
  'Yakın, uzak': 'Near, far',
  'Nokta büyüyünce parmağına, küçülünce uzağa bak':
    'Look at your finger as the dot grows, far away as it shrinks',
  'Gözünü kapat': 'Close your eyes',
  'Gözlerini kapat, yavaşça nefes al; bitince ses gelecek':
    'Close your eyes and breathe slowly; a sound plays when it ends',
  'Boynunu gevşet': 'Relax your neck',
  'Başını yavaşça çevir, omuzlarını geriye at':
    'Turn your head slowly, roll your shoulders back',
  /* ---- Başlık ve kimlik ---- */
  'Göz Molası': 'Eye Break',
  'Göz Molası başka bir sekmede açık': 'Eye Break is open in another tab',
  'Buradan devam et': 'Use here',
  /* ---- Ana ekran ---- */
  'Şimdi mola ver': 'Take a break now',
  'Sıfırla': 'Reset',
  'Bildirimler uygulama açıkken çalışır. Telefon kilitliyken ya da tarayıcı arka plandayken uyarı gelmeyebilir; bunun için verilerin bir sunucuya gitmesi gerekirdi, göndermiyoruz.':
    'Notifications work while the app is open. If your phone is locked or the browser is in the background, the alert may not arrive; delivering it would mean sending your data to a server, and we do not.',
  'Uygulama olarak kur': 'Install as app',
  'tamamlanan mola': 'breaks taken',
  'atlanan mola': 'breaks skipped',
  'takip edilen süre': 'time tracked',
  'bu sekmede geçen süre': 'time in this tab',
  'Bu sayaç sekme açıldığından beri işler. Bilgisayarın açık olduğu her anı ölçmek için Windows sürümünü kullan.':
    'This counter runs from the moment the tab opened. To measure every minute your computer is on, use the Windows version.',
  'Son 7 gün': 'Last 7 days',
  'Bugünkü durum': 'Today',
  'mola': 'breaks',
  'Yükleniyor…': 'Loading…',
  'Neden?': 'Why?',
  'Başka bir bilgi göster': 'Show another fact',
  'Sayaç': 'Timer',
  'Bilgiler': 'Facts',
  'Göz sağlığı': 'Eye health',
  'Pratik ipuçları': 'Practical tips',
  'Molalardaki egzersizler': 'Break exercises',
  'Dünyadan': 'From the world',
  'Ayrıntılı rehber': 'The full guide',
  'Nasıl?': 'How?',
  'Windows bilgisayarınızı korudu': 'Windows protected your PC',
  'Ek bilgi': 'More info',
  'Yine de çalıştır': 'Run anyway',
  'Kısayollar': 'Shortcuts',
  'Başlat / duraklat': 'Start / pause',
  'Temayı değiştir': 'Change theme',
  'Sayacı sıfırla': 'Reset the timer',
  'Bu liste': 'This list',
  'Boşluk': 'Space',
  'Anladım': 'Got it',
  'Sayaç sıfırdan başladı': 'The timer started over',
  'Yeni sürüm hazır': 'A new version is ready',
  'Yenile': 'Reload',
  'Ayarlar': 'Settings',
  'Kip': 'Mode',
  /* ---- Kipler ---- */
  'Çalışma': 'Focus',
  'Ders': 'Study',
  'Toplantı': 'Meeting',
  'Film · oyun': 'Film · gaming',
  '25 dk · 30 sn': '25 min · 30 s',
  'sessiz, seyrek': 'quiet, rare',
  'neredeyse hiç': 'almost never',
  /* ---- İlk açılış tanıtımı ---- */
  'Tekrar göster': 'Show again',
  'Tanıtımı kapat': 'Dismiss',
  /* ---- Mola ekranı ---- */
  'Gözünü ekrandan ayır': 'Look away from the screen',
  'Az kaldı, hazırlan': 'Almost done, get ready',
  'Odayı, pencereyi, uzaktaki bir noktayı süz. Yaklaşık 6 metre.':
    'Gaze at the room, the window, something far away. About 6 metres.',
  'saniye': 'seconds',
  'Bırakma…': 'Keep holding…',
  'Mola tamam': 'Break done',
  'Mola atlandı': 'Break skipped',
  '5 dk ertele': 'Snooze 5 min',
  'Dışarısı': 'Outside',
  'Senin durumun': 'Your progress',
  'İpucu': 'Tip',
  'Hava kalitesi': 'Air quality',
  /* ---- Ayarlar ---- */
  '10 dk · 20 sn': '10 min · 20 s',
  '30 dk · 30 sn': '30 min · 30 s',
  '45 dk · 1 dk': '45 min · 1 min',
  'Klasik 20-20-20 kuralı': 'The classic 20-20-20 rule',
  'Daha seyrek, daha uzun': 'Less often, but longer',
  'Odak bloğu sevenler için': 'For deep-focus blocks',
  'Dil / Language': 'Dil / Language',
  'Çalışma süresi': 'Work interval',
  'Mola süresi': 'Break length',
  'Ön uyarı': 'Advance warning',
  'Uzun mola': 'Long break',
  'Uzun çalışmadan sonra daha uzun bir mola':
    'A longer break after a long stretch of work',
  'Uzun mola süresi': 'Long break length',
  'Çalışma saatleri': 'Working hours',
  'Bu saatlerin dışında hatırlatma gelmez':
    'No reminders outside these hours',
  'Saat aralığı': 'Time range',
  'Mola atlanabilsin': 'Allow skipping breaks',
  'Uyarı sesi': 'Sound',
  'Mola başında ve sonunda kısa bir ses':
    'A short sound at the start and end of a break',
  'Titreşim': 'Vibration',
  'Mola başında ve sonunda telefon titresin':
    'Phone vibrates at the start and end of a break',
  'Açılışta kendiliğinden başla': 'Start automatically',
  'Arka planda çalışmaya devam et': 'Keep running in the background',
  'Uzun süre uzak kalınca sayacı sıfırla': 'Reset the timer after a long absence',
  'Molada kazayla çıkmayı önle': 'Prevent leaving the break by accident',
  'Ekran birazdan kararacak': 'The screen is about to go dark',
  'Şimdi molaya geç': 'Take the break now',
  'Çalışma saatleri, başlangıç': 'Working hours, start',
  'Çalışma saatleri, bitiş': 'Working hours, end',
  'Şehir ara': 'Search for a city',
  'Şifre': 'Password',
  'Boşta durdurma': 'Pause when idle',
  'Cihaz etkinliğini izle': 'Track device activity',
  'Sekme arka plandayken de çalışsın': 'Works while the tab is in the background',
  'Molalarda hava durumu': 'Weather during breaks',
  'Kapalı: molalarda yalnızca göz bilgisi gösterilir':
    'Off: breaks show eye facts only',
  'Konumumu kullan': 'Use my location',
  'Konumu unut': 'Forget location',
  'ya da şehir ara, örn. İzmir, Berlin':
    'or search a city, e.g. Izmir, Berlin',
  'Canlılık': 'Vividness',
  'Renklerin doygunluğu; yazı okunaklılığı değişmez':
    'Colour saturation; text legibility is unaffected',
  'Sakin': 'Calm',
  'Dengeli': 'Balanced',
  'Canlı': 'Vivid',
  'Renk teması': 'Colour theme',
  'Sistemle aynı': 'Match system',
  'Açık: şifreyi değiştirme ve verileri silme korumalı':
    'On: changing the PIN and erasing data are protected',
  'Seçince hemen uygulanır': 'Applies immediately',
  'Kilit şifresi': 'Lock PIN',
  'Kapalı: verileri silmek serbest': 'Off: data can be erased freely',
  'Şifreyi koy': 'Set PIN',
  'Şifreyi kaldır': 'Remove PIN',
  'Şifreyi değiştir': 'Change PIN',
  '4–8 hane': '4–8 digits',
  'Tüm verileri sıfırla': 'Erase all data',
  'Ayarlar, sayaçlar ve şifre silinir': 'Settings, counters and PIN are deleted',
  'Emin misin? Tekrar bas': 'Are you sure? Press again',
  'Bu işlem geri alınamaz.': 'This cannot be undone.',
  'Kaydet': 'Save',
  'Vazgeç': 'Cancel',
  'Onayla': 'Confirm',
  'Kapat': 'Close',
  'Neler değişti?': 'What changed?',
  'Ekle': 'Add',
  'Kur': 'Install',
  'İzin ver': 'Allow',
  'Desteklenmiyor': 'Not supported',
  'Hazır': 'Ready',
  'Çalışıyor': 'Running',
  'Duraklatıldı': 'Paused',
  'Mola geliyor': 'Break coming up',
  'Mola': 'Break',
  'Çalışma saati dışı': 'Outside working hours',
  '⏸ Duraklat': '⏸ Pause',
  /* ---- Çalışma anında yazılan metinler ---- */
  'Mola bitti, devam edebilirsin.': 'Break over, carry on.',
  'Mola atlandı.': 'Break skipped.',
  'Açık: önce konum ver ya da şehir ara':
    'On: set a location or search for a city first',
  'Sonuç yok.': 'No results.',
  'Çok fazla yanlış deneme; 30 saniye bekle.':
    'Too many wrong attempts; wait 30 seconds.',
  'Açık: sekme arka plandayken de cihazda hareket olup olmadığı görülüyor. Sadece "etkin mi, ekran kilitli mi" bilgisi; ne yaptığın değil.':
    'On: device activity is visible even while the tab is in the background. Only "active or idle, screen locked or not"; never what you are doing.',
  'Kapalı: sayaç yalnızca bu sekmedeki hareketi görüyor. Başka pencerede çalışırken "boşta" sanılabilir.':
    'Off: the timer only sees activity in this tab. Working in another window may look like idling.',
  'Bu tarayıcı cihaz etkinliğini paylaşmıyor (Chrome ve Edge destekliyor). Sayaç yalnızca bu sekmedeki hareketi görüyor.':
    'This browser does not share device activity (Chrome and Edge do). The timer only sees activity in this tab.',
  'Henüz mola yok. İlk molanı tamamladığında buraya günlük çubuğun düşecek.':
    'No breaks yet. Your daily bar appears here once you finish your first one.',
  'Cihaz etkinliği izniyle ölçülüyor; sekme arka plandayken de sayar.':
    'Measured with device-activity permission; counts in the background too.',
  /* ---- Şifre ---- */
  'Şifre gerekli': 'PIN required',
  'Bu işlem kilitli. Devam etmek için şifreni gir.':
    'This action is locked. Enter your PIN to continue.',
  'Şifremi unuttum': 'I forgot my PIN',
  'Şifreyi değiştirmek için önce mevcut şifreni gir.':
    'Enter your current PIN to change it.',
  'Kilidi kaldırmak için şifreni gir.': 'Enter your PIN to remove the lock.',
  'Verileri silmek için şifre gerekli.': 'A PIN is required to erase data.',
  'Şifre 4–8 rakam olmalı.': 'The PIN must be 4–8 digits.',
  /* ---- Kurulum ---- */
  'Ana ekrana ekle': 'Add to home screen',
  'Rapor': 'Report',
  'Ayarları aç / kapat': 'Open / close settings',
  'Dün': 'Yesterday',
  'Bu hafta': 'This week',
  'son 7 gün': 'last 7 days',
  'günde ortalama': 'daily average',
  'hedef tutan gün': 'days on goal',
  'ekran süresi': 'screen time',
  'Özeti paylaş': 'Share summary',
  'Günlük mola hedefi': 'Daily break goal',
  'Yalnızca bu uygulamada geçen süreyi sayar, telefonun tamamını değil':
    'Counts only time spent in this app; not your whole phone',
  'Hafta sonu': 'Weekend',
  'Akşam kipi': 'Evening mode',
  'Mola ekranı karartması': 'Break screen dimming',
  'Mola ekranında ne olsun': 'What to show during a break',
  'Nefes halkası ve egzersiz': 'Breathing ring and exercise',
  'Sadece nefes halkası': 'Breathing ring only',
  'Sadece sayaç': 'Timer only',
  'Mola sesi': 'Break sound',
  'Yumuşak': 'Soft',
  'Zil': 'Bell',
  'Sessiz': 'Silent',
  'Akşamdan sonra ekran ısınsın ve kısılsın':
    'Warm and dim the screen after evening',
  'Akşam saati': 'Evening starts at',
  'Kendi vurgu rengin': 'Your own accent colour',
  'Temanın üstüne yalnız vurgu rengi biner':
    'Only the accent colour overrides the theme',
  'Hafta içiyle aynı': 'Same as weekdays',
  'Kapalı: mola gelmesin': 'Off: no breaks',
  'Ayrı saat aralığı': 'Separate hours',
  'Hafta sonu saatleri': 'Weekend hours',
  'Hafta sonu saatleri, başlangıç': 'Weekend hours, start',
  'Hafta sonu saatleri, bitiş': 'Weekend hours, end',
  'Yeni Göz': 'New Eye',
  'Şimdi YAKINA bak, parmağına': 'Now look NEAR, at your finger',
  'Şimdi UZAĞA bak': 'Now look FAR',
  'Nefes al…   gözlerin kapalı kalsın':
    'Breathe in…   keep your eyes closed',
  'Yavaşça ver…   gözlerin kapalı kalsın':
    'Slowly out…   keep your eyes closed',
  'Yavaşça SAĞA çevir': 'Turn slowly RIGHT',
  'Yavaşça SOLA çevir': 'Turn slowly LEFT',
  'Aile kipi': 'Family mode',
  'Günlük ekran süresi': 'Daily screen time',
  'Yasak saatler': 'Blocked hours',
  'Yasak saatler, başlangıç': 'Blocked hours, start',
  'Yasak saatler, bitiş': 'Blocked hours, end',
  'Bu saatlerde uygulama açılmaz': 'The app will not open during these hours',
  'Yasak aralığı': 'Blocked range',
  'Aile kipini kapatmak için şifreni gir.':
    'Enter your password to turn off family mode.',
  'Şimdi bilgisayar zamanı değil': 'Not screen time right now',
  'Bugünün ekran süresi doldu': "Today's screen time is up",
  'Yasak saat ayarı okunamıyor': 'The blocked-hours setting is unreadable',
  'Ebeveyn girişi': 'Parent access',
  'Ek süre vermek için şifreni gir.': 'Enter your password to add time.',
  'sınır yok': 'no limit',
  'Uygulama gibi açılsın, internetsiz de çalışsın':
    'Opens like an app, works offline',
  'Ana ekranına ekle, internetsiz de çalışsın':
    'Add it to your home screen and use it offline',
  'Sağ üstten': 'From the top right',
  'düğmesine bas': 'tap the button',
  '“Ana Ekrana Ekle”': '“Add to Home Screen”',
  'Listeyi aşağı kaydır,': 'Scroll down the list,',
  /* ---- Alt bilgi ---- */
  'Göz sağlığı rehberi': 'Eye health guide',
  'Windows sürümü': 'Windows version',
  'tarayıcı, sekmesi kapalıyken hiçbir şey ölçemez':
    'a browser cannot measure anything while its tab is closed',
  'Kurulum': 'Installation',
  'yok': 'none',
  'indir, çalıştır': 'download and run',
  'Sekme kapalıyken ölçer mi': 'Measures while the tab is closed',
  'Bilgisayar açılışında başlar mı': 'Starts when the computer starts',
  'Hangi programda ne kadar durduğun': 'Time spent in each program',
  'Şifreyle kapanma koruması': 'PIN lock against closing',
  'Telefonda çalışır mı': 'Works on phones',
  'Kendiliğinden güncellenir mi': 'Updates itself',
  'evet': 'yes',
  'hayır': 'no',
  'yeniden indirilir': 'download again',
  '“Windows bilgisayarınızı korudu”': '“Windows protected your PC”',
  'uyarısı çıkar.': '.',
  'Gizlilik politikası': 'Privacy policy',
  'Kaynak kod': 'Source code',
  'Not:': 'Note:',
  've': 'and',
  'de': 'also',
  'Reklam': 'Ad',
  'Bu uygulama tıbbi tavsiye değildir. Gözünde sürekli ağrı, bulanık görme veya baş ağrısı varsa göz hekimine görün. Tüm veriler yalnızca bu cihazda saklanır, hiçbir yere gönderilmez.':
    'This app is not medical advice. See an eye doctor if you have persistent eye pain, blurred vision or headaches. All data stays on this device and is never sent anywhere.',
  /* ---- Diğer uygulamalar köprüsü ---- */
  'Diğer ücretsiz uygulamalarım': 'My other free apps',
  'Saatlik ve 7 günlük': 'Hourly and 7-day',
  'Döviz, altın ve tahmin': 'Currencies, gold and forecasts',
  'Haftalık Planlayıcı': 'Weekly Planner',
  'Ders ve iş programı': 'Study and work schedule',
  'Muhasebe': 'Bookkeeping',
  'Gelir, gider, kasa ve cari': 'Income, expenses, cash and accounts',
  'Hava Durumu': 'Weather',
  /* 28.08.2026 - `C()` ile cevrilen ama sozlukte OLMAYAN
     metinler. Bunlar Ingilizce arayuzde TURKCE cikiyordu;
     her biri yalnizca belirli bir DURUMDA ekrana geldigi icin
     goze carpmamislardi. Ekranda o an duran metni taramak
     yetmedi; kurali `sinama_sozluk.py` yaziyor. */
  'Molada ya da masa başında yapabileceğin küçük şeyler.': 'Small things you can do during a break or at your desk.',
  'Rehber şu an yüklenemedi.': 'The guide could not be loaded right now.',
  'Ayrı sayfada aç': 'Open in a separate page',
  'Bu tarayıcı canlılık ayarını desteklemiyor; tema renkleri olduğu gibi kullanılıyor.': 'This browser does not support the vividness setting; theme colours are used as they are.',
  'Bu cihaz titreşimi desteklemiyor': 'This device does not support vibration',
  /* 28.08.2026 - konum ve hava yazilari. Konum izni
     reddedilince Ingilizce arayuzde TURKCE cumle cikiyordu.
     Ceviri artik `havaDurumunuGoster` icinde yapiliyor, yani
     bu anahtarlar sozlukten geciyor ve eksigi `sinama_sozluk.py`
     yakaliyor. */
  'Konum alınıyor…': 'Getting your location…',
  'Konum unutuldu.': 'Location forgotten.',
  'Cihazın konum desteklemiyor.': 'Your device does not support location.',
  'Konum izni verilmedi. Aşağıdan şehir arayabilirsin.': 'Location permission was denied. You can search for a city below, or allow location from the padlock icon in the address bar.',
  'Konum alınamadı. Aşağıdan şehir arayabilirsin.': 'Could not get your location. You can search for a city below.',
  'her birkaç molada bir hava durumu gösterilir': 'the weather is shown every few breaks',
  // ---- v257: yeni ekranlar ----
  'Bildirimi aç': 'Turn on alerts',
  'Uzun mola zamanı': 'Time for a long break',
  'Uzun mola ver': 'Take a long break',
  '20 dakikada bir, 20 saniye uzağa bak.': 'Every 20 minutes, look far away for 20 seconds.',
  '6 saniyelik örneği gör': 'See a 6-second example',
  'Uygulama güncellendi': 'The app was updated',
  'Başlat': 'Start',
  'Duraklat': 'Pause',
  'Devam et': 'Resume',
  'Molaya başla': 'Start break',
  'atlanan': 'skipped',
  '0 dk': '0 min', '20 dk': '20 min', '20 sn': '20 s', '15 sn': '15 s', '5 dk': '5 min', '8 mola': '8 breaks', '0 puan': '0 points',
  '20 dk · 20 sn': '20 min · 20 s',
  'ekranda': 'on screen',
  'bu sekmede': 'in this tab',
  'cihaz başında': 'at the device',
  'göz molası': 'eye breaks',
  'Günlerin listesi': 'Day by day',
  'Saatlere göre': 'By hour',
  'Saatlik ekran süresi': 'Screen time by hour',
  'Yalnız bu uygulama açıkken geçen süre ölçülür. Bir web uygulaması telefonun toplam ekran süresini göremez.':
    'Only the time this app is open is measured. A web app cannot see your phone’s total screen time.',
  'Her sağlık iddiasının kaynağı altında yazıyor. Kanıtı zayıf olanı açıkça söylüyoruz.':
    'Every health claim has its source underneath. Where the evidence is weak, we say so.',
  'Uygulama': 'App',
  'İkisi de ücretsiz ve aynı işi yapar. Fark tarayıcının sınırı: sekme kapalıyken hiçbir şey ölçemez.':
    'Both are free and do the same job. The difference is the browser’s limit: it cannot measure anything while the tab is closed.',
  'Windows sürümü imzasızdır; ilk açılışta “Windows bilgisayarınızı korudu” uyarısı çıkar. “Ek bilgi” ve “Yine de çalıştır” ile açılır. Kaynak kodun tamamı açıktır.':
    'The Windows version is unsigned, so “Windows protected your PC” appears on first launch. Choose “More info”, then “Run anyway”. All of the source code is open.',
  'Windows sürümünü indir': 'Download the Windows version',
  'Hesap Araçları': 'Calculators (Turkish)',
  'Kur Pusulası': 'Exchange Rates (Turkish)',
  'Net maaş, kredi, kira, KDV': 'Net pay, loans, rent, VAT',
  'Şimdi ne yapıyorsun?': 'What are you doing now?',
  'Safari’nin altındaki': 'At the bottom of Safari, tap',
  'Telefonda kurulu uygulamanın simgesine basılı tut: “Şimdi mola ver”, “5 dakika duraklat” ve “Rehber” çıkar.':
    'On a phone, press and hold the installed app’s icon for “Take a break now”, “Pause for 5 minutes” and “Guide”.',
  'Mola ekranındayken kısayollar çalışmaz.': 'Shortcuts do not work during a break.',
  'Aynı anda tek sekme sayar. Burada devam edersen diğeri durur, hiçbir şey kaybolmaz.':
    'Only one tab counts at a time. Continue here and the other one stops; nothing is lost.',
  'Geçmek için basılı tut': 'Hold to skip',
  'Süreler': 'Times',
  'Mola sıklığı, uzunluğu ve günlük hedef': 'How often, how long, and your daily goal',
  'Görünüm': 'Appearance',
  'Renk teması ve akşam kipi': 'Colour theme and evening mode',
  'Mola ekranı': 'Break screen',
  'Ne görünsün, nasıl bitsin': 'What it shows and how it ends',
  'Kapatırsan atla ve ertele düğmeleri çıkmaz; bitirme düğmesi 20 saniye sonra belirir':
    'When off, there are no skip or postpone buttons; an end button appears after 20 seconds',
  'Tam ekrana geçer; geri tuşu ve Esc molayı bitirmez. Kilit değildir, sekme değiştirmek hep açıktır':
    'Goes full screen; Back and Esc do not end the break. It is not a lock: you can always switch tabs',
  'Ses ve bildirim': 'Sound and alerts',
  'Mola gelince nasıl haber verilsin': 'How you are told about a break',
  'Ne zaman çalışsın': 'When it runs',
  'Saatler, hafta sonu, arka plan, boşta kalma': 'Hours, weekend, background, idle time',
  'Telefonda tarayıcı arka plandaki sayfayı uyutabilir; o sırada mola uyarısı gelmeyebilir. Dönünce geçen süre gerçek saatten hesaplanır. Pili biraz daha çok kullanır.':
    'On a phone the browser may put a background page to sleep, so a break alert may not arrive. When you return, elapsed time is worked out from the real clock. Uses a little more battery.',
  'Açıkken 5 dakikadan uzun uzaklaşırsan sayaç baştan başlar. Kapalıyken kaldığın yerden devam eder.':
    'When on, being away for more than 5 minutes restarts the timer. When off, it continues where you left it.',
  'Ekrana dokunulmazsa sayaç durur': 'The timer stops when nothing is touched',
  'Ekrana dokunulmadı, sayaç durdu': 'No activity, timer stopped',
  'Molan seni bekliyor': 'Your break is waiting',
  'Aile kipi ve şifre': 'Family mode and PIN',
  'Günlük sınır, yasak saatler': 'Daily limit, blocked hours',
  'Şifre ister. Bu bir kilit değil sınırdır: uygulama başka tarayıcıdan açılabilir.':
    'Needs a PIN. This is a limit, not a lock: the app can still be opened in another browser.',
  'Şifre yalnız iki şeyi korur: şifreyi değiştirmeyi ve verileri silmeyi. Aile kipi açıksa kurallarını da korur.':
    'The PIN protects two things: changing the PIN and erasing data. With family mode on, it protects those rules too.',
  'Verilerim': 'My data',
  'Her şeyi sil ve baştan başla': 'Erase everything and start over',
  'Tarayıcının üç noktalı menüsünü aç, “Uygulamayı yükle” ya da “Ana ekrana ekle” de':
    'Open the browser’s three-dot menu and choose “Install app” or “Add to Home screen”',
  'Adres çubuğunun sağındaki yükleme simgesine bas': 'Click the install icon at the right of the address bar',
  'Petrol (açık)': 'Petrol (light)',
  'Petrol (koyu)': 'Petrol (dark)',
  'Göz Molası — Ekran Başında Göz Yorgunluğu İçin 20-20-20 Hatırlatıcısı':
    'Eye Break — 20-20-20 Reminder for Screen Eye Strain',
  'Kesikli çizgi hedefin, düz çizgi ortalaman.': 'Dashed line is your goal, solid line is your average.',
};


/* ---- Dil seçimi ---- */
function dilOku() {
  try {
    const kayitli = localStorage.getItem(DIL_ANAHTAR);
    if (kayitli === 'tr' || kayitli === 'en') return kayitli;
  } catch {}
  // Tarayıcı Türkçe değilse İngilizce göster — uygulama global.
  const t = (navigator.language || 'tr').toLowerCase();
  return t.startsWith('tr') ? 'tr' : 'en';
}

function dilYaz(d) {
  try { localStorage.setItem(DIL_ANAHTAR, d); } catch {}
}

let AKTIF_DIL = dilOku();

/** Saati kullanıcının bölgesine göre yazar.

    NEDEN VAR: saatler elle `getHours()` + `padStart(2,'0')` ile
    yazılıyordu, yani HER dilde 24 saat. Ölçüldü (test-dil.html):
    İngilizce kipte ekranda "00:25" görünüyordu, AM/PM hiç yoktu.
    Dili çevirip saat biçimini çevirmemek yarım yerelleştirmedir;
    "resumes at 14:30" bir Amerikalı için okunaklı değil.

    "İngilizce = 12 saat" DEMİYORUZ: en-GB de 24 saat kullanır.
    Karar tarayıcının bölgesine bırakılıyor — varsayım değil, bilgi.
    Türkçe seçilmişse tr-TR (24 saat) sabit. */
function saatYaz(tarih) {
  const yerel = AKTIF_DIL === 'tr' ? 'tr-TR' : (navigator.language || 'en');
  try {
    return tarih.toLocaleTimeString(yerel, { hour: '2-digit', minute: '2-digit' });
  } catch {
    return String(tarih.getHours()).padStart(2, '0') + ':' +
           String(tarih.getMinutes()).padStart(2, '0');
  }
}

/** Sayıyı DİLİN yazımıyla yazar.

    Ölçüldü (29.08.2026): Türkçe arayüzde "günde ortalama 6.7" ve
    "1433 dk" yazıyordu. Türkçede ondalık ayırıcı VİRGÜL, binlik
    ayırıcı NOKTA — yani "6.7" yanlış yazım, "1433" ise ayırıcısız.

    `saatYaz()` ile aynı mantık: Türkçe seçilmişse tr-TR sabit,
    değilse tarayıcının bölgesi. Varsayım değil, bilgi.

    Sayı değilse '0' döner — bozuk veri ekrana "NaN" yazmasın.

    NEREDE KULLANILMAZ: sayı MİKTAR değil KİMLİK ise. Sürüm numarası,
    yıl, port, piksel değeri, dosya adındaki sayı… Oralarda binlik
    ayırıcı YANLIŞ olur: "Sürüm 1.000" ya da "1.024 px" gibi. Bugün
    kullanıldığı dokuz yerin dokuzu da miktar (mola sayısı, dakika,
    toplam, ortalama) — kontrol edildi. Yeni bir yer eklerken önce
    "bu sayı bir miktar mı, bir ad mı?" diye sor. */
function SAYI(deger, basamak = 0) {
  const s = Number(deger);
  if (!Number.isFinite(s)) return '0';
  const yerel = AKTIF_DIL === 'tr' ? 'tr-TR' : (navigator.language || 'en');
  try {
    return s.toLocaleString(yerel, {
      minimumFractionDigits: basamak,
      maximumFractionDigits: basamak,
    });
  } catch {
    return String(s);
  }
}

/** Tek bir metni çevir. Sözlükte yoksa olduğu gibi döner —
    çevrilmemiş metin, boş metinden iyidir. */
function C(metin) {
  if (AKTIF_DIL === 'tr' || metin == null) return metin;
  const d = String(metin).trim();
  return SOZLUK[d] || SOZLUK[d.replace(/\s+/g, ' ')] || metin;
}

/** Sayı içeren metinler için: iki dilde ayrı kalıp.
    Sözlükte anahtar olarak tutulamazlar çünkü sayı her seferinde
    değişiyor. */
function CS(trKalip, enKalip) {
  return AKTIF_DIL === 'en' ? enKalip : trKalip;
}

/** Sayfadaki metin düğümlerini ve nitelikleri çevirir.
    TAM eşleşme arıyor: parça eşleştirmek içinde Türkçe geçen her
    yeri bozardı. */
function sayfayiCevir(kok = document.body) {
  if (AKTIF_DIL === 'tr') return;

  const gezgin = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT, {
    acceptNode(d) {
      const ust = d.parentElement;
      if (!ust) return NodeFilter.FILTER_REJECT;
      const e = ust.tagName;
      if (e === 'SCRIPT' || e === 'STYLE') return NodeFilter.FILTER_REJECT;
      return d.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const dugumler = [];
  while (gezgin.nextNode()) dugumler.push(gezgin.currentNode);
  for (const d of dugumler) {
    const ham = d.nodeValue;
    const kirp = ham.trim();
    // HTML'de satıra bölünmüş metinler tek boşluğa indirgenmeden
    // eşleşmiyordu (tanıtım kartı böyle kaçmıştı).
    const yeni = SOZLUK[kirp] || SOZLUK[kirp.replace(/\s+/g, ' ')];
    if (yeni) d.nodeValue = ham.replace(kirp, yeni);
  }

  for (const nit of ['placeholder', 'title', 'aria-label', 'label', 'alt']) {
    kok.querySelectorAll('[' + nit + ']').forEach((e) => {
      const yeni = SOZLUK[e.getAttribute(nit).trim()];
      if (yeni) e.setAttribute(nit, yeni);
    });
  }

  document.documentElement.lang = 'en';
  const b = SOZLUK[document.title.trim()];
  if (b) document.title = b;
}

/** Dili değiştir ve sayfayı yeniden yükle.
    Yeniden yükleme en güvenlisi: çeviri tek yönlü (tr → en), geri
    dönmek için sayfanın Türkçe hâlinin baştan kurulması gerekiyor. */
function diliDegistir(d) {
  dilYaz(d);
  location.reload();
}

if (typeof window !== 'undefined') {
  window.C = C;
  window.CS = CS;
  window.SAYI = SAYI;
  window.sayfayiCevir = sayfayiCevir;
  window.diliDegistir = diliDegistir;
  window.aktifDil = () => AKTIF_DIL;
}

if (typeof module !== 'undefined') {
  module.exports = { SOZLUK, C, CS, SAYI, sayfayiCevir, dilOku,
                     diliDegistir };
}
