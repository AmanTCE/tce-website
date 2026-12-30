import { site } from "@/content/site";

/**
 * Click-to-chat WhatsApp button with a prefilled message. Clicks are recorded
 * in GA4 as contact_whatsapp by Analytics.tsx. Renders nothing without a number.
 */
export default function WhatsAppButton({ topic, className = "btn btn-ghost", label = "WhatsApp us" }: { topic?: string; className?: string; label?: string }) {
  const n = site.contact.whatsapp;
  if (!n) return null;
  const text = `Hi TCE, I found you on your website${topic ? ` and I’m interested in ${topic}` : ""}. Can we talk?`;
  return (
    <a href={`https://wa.me/${n}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
    </a>
  );
}
