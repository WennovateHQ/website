import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, company, jobTitle, phone, inquiryType, message } = body

    // Validate required fields
    if (!firstName || !lastName || !email || !company || !jobTitle || !inquiryType || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create transporter (using Gmail SMTP as example - can be configured for other providers)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false
      }
    })

    // Email content
    const emailContent = `
New Contact Form Submission - Wennovate Consulting

Contact Information:
- Name: ${firstName} ${lastName}
- Email: ${email}
- Company: ${company}
- Job Title: ${jobTitle}
- Phone: ${phone || 'Not provided'}
- Inquiry Type: ${inquiryType}

Message:
${message}

---
This message was sent from the Wennovate Consulting website contact form.
    `.trim()

    // Email options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'toadesina@ieee.org',
      subject: `New Inquiry: ${inquiryType} - ${company}`,
      text: emailContent,
      replyTo: email,
    }

    // Send email
    await transporter.sendMail(mailOptions)

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    )
  }
}
