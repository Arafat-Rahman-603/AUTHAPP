import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: SendEmailOptions) {
  await transporter.sendMail({
    from: `"${process.env.APP_NAME}" <${process.env.SMTP_FROM}>`,
    to,
    subject,
    html,
  });
}

export function verificationEmailTemplate(name: string, url: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: 'Segoe UI', sans-serif; background: #0a0a0a; color: #e0e0e0; margin: 0; padding: 0; }
        .container { max-width: 520px; margin: 40px auto; background: #111; border: 1px solid #222; border-radius: 12px; overflow: hidden; }
        .header { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 40px 32px; border-bottom: 1px solid #1e3a5f; }
        .logo { font-size: 22px; font-weight: 700; letter-spacing: 2px; color: #60a5fa; text-transform: uppercase; }
        .body { padding: 36px 32px; }
        h2 { color: #f0f0f0; font-size: 20px; margin: 0 0 12px; }
        p { color: #9ca3af; line-height: 1.7; margin: 0 0 20px; }
        .btn { display: inline-block; background: linear-gradient(135deg, #3b82f6, #6366f1); color: #fff !important; text-decoration: none; padding: 13px 32px; border-radius: 8px; font-weight: 600; font-size: 15px; letter-spacing: 0.5px; }
        .footer { padding: 20px 32px; border-top: 1px solid #1f1f1f; font-size: 12px; color: #4b5563; }
        .expires { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 6px; padding: 10px 14px; font-size: 13px; color: #6b7280; margin-top: 24px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">${process.env.APP_NAME || "AuthApp"}</div>
        </div>
        <div class="body">
          <h2>Verify your email address</h2>
          <p>Hi ${name}, welcome! Please confirm your email to activate your account.</p>
          <a href="${url}" class="btn">Verify Email →</a>
          <div class="expires">⏱ This link expires in <strong>24 hours</strong></div>
        </div>
        <div class="footer">If you didn't create this account, you can safely ignore this email.</div>
      </div>
    </body>
    </html>
  `;
}

export function resetPasswordEmailTemplate(name: string, url: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: 'Segoe UI', sans-serif; background: #0a0a0a; color: #e0e0e0; margin: 0; padding: 0; }
        .container { max-width: 520px; margin: 40px auto; background: #111; border: 1px solid #222; border-radius: 12px; overflow: hidden; }
        .header { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 40px 32px; border-bottom: 1px solid #1e3a5f; }
        .logo { font-size: 22px; font-weight: 700; letter-spacing: 2px; color: #f87171; text-transform: uppercase; }
        .body { padding: 36px 32px; }
        h2 { color: #f0f0f0; font-size: 20px; margin: 0 0 12px; }
        p { color: #9ca3af; line-height: 1.7; margin: 0 0 20px; }
        .btn { display: inline-block; background: linear-gradient(135deg, #ef4444, #f97316); color: #fff !important; text-decoration: none; padding: 13px 32px; border-radius: 8px; font-weight: 600; font-size: 15px; letter-spacing: 0.5px; }
        .footer { padding: 20px 32px; border-top: 1px solid #1f1f1f; font-size: 12px; color: #4b5563; }
        .expires { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 6px; padding: 10px 14px; font-size: 13px; color: #6b7280; margin-top: 24px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">${process.env.APP_NAME || "AuthApp"}</div>
        </div>
        <div class="body">
          <h2>Reset your password</h2>
          <p>Hi ${name}, we received a request to reset your password.</p>
          <a href="${url}" class="btn">Reset Password →</a>
          <div class="expires">⏱ This link expires in <strong>1 hour</strong></div>
        </div>
        <div class="footer">If you didn't request this, you can safely ignore this email. Your password will not be changed.</div>
      </div>
    </body>
    </html>
  `;
}
