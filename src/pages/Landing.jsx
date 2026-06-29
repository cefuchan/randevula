import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Logo from '../components/Logo.jsx'
import Button from '../components/Button.jsx'
import styles from './Landing.module.css'

/* ─── WhatsApp Chat Simulator ─── */
const CHAT_MESSAGES = [
  { id: 1, from: 'user', name: 'Zeynep A.', text: 'Merhaba, yarın için randevu almak istiyorum 🙏', time: '14:23' },
  { id: 2, from: 'bot', text: 'Merhaba Zeynep! 👋 Yarın uygun saatlerimiz:\n\n🕙 10:00\n🕑 14:00\n🕓 16:30\n\nHangisi uygun?', time: '14:23' },
  { id: 3, from: 'user', name: 'Zeynep A.', text: '14:00 olsun lütfen 😊', time: '14:24' },
  { id: 4, from: 'bot', text: '✅ Randevunuz oluşturuldu!\n\n📅 30 Haziran — 14:00\n💇 Saç kesim + boya\n\nYarın sabah size hatırlatma mesajı gönderilecek!', time: '14:24' },
]

function WaChatBubble({ msg, visible }) {
  const isBot = msg.from === 'bot'
  return (
    <div className={`${styles.chatMsg} ${isBot ? styles.chatBot : styles.chatUser} ${visible ? styles.visible : ''}`}>
      {!isBot && (
        <div className={styles.chatAvatar}>
          {msg.name?.split(' ').map(n => n[0]).join('')}
        </div>
      )}
      <div className={styles.chatBubble}>
        {!isBot && <span className={styles.chatName}>{msg.name}</span>}
        <p className={styles.chatText}>{msg.text}</p>
        <span className={styles.chatTime}>{msg.time}{isBot && ' ✓✓'}</span>
      </div>
    </div>
  )
}

function WaDemo() {
  const [visible, setVisible] = useState([])

  useEffect(() => {
    CHAT_MESSAGES.forEach((msg, i) => {
      setTimeout(() => {
        setVisible(v => [...v, msg.id])
      }, i * 1100 + 400)
    })
  }, [])

  return (
    <div className={styles.waDemo}>
      <div className={styles.waHeader}>
        <div className={styles.waHeaderAvatar}>
          <i className="ti ti-brand-whatsapp" />
        </div>
        <div>
          <p className={styles.waHeaderName}>KolayRandevu Bot</p>
          <p className={styles.waHeaderStatus}>
            <span className={styles.onlineDot} /> çevrimiçi
          </p>
        </div>
      </div>
      <div className={styles.waMsgs}>
        {CHAT_MESSAGES.map(msg => (
          <WaChatBubble key={msg.id} msg={msg} visible={visible.includes(msg.id)} />
        ))}
      </div>
    </div>
  )
}

/* ─── Features ─── */
const FEATURES = [
  {
    icon: 'ti-brand-whatsapp',
    color: 'var(--wa)',
    bg: 'var(--wa-bg)',
    border: 'var(--wa-border)',
    title: 'WhatsApp ile randevu',
    desc: 'Müşteriler bildiği uygulamadan randevu alır. Kurulum yok, uygulama indirme yok.',
  },
  {
    icon: 'ti-robot',
    color: 'var(--purple-light)',
    bg: 'var(--purple-glow)',
    border: 'var(--purple-border)',
    title: 'Akıllı otomasyon',
    desc: 'Onay, hatırlatma ve iptal mesajları otomatik gönderilir. Siz sadece işinize bakın.',
  },
  {
    icon: 'ti-calendar-event',
    color: 'var(--mint)',
    bg: 'var(--mint-bg)',
    border: 'var(--mint-border)',
    title: 'Çakışma önleme',
    desc: 'Akıllı takvim sistemi çift booking yapmaz. Personel bazlı slot yönetimi.',
  },
  {
    icon: 'ti-chart-bar',
    color: 'var(--amber)',
    bg: 'var(--amber-bg)',
    border: 'rgba(251,191,36,0.3)',
    title: 'Gerçek zamanlı analitik',
    desc: 'Doluluk oranı, gelir takibi ve müşteri davranış analizleri tek ekranda.',
  },
  {
    icon: 'ti-users',
    color: 'var(--mint)',
    bg: 'var(--mint-bg)',
    border: 'var(--mint-border)',
    title: 'Müşteri yönetimi',
    desc: 'Geçmiş randevular, notlar ve harcama geçmişi. Sadık müşteriyi tanıyın.',
  },
  {
    icon: 'ti-bell-ringing',
    color: 'var(--purple-light)',
    bg: 'var(--purple-glow)',
    border: 'var(--purple-border)',
    title: 'Akıllı hatırlatmalar',
    desc: 'Randevu öncesi otomatik mesaj. No-show oranını %40\'a kadar düşürün.',
  },
]

/* ─── Pricing ─── */
const PLANS = [
  {
    name: 'Başlangıç',
    price: '₺299',
    period: '/ay',
    desc: 'Tek lokasyon işletmeler için',
    features: ['500 randevu/ay', 'WhatsApp botu', 'E-posta desteği', '1 personel hesabı'],
    cta: 'Ücretsiz dene',
    highlight: false,
  },
  {
    name: 'Büyüme',
    price: '₺699',
    period: '/ay',
    desc: 'Büyüyen işletmeler için',
    features: ['Sınırsız randevu', 'WhatsApp botu + analitik', 'Öncelikli destek', '5 personel hesabı', 'Özel mesaj şablonları'],
    cta: 'Hemen başla',
    highlight: true,
    badge: 'En popüler',
  },
  {
    name: 'Kurumsal',
    price: 'Özel',
    period: '',
    desc: 'Çoklu şube işletmeler için',
    features: ['Çoklu lokasyon', 'API entegrasyonu', '7/24 öncelikli destek', 'Sınırsız personel', 'Özel entegrasyonlar'],
    cta: 'Satışla konuş',
    highlight: false,
  },
]

/* ─── Stats ─── */
const STATS = [
  { val: '12.000+', label: 'aktif işletme' },
  { val: '%94', label: 'müşteri memnuniyeti' },
  { val: '₺2.4M', label: 'aylık işlem hacmi' },
  { val: '%40', label: 'no-show azalması' },
]

/* ─── Main Component ─── */
export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>

      {/* ── Navbar ── */}
      <header className={styles.navbar}>
        <Logo />
        <nav className={styles.navLinks}>
          <a href="#ozellikler">Özellikler</a>
          <a href="#fiyatlar">Fiyatlar</a>
          <a href="#hakkinda">Hakkında</a>
        </nav>
        <div className={styles.navActions}>
          <Button variant="ghost" size="sm" onClick={() => navigate('/giris')}>Giriş yap</Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/giris')}>Ücretsiz başla</Button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            <i className="ti ti-brand-whatsapp" />
            WhatsApp entegrasyonu canlı
          </div>

          <h1 className={styles.heroTitle}>
            Randevunu <span>kolaylaştır,</span><br />
            işini büyüt
          </h1>

          <p className={styles.heroSub}>
            Her sektör için tasarlandı. Güzellik salonu, klinik, danışmanlık —
            müşterileriniz WhatsApp'tan randevu alır, siz sadece işinize bakarsınız.
          </p>

          <div className={styles.heroCtas}>
            <Button variant="primary" size="lg" onClick={() => navigate('/giris')}
              icon={<i className="ti ti-arrow-right" />}>
              14 gün ücretsiz dene
            </Button>
            <Button variant="ghost" size="lg" icon={<i className="ti ti-player-play" />}>
              Demo izle
            </Button>
          </div>

          <div className={styles.heroTrust}>
            <span>Kredi kartı gerekmez</span>
            <span className={styles.dot}>·</span>
            <span>Kurulum 5 dakika</span>
            <span className={styles.dot}>·</span>
            <span>İstediğin zaman iptal</span>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <WaDemo />
        </div>
      </section>

      {/* ── Stats ── */}
      <section className={styles.stats}>
        {STATS.map(s => (
          <div key={s.label} className={styles.statItem}>
            <span className={styles.statVal}>{s.val}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </section>

      {/* ── Features ── */}
      <section className={styles.features} id="ozellikler">
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>Özellikler</p>
          <h2>İşletmeniz için ihtiyacınız olan her şey</h2>
          <p className={styles.sectionSub}>Karmaşık yazılım yok. Kısa öğrenme eğrisi yok. Sadece çalışan bir sistem.</p>
        </div>
        <div className={styles.benefitsGrid}>
          <div className={styles.benefitCard}>
            <h3>WhatsApp üzerinden canlı rezervasyon</h3>
            <p>Misafirleriniz uygulamaya girmeden, bildikleri WhatsApp üzerinden hızlıca randevu alır. Saniyeler içinde tamamlanır.</p>
          </div>
          <div className={styles.benefitCard}>
            <h3>Takvimde tüm gün görünür</h3>
            <p>Bugünün saat kaçında kimin randevusu olduğu, telefon numarasıyla birlikte tek ekranda görünür.</p>
          </div>
          <div className={styles.benefitCard}>
            <h3>Bağlantı durumu kontrolü</h3>
            <p>WhatsApp ve Google Takvim bağlantınız anlık olarak takip edilir; senkronizasyon sorunları azaltılır.</p>
          </div>
          <div className={styles.benefitCard}>
            <h3>Hazır mesajlar kolayca ayarlanır</h3>
            <p>Onay, hatırlatma ve iptal mesajları için hazır şablonlar kullanarak iletişimi hızlandırın.</p>
          </div>
        </div>
      </section>

      <section className={styles.testimonials} id="hakkinda">
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>Müşteri Yorumları</p>
          <h2>Gerçek işletmelerin memnuniyeti</h2>
          <p className={styles.sectionSub}>Randevula ile daha hızlı rezervasyon, daha az iptal ve daha yüksek müşteri memnuniyeti.</p>
        </div>
        <div className={styles.testimonialGrid}>
          <div className={styles.testimonialCard}>
            <p>“WhatsApp üzerinden randevu almak müşterilerimiz için süreci inanılmaz kolaylaştırdı. Artık telefon trafiği %70 daha az.”</p>
            <span>— Derya G., Güzellik Salonu Sahibi</span>
          </div>
          <div className={styles.testimonialCard}>
            <p>“Takvimimi Google ile senkronize etmek ve hazır mesajlarla hatırlatma göndermek, işletmeyi düzenli tutmamı sağladı.”</p>
            <span>— Mert E., Klinik Yöneticisi</span>
          </div>
          <div className={styles.testimonialCard}>
            <p>“Tek ekranda güncel rezervasyonları görmek, hangi müşterinin ne zaman geldiğini hatırlamak için harika. Özellikle mobilde çok pratik.”</p>
            <span>— Selin A., Spor Salonu Sahibi</span>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className={styles.pricing} id="fiyatlar">
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>Fiyatlar</p>
          <h2>İşletme boyutuna göre fiyatlandırma</h2>
          <p className={styles.sectionSub}>Tüm planlarda 14 günlük ücretsiz deneme. Kredi kartı gerekmez.</p>
        </div>
        <div className={styles.planGrid}>
          {PLANS.map(p => (
            <div key={p.name} className={`${styles.planCard} ${p.highlight ? styles.planHighlight : ''}`}>
              {p.badge && <span className={styles.planBadge}>{p.badge}</span>}
              <div className={styles.planHeader}>
                <h3>{p.name}</h3>
                <p className={styles.planDesc}>{p.desc}</p>
              </div>
              <div className={styles.planPrice}>
                <span className={styles.priceVal}>{p.price}</span>
                <span className={styles.pricePer}>{p.period}</span>
              </div>
              <ul className={styles.planFeatures}>
                {p.features.map(f => (
                  <li key={f}>
                    <i className="ti ti-check" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={p.highlight ? 'primary' : 'ghost'}
                fullWidth
                size="md"
                onClick={() => navigate('/giris')}
              >
                {p.cta}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className={styles.ctaBanner}>
        <h2>Randevularını yönetmeye hazır mısın?</h2>
        <p>14 gün ücretsiz, kurulum 5 dakika, kredi kartı gerekmez.</p>
        <Button variant="primary" size="lg" onClick={() => navigate('/giris')}>
          Hemen başla — ücretsiz
        </Button>
      </section>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <Logo size="sm" />
        <p className={styles.footerText}>© 2026 Randevula. Türkiye'de tasarlandı 🇹🇷</p>
        <div className={styles.footerLinks}>
          <a href="#">Gizlilik</a>
          <a href="#">Kullanım koşulları</a>
          <a href="#">İletişim</a>
        </div>
      </footer>
    </div>
  )
}
