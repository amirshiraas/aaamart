import nodemailer from 'nodemailer'

export interface Mail {
  to: string
  subject: string
  text: string
  html: string
  replyTo?: string
}

export async function sendMail(mail: Mail) {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) throw new Error('Email is not set up: GMAIL_USER and GMAIL_APP_PASSWORD are missing.')
  const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  })
  await transport.sendMail({ from: { name: 'AAA Mart', address: user }, ...mail })
}

export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
