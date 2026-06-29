import { useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'
import styles from './Dashboard.module.css'

const appointments = [
  {
    time: '09:30',
    name: 'Selin Yıldız',
    phone: '0532 111 22 33',
    service: 'Saç kesim + bakım',
    status: 'Onaylandı',
    highlight: true,
  },
  {
    time: '10:15',
    name: 'Emre K.',
    phone: '0544 333 44 55',
    service: 'Cilt bakımı',
    status: 'Beklemede',
  },
  {
    time: '11:00',
    name: 'Buse A.',
    phone: '0555 222 11 00',
    service: 'Manikür',
    status: 'Onaylandı',
  },
  {
    time: '13:00',
    name: 'Mert D.',
    phone: '0533 777 88 99',
    service: 'Diş temizliği',
    status: 'Google Takvim',
  },
  {
    time: '14:45',
    name: 'Aylin Ş.',
    phone: '0505 123 45 67',
    service: 'Masaj seansı',
    status: 'WhatsApp',
  },
]

const quickMessages = [
  {
    title: 'Hatırlatma mesajı',
    text: 'Merhaba {isim}, yarınki randevunuz saat {saat} için onaylandı. Bekliyoruz! 😊',
    tag: 'Varsayılan',
  },
  {
    title: 'Onay mesajı',
    text: 'Randevunuz onaylandı! {tarih} — {saat}. Herhangi bir değişiklik olursa lütfen bize yazın.',
    tag: 'Hızlı',
  },
  {
    title: 'İptal bildirimi',
    text: 'Merhaba {isim}, {tarih} tarihli randevunuz iptal edildi. Yeni tarih için bize dönüş yapabilirsiniz.',
    tag: 'İsteğe bağlı',
  },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const reservations = appointments.length
  const whatsappConnected = true
  const googleCalendarConnected = false

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.topbar}>
          <div>
            <h1 className={styles.pageTitle}>Dashboard</h1>
            <p className={styles.pageSubtitle}>Bugünün rezervasyonları ve bağlantı durumun. Hemen takvime göz at.</p>
          </div>
          <Button onClick={() => navigate('/')} variant="ghost">Ana sayfaya dön</Button>
        </div>

        <div className={styles.statusCards}>
          <div className={styles.statusCard}>
            <div className={styles.statusIcon}><i className="ti ti-calendar-event" /></div>
            <div className={styles.statusInfo}>
              <p className={styles.statusLabel}>Toplam rezervasyon</p>
              <p className={styles.statusValue}>{reservations} kişi</p>
            </div>
          </div>

          <div className={styles.statusCard}>
            <div className={styles.statusIcon}><i className="ti ti-brand-whatsapp" /></div>
            <div className={styles.statusInfo}>
              <p className={styles.statusLabel}>WhatsApp bağlantısı</p>
              <p className={styles.statusValue}>{whatsappConnected ? 'Bağlı' : 'Bağlı değil'}</p>
            </div>
            <span className={`${styles.statusBadge} ${whatsappConnected ? styles.badgeConnected : styles.badgeDisconnected}`}>
              {whatsappConnected ? 'Aktif' : 'Kapalı'}
            </span>
          </div>

          <div className={styles.statusCard}>
            <div className={styles.statusIcon}><i className="ti ti-brand-google" /></div>
            <div className={styles.statusInfo}>
              <p className={styles.statusLabel}>Google Takvim</p>
              <p className={styles.statusValue}>{googleCalendarConnected ? 'Senkrone' : 'Bağlanmadı'}</p>
            </div>
            <span className={`${styles.statusBadge} ${googleCalendarConnected ? styles.badgeConnected : styles.badgeDisconnected}`}>
              {googleCalendarConnected ? 'Senkrone' : 'Bağlanmadı'}
            </span>
          </div>

          <div className={styles.statusCard}>
            <div className={styles.statusIcon}><i className="ti ti-message-circle" /></div>
            <div className={styles.statusInfo}>
              <p className={styles.statusLabel}>Hazır mesajlar</p>
              <p className={styles.statusValue}>{quickMessages.length} şablon</p>
            </div>
          </div>
        </div>

        <div className={styles.mainGrid}>
          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <h2 className={styles.cardTitle}>Bugünün Takvimi</h2>
                <p className={styles.cardMeta}>Saat bazlı gösterim, müşteri adı ve telefon.</p>
              </div>
              <span className={styles.calendarDay}>30 Haziran • Cumartesi</span>
            </div>

            <div className={styles.calendar}>
              {appointments.map((item) => (
                <div key={item.time} className={styles.timeRow}>
                  <div className={styles.timeLabel}>{item.time}</div>
                  <div className={styles.slot}>
                    <div className={`${styles.slotItem} ${item.highlight ? '' : styles.secondary}`}>
                      <div className={styles.slotTop}>
                        <span className={styles.slotService}>{item.service}</span>
                        <span className={styles.slotStatus}>{item.status}</span>
                      </div>
                      <p className={styles.clientName}>{item.name}</p>
                      <p className={styles.clientPhone}>{item.phone}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className={styles.rightColumn}>
            <div className={`${styles.card} ${styles.summaryCard}`}>
              <p className={styles.summaryLabel}>Bugünkü rezervasyon sayısı</p>
              <p className={styles.summaryValue}>{reservations}</p>
              <p className={styles.miniCardText}>Bugün kayıtlı randevuların özetini bu alandan takip edebilirsin.</p>
            </div>

            <div className={styles.miniCard}>
              <div className={styles.miniCardTitle}>Bağlantı durumları</div>
              <p className={styles.miniCardText}>WhatsApp ve Google Takvim bağlantı durumunu burada takip edebilirsin. Bağlantıyı kurmak daha hızlı hatırlatma ve senkronizasyon sağlar.</p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div>
                  <h2 className={styles.cardTitle}>Hazır Mesajlar</h2>
                  <p className={styles.cardMeta}>Sık kullanılan mesajları düzenleyebilirsin.</p>
                </div>
              </div>

              <div className={styles.quickMessages}>
                {quickMessages.map((msg) => (
                  <div key={msg.title} className={styles.messageItem}>
                    <div className={styles.messageHead}>
                      <span className={styles.messageTitle}>{msg.title}</span>
                      <span className={styles.messageTag}>{msg.tag}</span>
                    </div>
                    <p className={styles.messageBody}>{msg.text}</p>
                    <div className={styles.messageActions}>
                      <Button variant="ghost" size="sm" className={styles.buttonSmall}>Düzenle</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
