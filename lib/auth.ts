import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import email from 'nodemailer';
const verificationEmailHTML = (verifyUrl: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Email Verification</title>
<style>
  body {
    font-family: Arial, sans-serif;
    background-color: #f6f9fc;
    margin: 0;
    padding: 0;
  }
  .container {
    max-width: 480px;
    margin: 40px auto;
    background: #ffffff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  }
  .header {
    background: #4f46e5;
    color: #ffffff;
    padding: 20px;
    text-align: center;
    font-size: 20px;
  }
  .content {
    padding: 20px;
    color: #333333;
    line-height: 1.5;
  }
  .button {
    display: inline-block;
    background: #4f46e5;
    color: white !important;
    text-decoration: none;
    padding: 12px 20px;
    border-radius: 6px;
    font-weight: bold;
    margin-top: 20px;
  }
  .footer {
    text-align: center;
    font-size: 12px;
    color: #888888;
    padding: 15px;
  }
</style>
</head>
<body>
  <div class="container">
    <div class="header">Verify Your Email</div>
    <div class="content">
      <p>Hi there,</p>
      <p>Thank you for signing up! Please confirm your email address by clicking the button below:</p>
      <p style="text-align:center;">
        <a href="${verifyUrl}" class="button">Verify Email</a>
      </p>
      <p>If you didn’t request this email, you can safely ignore it.</p>
    </div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} My App. All rights reserved.
    </div>
  </div>
</body>
</html>
`;

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "sqlite"
    }),
    emailAndPassword: {
        enabled: true
    },
    emailVerification: {
        sendVerificationEmail: async ({ user, url, token }) => {
            // Send verification email to use
            const transporter = email.createTransport({
                host: "localhost",   // or 127.0.0.1
                port: 1025,
                secure: false,       // MailHog doesn't use TLS

            });
            const mailOptions = {
                from: '"My App" <support@loop.com>',
                to: user.email,
                subject: 'Verify your email',
                text: verificationEmailHTML(`${url}?token=${token}`)
            };
            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.log(error);
                } else {
                    console.log('Email sent: ' + info.response);
                }
            });
        },
        sendOnSignUp: true,
        autoSignInAfterVerification: true,
        expiresIn: 3600 // 1 hour
    },
})