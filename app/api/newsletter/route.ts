import { escapeHtml } from '@/lib/escape-html';
import { formHandler, readJsonFields, readLine, requireEmail } from '@/lib/form-request';
import { sendFormMail } from '@/lib/mailer';

export const POST = formHandler('Newsletter form error', 'Başarıyla abone oldunuz!', async (request) => {
  const body = await readJsonFields(request);
  const email = readLine(body.email);

  requireEmail(email);

  await sendFormMail({
    subject: 'Yeni Newsletter Aboneliği',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3d4f5f;">Yeni Newsletter Aboneliği</h2>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>E-posta:</strong> ${escapeHtml(email)}</p>
          <p><strong>Abonelik Tarihi:</strong> ${new Date().toLocaleString('tr-TR')}</p>
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          Bu mesaj Metal X Endüstriyel San. ve Tic. LTD. ŞTİ. web sitesinden gönderilmiştir.
        </p>
      </div>
    `,
    text: `
Yeni Newsletter Aboneliği

E-posta: ${email}
Abonelik Tarihi: ${new Date().toLocaleString('tr-TR')}
    `.trim(),
  });
});
