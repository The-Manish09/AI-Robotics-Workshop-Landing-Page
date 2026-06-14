export interface EnquiryInput {
  name?: string
  email?: string
  phone?: string
}

export interface ValidationResult {
  isValid: boolean
  errors: Record<string, string>
  data?: { name: string; email: string; phone: string }
}

export function validateEnquiry(body: EnquiryInput): ValidationResult {
  const errors: Record<string, string> = {}

  if (!body.name || !body.name.trim()) {
    errors.name = 'Name is required'
  } else if (body.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  if (!body.email || !body.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!body.phone || !body.phone.trim()) {
    errors.phone = 'Phone number is required'
  } else if (!/^[+]?[\d\s-]{10,15}$/.test(body.phone.replace(/\s/g, ''))) {
    errors.phone = 'Please enter a valid phone number (10–15 digits)'
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors }
  }

  return {
    isValid: true,
    errors: {},
    data: {
      name: body.name!.trim(),
      email: body.email!.trim().toLowerCase(),
      phone: body.phone!.trim(),
    },
  }
}
