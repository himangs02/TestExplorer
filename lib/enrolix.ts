export interface EnrolixLeadPayload {
  name: string
  phone: string
  email: string
  programme?: string
  city?: string
  source?: string
  medium?: string
  campaign?: string
  message?: string
}

/**
 * Pushes a new user signup lead to Enrolix CRM.
 * Non-blocking: logs errors instead of throwing so signup never fails if CRM is unreachable.
 */
export async function pushLeadToEnrolix(lead: EnrolixLeadPayload): Promise<void> {
  const apiUrl = process.env.ENROLIX_API_URL
  const apiKey = process.env.ENROLIX_API_KEY

  if (!apiUrl || !apiKey) {
    console.warn('Enrolix CRM env vars (ENROLIX_API_URL / ENROLIX_API_KEY) are not configured.')
    return
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        programme: lead.programme || '',
        city: lead.city || '',
        source: lead.source || 'TestExplorer',
        medium: lead.medium || 'Website',
        campaign: lead.campaign || 'User Signup',
        message: lead.message || 'New user signup on TestExplorer',
      }),
      signal: AbortSignal.timeout(5000),
    })

    if (!response.ok) {
      const text = await response.text().catch(() => '')
      console.error(`Enrolix CRM returned ${response.status}: ${text}`)
    }
  } catch (err) {
    console.error('Enrolix CRM sync failed:', err)
  }
}
