export const CONTACT_EMAIL = 'wilsonvivas@elliot-wave-lab.com'
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`
export const CONTACT_API_ENDPOINT = '/api/contact'
export const CONTACT_TIMEOUT_MS = 15_000

export type ContactPayload = {
  name: string
  email: string
  subject: string
  message: string
  honey: string
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export async function submitContactForm(payload: ContactPayload): Promise<void> {
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), CONTACT_TIMEOUT_MS)

  try {
    const response = await fetch(CONTACT_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
        _honey: payload.honey,
      }),
      signal: controller.signal,
    })

    let data: { ok?: boolean; error?: string } | null = null
    try {
      data = (await response.json()) as { ok?: boolean; error?: string }
    } catch {
      data = null
    }

    if (!response.ok || data?.ok !== true) {
      throw new Error(data?.error || 'Contact request failed')
    }
  } finally {
    window.clearTimeout(timeoutId)
  }
}
