import mongoose, { Schema, Document } from 'mongoose'

export interface IEnquiry extends Document {
  name: string
  email: string
  phone: string
  workshop: string
  createdAt: Date
}

const enquirySchema = new Schema<IEnquiry>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    workshop: {
      type: String,
      default: 'AI & Robotics Summer Workshop',
    },
  },
  { timestamps: true }
)

export const Enquiry = mongoose.model<IEnquiry>('Enquiry', enquirySchema)
