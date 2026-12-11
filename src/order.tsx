import React from 'react';

/* Ordering on WhatsApp.
   One reusable piece: give it the name of the material (a phonics book, a grade
   booklet, a مذكرة) and it renders a link that opens a chat with Mr Abdulrahman
   at 01095924854 with the order message already written.

   Use it anywhere a material is shown:
     <OrderOnWhatsApp material="كتاب فونيكس 3 — Long Vowels" />
     <OrderOnWhatsApp material="مذكرة الصف الخامس — Term 1" className="btn-gold" label="اطلب المذكرة" />
*/

export const ORDER_PHONE = '201095924854';

export function orderWhatsAppUrl(material: string): string {
  const text = `السلام عليكم، عايز أطلب ${material}`;
  return `https://wa.me/${ORDER_PHONE}?text=` + encodeURIComponent(text).replace(/%20/g, '+');
}

export function OrderOnWhatsApp({
  material,
  className = 'ph-cta',
  label = 'اطلبه على واتساب',
}: {
  material: string;
  className?: string;
  label?: string;
}) {
  return (
    <a className={className} href={orderWhatsAppUrl(material)} target="_blank" rel="noreferrer">
      {label}
    </a>
  );
}
