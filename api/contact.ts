import { createTransport } from 'nodemailer'

const DEFAULT_SMTP_USER = 'wilsonvivas@elliot-wave-lab.com'
const DEFAULT_SMTP_HOST = 'smtp.zoho.com'
const DEFAULT_SMTP_PORT = 465

const NAME_MAX = 100
const EMAIL_MAX = 254
const SUBJECT_MAX = 200
const MESSAGE_MAX = 5000

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type ContactRequest = {
  method?: string
  body?: unknown
}

type ContactResponse = {
  setHeader: (name: string, value: string) => void
  status: (code: number) => ContactResponse
  json: (body: unknown) => void
}

type ContactFields = {
  name: string
  email: string
  subject: string
  message: string
}

function jsonError(res: ContactResponse, status: number, error: string) {
  res.status(status).json({ error })
}

function parseBody(body: unknown): Record<string, unknown> | null {
  if (body == null) return null
  if (typeof body === 'string') {
    try {
      const parsed: unknown = JSON.parse(body)
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : null
    } catch {
      return null
    }
  }
  if (typeof body === 'object' && !Array.isArray(body)) {
    return body as Record<string, unknown>
  }
  return null
}

function readString(body: Record<string, unknown>, key: string): string {
  const value = body[key]
  return typeof value === 'string' ? value : ''
}

function isHoneyFilled(value: unknown): boolean {
  if (typeof value === 'string') return value.trim().length > 0
  if (value == null) return false
  return String(value).trim().length > 0
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function smtpPort(): number {
  const raw = process.env.ZOHO_SMTP_PORT
  if (!raw) return DEFAULT_SMTP_PORT
  const parsed = Number(raw)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : DEFAULT_SMTP_PORT
}

function validateFields(body: Record<string, unknown>): { fields?: ContactFields; error?: string } {
  const name = readString(body, 'name').trim()
  const email = readString(body, 'email').trim()
  const subject = readString(body, 'subject').trim()
  const message = readString(body, 'message').trim()

  if (!name) return { error: 'Name is required.' }
  if (name.length > NAME_MAX) return { error: `Name must be ${NAME_MAX} characters or fewer.` }
  if (!email) return { error: 'Email is required.' }
  if (email.length > EMAIL_MAX || !EMAIL_PATTERN.test(email)) {
    return { error: 'A valid email address is required.' }
  }
  if (subject.length > SUBJECT_MAX) {
    return { error: `Subject must be ${SUBJECT_MAX} characters or fewer.` }
  }
  if (!message) return { error: 'Message is required.' }
  if (message.length > MESSAGE_MAX) {
    return { error: `Message must be ${MESSAGE_MAX} characters or fewer.` }
  }

  return { fields: { name, email, subject, message } }
}

function buildBodies(fields: ContactFields) {
  const subjectLine = fields.subject || '(none)'
  const text = [
    'New contact message from Elliott Wave Lab.',
    '',
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Subject: ${subjectLine}`,
    '',
    'Message:',
    fields.message,
  ].join('\n')

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
      <p>New contact message from Elliott Wave Lab.</p>
      <table cellpadding="6" cellspacing="0" style="border-collapse: collapse;">
        <tr>
          <td style="font-weight: 700; vertical-align: top;">Name</td>
          <td>${escapeHtml(fields.name)}</td>
        </tr>
        <tr>
          <td style="font-weight: 700; vertical-align: top;">Email</td>
          <td>${escapeHtml(fields.email)}</td>
        </tr>
        <tr>
          <td style="font-weight: 700; vertical-align: top;">Subject</td>
          <td>${escapeHtml(subjectLine)}</td>
        </tr>
        <tr>
          <td style="font-weight: 700; vertical-align: top;">Message</td>
          <td>${escapeHtml(fields.message).replaceAll('\n', '<br />')}</td>
        </tr>
      </table>
    </div>
  `.trim()

  return { text, html }
}

export default async function handler(req: ContactRequest, res: ContactResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    jsonError(res, 405, 'Method not allowed. Use POST.')
    return
  }

  const body = parseBody(req.body)
  if (!body) {
    jsonError(res, 400, 'Request body must be valid JSON.')
    return
  }

  if (isHoneyFilled(body._honey)) {
    res.status(200).json({ ok: true })
    return
  }

  const validated = validateFields(body)
  if (!validated.fields) {
    jsonError(res, 400, validated.error || 'Invalid contact form submission.')
    return
  }

  const smtpUser = process.env.ZOHO_SMTP_USER || DEFAULT_SMTP_USER
  const smtpPass = process.env.ZOHO_SMTP_PASS
  if (!smtpPass) {
    jsonError(res, 500, 'Contact email service is not configured yet.')
    return
  }

  const smtpHost = process.env.ZOHO_SMTP_HOST || DEFAULT_SMTP_HOST
  const port = smtpPort()
  const contactTo = process.env.CONTACT_TO_EMAIL || process.env.ZOHO_SMTP_USER || DEFAULT_SMTP_USER
  const { name, email, subject } = validated.fields
  const { text, html } = buildBodies(validated.fields)

  try {
    const transporter = createTransport({
      host: smtpHost,
      port,
      secure: port === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    await transporter.sendMail({
      from: `Elliott Wave DNA Lab <${smtpUser}>`,
      to: contactTo,
      replyTo: email,
      subject: subject
        ? `[Elliott Wave Lab] ${subject}`
        : `[Elliott Wave Lab] New contact message from ${name}`,
      text,
      html,
    })

    res.status(200).json({ ok: true })
  } catch {
    jsonError(res, 500, 'The message could not be sent. Please try again later.')
  }
}
