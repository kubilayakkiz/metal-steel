import { escapeHtml } from '@/lib/escape-html';
import {
  FormError,
  RESUME_TYPES,
  describeAttachment,
  formHandler,
  readAttachment,
  readFormData,
  readLine,
  readParagraph,
  requireEmail,
  requireFields,
} from '@/lib/form-request';
import { sendFormMail } from '@/lib/mailer';

export const POST = formHandler('Application form error', 'Başvurunuz başarıyla gönderildi!', async (request) => {
  const formData = await readFormData(request);
  const name = readLine(formData.get('name'));
  const email = readLine(formData.get('email'));
  const phone = readLine(formData.get('phone'));
  const position = readLine(formData.get('position'));
  const experience = readParagraph(formData.get('experience'));
  const education = readParagraph(formData.get('education'));
  const coverLetter = readParagraph(formData.get('coverLetter'));

  requireFields(name, email, phone, experience, education, coverLetter);
  requireEmail(email);

  const resume = await readAttachment(formData.get('resume'), RESUME_TYPES);
  if (!resume) throw new FormError('Lütfen özgeçmiş dosyanızı ekleyin.');

  await sendFormMail({
    replyTo: email,
    subject: `İş Başvurusu: ${position || 'Genel Başvuru'} - ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3d4f5f;">Yeni İş Başvurusu</h2>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #3d4f5f; margin-top: 0;">Kişisel Bilgiler</h3>
          <p><strong>Ad Soyad:</strong> ${escapeHtml(name)}</p>
          <p><strong>E-posta:</strong> ${escapeHtml(email)}</p>
          <p><strong>Telefon:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Başvurulan Pozisyon:</strong> ${escapeHtml(position || 'Genel Başvuru (Yetenek Havuzu)')}</p>
          <h3 style="color: #3d4f5f; margin-top: 20px;">Eğitim Bilgileri</h3>
          <p style="white-space: pre-wrap;">${escapeHtml(education)}</p>
          <h3 style="color: #3d4f5f; margin-top: 20px;">İş Deneyimi</h3>
          <p style="white-space: pre-wrap;">${escapeHtml(experience)}</p>
          <h3 style="color: #3d4f5f; margin-top: 20px;">Ön Yazı</h3>
          <p style="white-space: pre-wrap;">${escapeHtml(coverLetter)}</p>
          <p style="margin-top: 20px;"><strong>Özgeçmiş Dosyası:</strong> ${escapeHtml(describeAttachment(resume))}</p>
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          Bu mesaj Metal X Endüstriyel San. ve Tic. LTD. ŞTİ. web sitesinden gönderilmiştir.
        </p>
      </div>
    `,
    text: `
Yeni İş Başvurusu

Ad Soyad: ${name}
E-posta: ${email}
Telefon: ${phone}
Başvurulan Pozisyon: ${position || 'Genel Başvuru (Yetenek Havuzu)'}

Eğitim Bilgileri:
${education}

İş Deneyimi:
${experience}

Ön Yazı:
${coverLetter}
    `.trim(),
    attachments: [resume],
  });
});
