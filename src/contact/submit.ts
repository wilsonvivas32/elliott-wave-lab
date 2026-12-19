export const CONTACT_EMAIL = 'wilsonvivas@elliot-wave-lab.com'
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`
export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`
export const CONTACT_SUBJECT = 'New message from Elliott Wave Lab'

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
  const response = await fetch(FORMSUBMIT_ENDPOINT, {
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
      _subject: CONTACT_SUBJECT,
      _template: 'table',
      _captcha: 'false',
      _replyto: payload.email,
    }),
  })

  let data: { success?: string | boolean; message?: string } | null = null
  try {
    data = (await response.json()) as { success?: string | boolean; message?: string }
  } catch {
    data = null
  }

  const ok = data?.success === true || data?.success === 'true'
  if (!response.ok || !ok) {
    throw new Error(data?.message || 'FormSubmit request failed')
  }
}
