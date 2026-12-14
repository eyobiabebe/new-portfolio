import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

type ContactRequest = {
  name?: string
  email?: string
  message?: string
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    }
    return entities[character]
  })
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequest
    const name = body.name?.trim()
    const email = body.email?.trim()
    const message = body.message?.trim()

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please complete all fields.' },
        { status: 400 },
      )
    }

    if (
      name.length > 100 ||
      message.length > 5000 ||
      /[\r\n]/.test(name) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { error: 'Please enter valid contact details.' },
        { status: 400 },
      )
    }

    const smtpUser = process.env.SMTP_USER
    const smtpPass = process.env.SMTP_PASS
    const contactToEmail = process.env.CONTACT_TO_EMAIL

    if (!smtpUser || !smtpPass || !contactToEmail) {
      console.error('Contact email environment variables are not configured.')
      return NextResponse.json(
        { error: 'The mail service is temporarily unavailable.' },
        { status: 500 },
      )
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpUser}>`,
      to: contactToEmail,
      replyTo: email,
      subject: `Portfolio inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <h2>New portfolio inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to send contact email:', error)
    return NextResponse.json(
      { error: 'Unable to send your message. Please try again.' },
      { status: 500 },
    )
  }
}
