export interface EnquiryFormData {
  name: string
  email: string
  phone: string
}

export interface EnquiryResponse {
  success: boolean
  message: string
  data?: {
    id: string
    name: string
    email: string
    phone: string
    createdAt: string
  }
  errors?: Record<string, string>
}

export async function submitEnquiry(
  data: EnquiryFormData
): Promise<EnquiryResponse> {
  const response = await fetch('/api/enquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  const result: EnquiryResponse = await response.json()

  if (!response.ok) {
    throw result
  }

  return result
}
