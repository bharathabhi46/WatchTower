import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

const isEmailConfigured = () => Boolean(env.smtp.host && env.smtp.user && env.smtp.pass);

const createTransporter = () => {
  if (!isEmailConfigured()) return null;
  return nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass
    }
  });
};

export const sendRiskAlert = async ({ user, scan }) => {
  const transporter = createTransporter();
  const recipients = [user.email, ...(user.alertEmails || [])].filter(Boolean);

  if (!transporter || recipients.length === 0) {
    return false;
  }

  await transporter.sendMail({
    from: env.smtp.from,
    to: recipients.join(','),
    subject: `WatchTower alert: ${scan.verdict} ${scan.category}`,
    text: [
      `WatchTower detected a ${scan.verdict.toLowerCase()} item.`,
      '',
      `Risk score: ${scan.riskScore}/100`,
      `Category: ${scan.category}`,
      '',
      scan.explanation,
      '',
      'Recommended actions:',
      ...scan.suggestions.map((item) => `- ${item}`)
    ].join('\n')
  });

  return true;
};
