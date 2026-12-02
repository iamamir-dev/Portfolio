import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "")

export async function POST(request: Request) {
  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO } = process.env
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    return NextResponse.json({ error: "Mail is not configured." }, { status: 503 })
  }

  const body = await request.json().catch(() => null)
  const name = text(body?.name, 100).replace(/[\r\n]+/g, " ")
  const email = text(body?.email, 200)
  const message = text(body?.message, 4000)

  if (text(body?.website, 1)) return NextResponse.json({ success: true })
  if (!name || !message || !EMAIL.test(email)) {
    return NextResponse.json({ error: "Name, a valid email and a message are required." }, { status: 400 })
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
    })
    await transporter.sendMail({
      from: GMAIL_USER,
      to: CONTACT_TO || GMAIL_USER,
      replyTo: email,
      subject: `Portfolio contact: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Contact form mail failed", error)
    return NextResponse.json({ error: "The message could not be sent." }, { status: 500 })
  }
}
