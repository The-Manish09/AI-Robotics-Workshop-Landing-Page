import { useState, type FormEvent } from 'react'
import { submitEnquiry, type EnquiryResponse } from '../api/enquiry'
import { hasErrors, validateForm } from '../utils/validation'

const initialForm = { name: '', email: '', phone: '' }

export default function RegistrationForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [serverError, setServerError] = useState('')

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      const next = { ...prev }
      delete next[field]
      return next
    })
    setServerError('')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setServerError('')

    const validationErrors = validateForm(form)
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors as Record<string, string>)
      return
    }

    setLoading(true)
    try {
      await submitEnquiry(form)
      setSuccess(true)
      setForm(initialForm)
    } catch (err) {
      const error = err as EnquiryResponse
      if (error.errors) {
        setErrors(error.errors)
      } else {
        setServerError(
          error.message || 'Something went wrong. Please try again.'
        )
      }
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="rounded-3xl bg-gradient-to-br from-kidrove-green/10 to-kidrove-sky/10 p-8 text-center sm:p-12">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-kidrove-green text-3xl text-white">
          ✓
        </div>
        <h3 className="font-display text-2xl font-bold text-kidrove-navy">
          Enrollment Request Received!
        </h3>
        <p className="mt-3 text-kidrove-navy/70">
          Thank you for your interest in the AI & Robotics Summer Workshop. Our
          team will contact you shortly with enrollment details.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-6 rounded-full bg-kidrove-sky px-6 py-3 font-bold text-white transition hover:bg-kidrove-sky/90"
        >
          Submit Another Enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {serverError && (
        <div className="rounded-xl bg-kidrove-coral/10 px-4 py-3 text-sm font-semibold text-kidrove-coral">
          {serverError}
        </div>
      )}

      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-bold text-kidrove-navy"
        >
          Full Name <span className="text-kidrove-coral">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={form.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="Enter parent or child name"
          className={`w-full rounded-xl border-2 bg-white px-4 py-3 text-kidrove-navy outline-none transition focus:border-kidrove-sky ${
            errors.name ? 'border-kidrove-coral' : 'border-gray-200'
          }`}
          disabled={loading}
        />
        {errors.name && (
          <p className="mt-1 text-sm text-kidrove-coral">{errors.name}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-bold text-kidrove-navy"
        >
          Email Address <span className="text-kidrove-coral">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="you@example.com"
          className={`w-full rounded-xl border-2 bg-white px-4 py-3 text-kidrove-navy outline-none transition focus:border-kidrove-sky ${
            errors.email ? 'border-kidrove-coral' : 'border-gray-200'
          }`}
          disabled={loading}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-kidrove-coral">{errors.email}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="phone"
          className="mb-1.5 block text-sm font-bold text-kidrove-navy"
        >
          Phone Number <span className="text-kidrove-coral">*</span>
        </label>
        <input
          id="phone"
          type="tel"
          value={form.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          placeholder="+91 98765 43210"
          className={`w-full rounded-xl border-2 bg-white px-4 py-3 text-kidrove-navy outline-none transition focus:border-kidrove-sky ${
            errors.phone ? 'border-kidrove-coral' : 'border-gray-200'
          }`}
          disabled={loading}
        />
        {errors.phone && (
          <p className="mt-1 text-sm text-kidrove-coral">{errors.phone}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-kidrove-coral py-4 text-lg font-bold text-white shadow-lg transition hover:bg-kidrove-coral/90 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? (
          <>
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Submitting...
          </>
        ) : (
          'Enroll Now — ₹2,999'
        )}
      </button>

      <p className="text-center text-xs text-kidrove-navy/50">
        By submitting, you agree to be contacted by Kidrove regarding this
        workshop.
      </p>
    </form>
  )
}
