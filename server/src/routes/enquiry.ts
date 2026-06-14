import { Router, Request, Response } from 'express'
import { Enquiry } from '../models/Enquiry'
import { validateEnquiry } from '../utils/validation'
import { dbConnected } from '../db'

const router = Router()
const memoryStore: Array<{
  id: string
  name: string
  email: string
  phone: string
  createdAt: string
}> = []

router.post('/enquiry', async (req: Request, res: Response) => {
  const validation = validateEnquiry(req.body)

  if (!validation.isValid) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validation.errors,
    })
  }

  try {
    if (dbConnected) {
      const enquiry = await Enquiry.create(validation.data!)

      return res.status(201).json({
        success: true,
        message:
          'Enrollment enquiry submitted successfully. Our team will contact you shortly.',
        data: {
          id: enquiry._id.toString(),
          name: enquiry.name,
          email: enquiry.email,
          phone: enquiry.phone,
          createdAt: enquiry.createdAt.toISOString(),
        },
      })
    }

    const entry = {
      id: crypto.randomUUID(),
      ...validation.data!,
      createdAt: new Date().toISOString(),
    }
    memoryStore.push(entry)

    return res.status(201).json({
      success: true,
      message:
        'Enrollment enquiry submitted successfully. Our team will contact you shortly.',
      data: entry,
    })
  } catch (error) {
    console.error('Error saving enquiry:', error)
    return res.status(500).json({
      success: false,
      message: 'Failed to submit enquiry. Please try again later.',
    })
  }
})

export default router
