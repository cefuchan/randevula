import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const {
  WHATSAPP_API_URL,
  WHATSAPP_PHONE_NUMBER_ID,
  WHATSAPP_API_TOKEN,
  WHATSAPP_TEMPLATE_NAME,
  WHATSAPP_TEMPLATE_LANGUAGE,
  JWT_SECRET: JWT_SECRET_ENV,
  PORT = 4000,
} = process.env

const JWT_SECRET = JWT_SECRET_ENV || 'dev-demo-secret'

if (!WHATSAPP_API_URL || !WHATSAPP_PHONE_NUMBER_ID || !WHATSAPP_API_TOKEN || !WHATSAPP_TEMPLATE_NAME || !WHATSAPP_TEMPLATE_LANGUAGE) {
  console.warn('Eksik .env değişkeni var. WHATSAPP_API_URL, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_API_TOKEN, WHATSAPP_TEMPLATE_NAME, WHATSAPP_TEMPLATE_LANGUAGE gerekli.')
}
if (!JWT_SECRET_ENV) {
  console.warn('JWT_SECRET eksik. Geliştirme için varsayılan gizli anahtar kullanılıyor. Üretimde .env dosyasına JWT_SECRET ekleyin.')
}

const otpStore = new Map()
const demoRequests = []
const DEMO_PHONE = '+905554443322'
const demoUser = { phone: DEMO_PHONE, name: 'Demo Kullanıcı', company: 'Randevula Demo' }

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString()
const createJwt = (phone) => jwt.sign({ phone, demo: phone === DEMO_PHONE }, JWT_SECRET, { expiresIn: '7d' })

const logDebugRequest = (phone, action, details = {}) => {
  demoRequests.push({
    id: String(Date.now()),
    phone,
    action,
    timestamp: new Date().toISOString(),
    ...details,
  })
}

app.post('/api/auth/request-otp', async (req, res) => {
  const { phone } = req.body
  if (!phone) {
    return res.status(400).json({ error: 'Telefon numarası gerekli.' })
  }

  const otp = generateOtp()
  const expiresAt = Date.now() + 5 * 60 * 1000
  otpStore.set(phone, { otp, expiresAt })

  if (phone === DEMO_PHONE) {
    logDebugRequest(phone, 'request-otp', { otp, status: 'demo-bypass' })
    return res.status(200).json({
      success: true,
      message: 'Demo numara için OTP hazırlandı.',
      debugOtp: otp,
    })
  }

  const payload = {
    messaging_product: 'whatsapp',
    to: phone,
    type: 'template',
    template: {
      name: WHATSAPP_TEMPLATE_NAME,
      language: { code: WHATSAPP_TEMPLATE_LANGUAGE },
      components: [
        {
          type: 'body',
          parameters: [
            { type: 'text', text: otp }
          ]
        }
      ]
    }
  }

  try {
    if (!WHATSAPP_API_URL || !WHATSAPP_PHONE_NUMBER_ID || !WHATSAPP_API_TOKEN) {
      return res.status(500).json({
        error: 'WhatsApp API bilgileri eksik. .env dosyasını kontrol edin.'
      })
    }

    const url = `${WHATSAPP_API_URL}/${WHATSAPP_PHONE_NUMBER_ID}/messages`
    await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${WHATSAPP_API_TOKEN}`
      },
      body: JSON.stringify(payload)
    })

    logDebugRequest(phone, 'request-otp', { otp, status: 'sent' })
    return res.status(200).json({ success: true, message: 'OTP WhatsApp üzerinden gönderildi.' })
  } catch (error) {
    console.error(error)
    logDebugRequest(phone, 'request-otp', { otp, status: 'failed', error: error.message })
    return res.status(500).json({ error: 'WhatsApp mesajı gönderilemedi.' })
  }
})

app.post('/api/auth/verify-otp', (req, res) => {
  const { phone, otp } = req.body
  if (!phone || !otp) {
    return res.status(400).json({ error: 'Telefon numarası ve OTP gerekli.' })
  }

  const record = otpStore.get(phone)
  if (!record) return res.status(400).json({ error: 'Geçersiz veya süresi dolmuş OTP.' })
  if (record.expiresAt < Date.now()) {
    otpStore.delete(phone)
    return res.status(400).json({ error: 'OTP süresi doldu.' })
  }
  if (record.otp !== otp) return res.status(400).json({ error: 'OTP hatalı.' })

  otpStore.delete(phone)
  const token = createJwt(phone)
  logDebugRequest(phone, 'verify-otp', { success: true })

  return res.status(200).json({ success: true, token })
})

app.get('/api/demo/requests', (req, res) => {
  return res.status(200).json({ demoRequests })
})

app.get('/', (req, res) => {
  return res.status(200).json({ status: 'ok', service: 'backend' })
})

app.post('/api/demo/user', (req, res) => {
  return res.status(200).json({ user: demoUser })
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend çalışıyor: http://0.0.0.0:${PORT}`)
})
