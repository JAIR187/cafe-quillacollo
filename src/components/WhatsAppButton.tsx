import { MessageCircle } from 'lucide-react';
import { businessInfo } from '../data/business';

interface WhatsAppButtonProps {
  message?: string; // mensagem pré-preenchida (opcional)
}

// Botão flutuante de WhatsApp — fixo no canto inferior direito
export function WhatsAppButton({
  message = 'Hola, quiero hacer una reserva en Café Quillacollo',
}: WhatsAppButtonProps) {
  const url = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-leaf-500 text-white shadow-lg hover:bg-leaf-600 hover:scale-105 transition-transform"
      title="Contactar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}