import { getSubjectLabel } from '@/lib/contact-departments';
import { escapeHtml } from '@/lib/escape-html';
import {
  formHandler,
  readJsonFields,
  readLine,
  readParagraph,
  requireEmail,
  requireFields,
} from '@/lib/form-request';
import { sendFormMail } from '@/lib/mailer';

export const POST = formHandler('Contact form error', 'Mesajınız başarıyla gönderildi!', async (request) => {
  const body = await readJsonFields(request);
  const name = readLine(body.name);
  const email = readLine(body.email);
  const phone = readLine(body.phone);
  const company = readLine(body.company);
  const subject = readLine(body.subject);
  const message = readParagraph(body.message);

  requireFields(name, email, phone, subject, message);
  requireEmail(email);

  const subjectLabel = getSubjectLabel(subject);

  await sendFormMail({
    replyTo: email,
    subject: `İletişim Formu: ${subjectLabel}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3d4f5f;">Yeni İletişim Formu Mesajı</h2>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Ad Soyad:</strong> ${escapeHtml(name)}</p>
          <p><strong>E-posta:</strong> ${escapeHtml(email)}</p>
          <p><strong>Telefon:</strong> ${escapeHtml(phone)}</p>
          ${company ? `<p><strong>Şirket:</strong> ${escapeHtml(company)}</p>` : ''}
          <p><strong>Konu:</strong> ${escapeHtml(subjectLabel)}</p>
          <p><strong>Mesaj:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          Bu mesaj Metal X Endüstriyel San. ve Tic. LTD. ŞTİ. web sitesinden gönderilmiştir.
        </p>
      </div>
    `,
    text: `
Yeni İletişim Formu Mesajı

Ad Soyad: ${name}
E-posta: ${email}
Telefon: ${phone}
${company ? `Şirket: ${company}` : ''}
Konu: ${subjectLabel}

Mesaj:
${message}
    `.trim(),
  });
});
