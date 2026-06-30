import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import styles from './Login.module.css'

const apiBase = import.meta.env.VITE_API_BASE_URL || ''

function LoginForm({ onLogin }) {
  const [form, setForm] = useState({ phone: '', otp: '', step: 'request' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const validateRequest = () => {
    const e = {}
    if (!form.phone) e.phone = 'Telefon numarası gerekli'
    else if (!/^\+\d{10,15}$/.test(form.phone)) e.phone = 'Uluslararası formatta girin, örn: +905321234567'
    return e
  }

  const validateVerify = () => {
    const e = {}
    if (!form.otp) e.otp = 'OTP kodu gerekli'
    else if (!/^\d{6}$/.test(form.otp)) e.otp = '6 haneli kod girin'
    return e
  }

  const parseApiResponse = async (res) => {
    const text = await res.text()
    try {
      return text ? JSON.parse(text) : {}
    } catch {
      return { error: text || `HTTP ${res.status}` }
    }
  }

  const requestOtp = async (e) => {
    e.preventDefault()
    const err = validateRequest()
    if (Object.keys(err).length) { setErrors(err); return }

    setLoading(true)
    setErrors({})
    setSuccessMessage('')

    try {
      const res = await fetch(`${apiBase}/api/auth/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: form.phone })
      })
      const data = await parseApiResponse(res)
      if (!res.ok) throw new Error(data.error || `OTP isteği başarısız (status ${res.status})`)

      const message = data.debugOtp
        ? `Demo numara için OTP: ${data.debugOtp}`
        : 'OTP WhatsApp üzerinden gönderildi. Lütfen kodu girin.'

      setSuccessMessage(message)
      setForm((f) => ({ ...f, step: 'verify' }))
    } catch (error) {
      setErrors({ phone: error.message })
    } finally {
      setLoading(false)
    }
  }

  const verifyOtp = async (e) => {
    e.preventDefault()
    const err = validateVerify()
    if (Object.keys(err).length) { setErrors(err); return }

    setLoading(true)
    setErrors({})

    try {
      const res = await fetch(`${apiBase}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: form.phone, otp: form.otp })
      })
      const data = await parseApiResponse(res)
      if (!res.ok) throw new Error(data.error || `OTP doğrulama başarısız (status ${res.status})`)

      localStorage.setItem('randevula_token', data.token)
      onLogin()
    } catch (error) {
      setErrors({ otp: error.message })
    } finally {
      setLoading(false)
    }
  }

  const setField = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  return (
    <form className={styles.form} onSubmit={form.step === 'request' ? requestOtp : verifyOtp} noValidate>
      <Input
        label="Telefon numarası"
        id="phone"
        type="tel"
        placeholder="+905321234567"
        value={form.phone}
        onChange={setField('phone')}
        error={errors.phone}
        icon={<i className="ti ti-phone" />}
        autoComplete="tel"
      />

      {form.step === 'verify' && (
        <Input
          label="OTP kodu"
          id="otp"
          type="text"
          placeholder="123456"
          value={form.otp}
          onChange={setField('otp')}
          error={errors.otp}
          icon={<i className="ti ti-key" />}
          maxLength={6}
        />
      )}

      {successMessage && <p className={styles.success}>{successMessage}</p>}

      <Button type="submit" fullWidth size="md" disabled={loading}>
        {loading
          ? <><i className="ti ti-loader-2" style={{ animation: 'spin 1s linear infinite' }} /> İşlem yapılıyor...</>
          : form.step === 'request' ? 'OTP gönder' : 'OTP doğrula'}
      </Button>

      {form.step === 'verify' && (
        <button type="button" className={styles.secondaryButton} onClick={() => setForm((f) => ({ ...f, step: 'request', otp: '' }))}>
          Telefon numarasını değiştirmek istiyorum
        </button>
      )}
    </form>
  )
}

export default function Login() {
  const navigate = useNavigate()

  const handleSuccess = () => navigate('/panel')

  return (
    <div className={styles.page}>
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

      <div className={styles.right}>
        <div className={styles.formCard}>
          <div className={styles.formBody}>
            <div className={styles.formHead}>
              <h3>Telefon ile giriş yap</h3>
              <p>Kullanıcı numarasını gir ve WhatsApp’tan hızlıca OTP al.</p>
            </div>
            <LoginForm onLogin={handleSuccess} />
            <div className={styles.terms}>
              Bu uygulama demo amaçlıdır. Gerçek üretim için WhatsApp Cloud API erişimi ve onaylı şablon gereklidir.
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
