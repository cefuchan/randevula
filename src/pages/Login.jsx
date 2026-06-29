import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import styles from './Login.module.css'

/* ─── Tab: Giriş ─── */
function LoginForm({ onSuccess }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.email) e.email = 'E-posta gerekli'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Geçerli bir e-posta girin'
    if (!form.password) e.password = 'Şifre gerekli'
    else if (form.password.length < 6) e.password = 'En az 6 karakter olmalı'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 900)) // simulated auth
    setLoading(false)
    onSuccess()
  }

  const set = (k) => (e) => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors(er => ({ ...er, [k]: '' }))
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <Input
        label="E-posta"
        id="email"
        type="email"
        placeholder="ornek@isletme.com"
        value={form.email}
        onChange={set('email')}
        error={errors.email}
        icon={<i className="ti ti-mail" />}
        autoComplete="email"
      />
      <Input
        label="Şifre"
        id="password"
        type="password"
        placeholder="••••••••"
        value={form.password}
        onChange={set('password')}
        error={errors.password}
        icon={<i className="ti ti-lock" />}
        autoComplete="current-password"
      />
      <div className={styles.forgotRow}>
        <a href="#" className={styles.forgot}>Şifremi unuttum</a>
      </div>
      <Button type="submit" fullWidth size="md" disabled={loading}>
        {loading
          ? <><i className="ti ti-loader-2" style={{ animation: 'spin 1s linear infinite' }} /> Giriş yapılıyor...</>
          : 'Giriş yap'}
      </Button>
    </form>
  )
}

/* ─── Main ─── */
export default function Login() {
  const navigate = useNavigate()
  const [whatsappApi, setWhatsappApi] = useState('')
  const [googleApi, setGoogleApi] = useState('')

  const handleSuccess = () => navigate('/panel')

  return (
    <div className={styles.page}>
      {/* Left panel */}
      <div className={styles.left}>
        <Link to="/" className={styles.backLink}>
          <i className="ti ti-arrow-left" /> Ana sayfa
        </Link>
        <div className={styles.leftContent}>
          <Logo size="lg" />
          <h2 className={styles.leftTitle}>
            Randevularınızı WhatsApp ile yönetin
          </h2>
          <p className={styles.leftSub}>
            12.000+ işletme Randevula kullanıyor. Müşterileriniz WhatsApp'tan randevu alır, siz sadece işinize bakarsınız.
          </p>
          <div className={styles.callBox}>
            <p className={styles.callLabel}>Bizi arayın</p>
            <a className={styles.callPhone} href="tel:+905320000000">+90 532 000 00 00</a>
            <p className={styles.callNote}>Destek saatleri: 09:00 - 18:00</p>
          </div>
          <div className={styles.testimonial}>
            <p className={styles.quote}>
              "No-show oranımız %40 düştü, aylık 2 saat zaman kazandık. Kurulumu da gerçekten 5 dakika sürdü."
            </p>
            <div className={styles.author}>
              <div className={styles.authorAvatar}>AK</div>
              <div>
                <p className={styles.authorName}>Ayşe Kaya</p>
                <p className={styles.authorRole}>Bella Güzellik Salonu, İstanbul</p>
              </div>
            </div>
          </div>
          <div className={styles.trustBadges}>
            <div className={styles.badge}>
              <i className="ti ti-shield-check" />
              SSL güvenli
            </div>
            <div className={styles.badge}>
              <i className="ti ti-brand-whatsapp" />
              WhatsApp Business API
            </div>
            <div className={styles.badge}>
              <i className="ti ti-flag" />
              KVKK uyumlu
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className={styles.right}>
        <div className={styles.formCard}>
          <div className={styles.formBody}>
            <div className={styles.formHead}>
              <h3>Hesabınıza giriş yapın</h3>
              <p>İşletme panelinize erişin</p>
            </div>

            <LoginForm onSuccess={handleSuccess} />

            <div className={styles.integration}>
              <div className={styles.integrationTitle}>API entegrasyonları</div>
              <Input
                label="WhatsApp API"
                id="whatsapp-api"
                type="text"
                placeholder="WhatsApp API URL veya token"
                value={whatsappApi}
                onChange={(e) => setWhatsappApi(e.target.value)}
                icon={<i className="ti ti-brand-whatsapp" />}
                hint={whatsappApi ? 'Girildi' : 'Girilmadi'}
              />
              <p className={`${styles.apiStatus} ${whatsappApi ? styles.apiActive : styles.apiInactive}`}>
                WhatsApp API {whatsappApi ? 'girildi' : 'girilmedi'}
              </p>
              <Input
                label="Google Takvim API"
                id="google-api"
                type="text"
                placeholder="Google Takvim API anahtarı"
                value={googleApi}
                onChange={(e) => setGoogleApi(e.target.value)}
                icon={<i className="ti ti-brand-google" />}
                hint={googleApi ? 'Girildi' : 'Girilmadi'}
              />
              <p className={`${styles.apiStatus} ${googleApi ? styles.apiActive : styles.apiInactive}`}>
                Google Takvim API {googleApi ? 'girildi' : 'girilmedi'}
              </p>
            </div>

            <div className={styles.divider}>
              <hr /><span>ya da</span><hr />
            </div>

            <Button
              variant="whatsapp"
              fullWidth
              icon={<i className="ti ti-brand-whatsapp" />}
              onClick={handleSuccess}
            >
              WhatsApp ile giriş yap
            </Button>
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
