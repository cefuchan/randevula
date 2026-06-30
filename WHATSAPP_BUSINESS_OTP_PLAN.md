# WhatsApp Business OTP Entegrasyon Planı

## Mevcut Durum
- Bu repo şu anda frontend-only React + Vite uygulaması.
- `src/pages/Login.jsx` halen e-posta / parola tabanlı demo giriş kullanıyor.
- Henüz backend / veritabanı / WhatsApp Business API entegrasyonu yok.

## Hedef
- Müşteri sadece telefon numarasını girsin.
- Telefon numarasına WhatsApp üzerinden OTP gönderilsin.
- Kullanıcı OTP’yi doğrulasın ve sistemde oturum açsın.
- Resmi WhatsApp Business Cloud API veya BSP üzerinden mesaj gönderimi yapılsın.

## Temel Gereksinimler
1. Backend hizmeti
   - Node.js / Express veya benzeri bir sunucu.
   - `/api/auth/request-otp` ve `/api/auth/verify-otp` endpoint’leri.
   - Güvenli, kısa süreli OTP üretimi.
   - JWT tabanlı oturum yönetimi.
2. WhatsApp Business entegrasyonu
   - Meta Business / WhatsApp Cloud API veya bir BSP (360dialog, Twilio Verify vb.).
   - Meta Developer App ve access token.
   - Telefon numarası ve gönderim şablonları.
   - Authentication kategorisinde onaylı WhatsApp şablon mesajları.
3. Veritabanı
   - Kullanıcı/tenant kayıtları.
   - Telefon numarası, OTP yaşam döngüsü, mesaj logları.
   - PostgreSQL / MongoDB / Supabase önerilir.
4. Asenkron işleme
   - Webhook yanıtları / mesaj sıralaması işlemleri.
   - Redis veya mesaj kuyruğu yönetimi.
5. Güvenlik / Veri uyumu
   - KVKK uyumluluğu.
   - TLS / HTTPS.
   - Kullanıcı verilerinin şifrelenmesi.
6. AI ve ek servisler
   - Yapay zeka kullanılacaksa OpenAI / Azure / başka bir sağlayıcı API anahtarı.
   - Randevu, SSS, canlı destek veya bot mantığı için ek servisler.

## Şu Anda Yapılamayanlar
- WhatsApp üzerinden gerçek OTP gönderimi.
- Resmi Meta Cloud API bağlantısı ve şablon onayı.
- Veritabanı kurulumu ve tenant izolasyonu.
- Mesaj kuyruğu ya da webhook bazlı asenkron işleme.
- Yapay zeka modelleri ile gerçek entegrasyon.
- Üretim ortamında TLS / domain / hosting ayarları.

## Kaydolman Gereken Hizmetler
- Meta Business hesabı ve WhatsApp Business Cloud API.
- Meta Developer App.
- Telefon numarası ve WhatsApp mesaj şablonu onayı.
- Eğer istenirse BSP sağlayıcısı: 360dialog, Twilio Verify, MessageBird.
- Veritabanı barındırma: PostgreSQL, MongoDB, Supabase, Railway vb.
- Queue / cache: Redis, RabbitMQ, Kafka.
- AI sağlayıcı: OpenAI, Azure OpenAI, Anthropic vb.
- Domain + SSL / hosting hizmeti.

## Önerilen MVP Akışı
1. Müşteri telefon numarasını girsin.
2. Backend `request-otp` endpoint’i güvenli OTP oluştursun.
3. WhatsApp Business API ile OTP mesajı gönderilsin.
4. Kullanıcı gelen kodu girsin.
5. Backend `verify-otp` endpoint’i doğrulasın.
6. Başarılıysa JWT üretip panel açsın.

## Hemen Yapılabilecekler
- Front-end üzerinde telefon numarası / OTP UI akışı oluşturulabilir.
- Mevcut e-posta/parola demo girişinin yerine passwordless telefon giriş tasarlanabilir.
- Backend hazır olduğunda bu formlardan API çağrısı yapılabilir.

## Not
Bu repoya şu an bir frontend şablonu ekleniyor; gerçek WhatsApp Business entegrasyonu için backend, API erişimi ve şablon onayı kesinlikle gereklidir.
