import { escapeHtml } from '@/lib/escape-html';
import {
  QUOTE_TYPES,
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

export const POST = formHandler('Quote form error', 'Teklif talebiniz başarıyla gönderildi!', async (request) => {
  const formData = await readFormData(request);
  const name = readLine(formData.get('name'));
  const company = readLine(formData.get('company'));
  const phone = readLine(formData.get('phone'));
  const email = readLine(formData.get('email'));
  const productType = readLine(formData.get('productType'));
  const quantity = readLine(formData.get('quantity'));
  const deliveryAddress = readParagraph(formData.get('deliveryAddress'));
  const message = readParagraph(formData.get('message'));

  requireFields(name, email, phone, productType);
  requireEmail(email);

  const file = await readAttachment(formData.get('file'), QUOTE_TYPES);

  await sendFormMail({
    replyTo: email,
    subject: `Teklif Talebi: ${productType}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3d4f5f;">Yeni Teklif Talebi</h2>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #3d4f5f; margin-top: 0;">Kişisel Bilgiler</h3>
          <p><strong>Ad Soyad:</strong> ${escapeHtml(name)}</p>
          ${company ? `<p><strong>Firma/Şirket:</strong> ${escapeHtml(company)}</p>` : ''}
          <p><strong>E-posta:</strong> ${escapeHtml(email)}</p>
          <p><strong>Telefon:</strong> ${escapeHtml(phone)}</p>
          <h3 style="color: #3d4f5f; margin-top: 20px;">Ürün/Hizmet Bilgileri</h3>
          <p><strong>Ürün/Hizmet Türü:</strong> ${escapeHtml(productType)}</p>
          ${quantity ? `<p><strong>Miktar/Tutar:</strong> ${escapeHtml(quantity)}</p>` : ''}
          ${deliveryAddress ? `<p><strong>Teslimat Adresi:</strong><br>${escapeHtml(deliveryAddress).replace(/\n/g, '<br>')}</p>` : ''}
          ${message ? `<h3 style="color: #3d4f5f; margin-top: 20px;">Ek Bilgiler</h3><p style="white-space: pre-wrap;">${escapeHtml(message)}</p>` : ''}
          ${file ? `<p style="margin-top: 20px;"><strong>Ek Dosya:</strong> ${escapeHtml(describeAttachment(file))}</p>` : ''}
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          Bu mesaj Metal X Endüstriyel San. ve Tic. LTD. ŞTİ. web sitesinden gönderilmiştir.
        </p>
      </div>
    `,
    text: `
Yeni Teklif Talebi

Ad Soyad: ${name}
${company ? `Firma/Şirket: ${company}` : ''}
E-posta: ${email}
Telefon: ${phone}
Ürün/Hizmet Türü: ${productType}
${quantity ? `Miktar/Tutar: ${quantity}` : ''}
${deliveryAddress ? `Teslimat Adresi: ${deliveryAddress}` : ''}
${message ? `Ek Bilgiler:\n${message}` : ''}
    `.trim(),
    attachments: file ? [file] : undefined,
  });
});
