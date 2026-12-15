import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { businessInfo } from '../data/business';

interface ContactFormData {
  name: string;
  phone: string;
  message: string;
}

// Seção Contacto — formulario que abre WhatsApp con mensaje prellenado
export function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    // Compone el mensaje y abre WhatsApp
    const text = `Hola, soy ${data.name} (${data.phone}). ${data.message}`;
    const url = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section
      id="contacto"
      className="py-20 px-4 bg-coffee-100 dark:bg-coffee-800"
    >
      <div className="max-w-2xl mx-auto">
        <SectionTitle
          eyebrow="Contacto"
          title="Escríbenos"
          subtitle="¿Reservas, eventos o consultas? Te respondemos por WhatsApp."
        />

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white dark:bg-coffee-900 rounded-2xl p-6 shadow-sm space-y-4"
        >
          {/* Nombre */}
          <div>
            <label htmlFor="contact-name" className="block text-sm font-semibold text-coffee-700 dark:text-coffee-100 mb-1">
              Nombre
            </label>
            <input
              id="contact-name"
              type="text"
              {...register('name', { required: 'Ingresa tu nombre' })}
              className="w-full px-4 py-2 rounded-lg border border-coffee-200 dark:border-coffee-700 bg-transparent text-coffee-900 dark:text-coffee-50 focus:outline-none focus:ring-2 focus:ring-accent-500"
            />
            {errors.name && (
              <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Teléfono */}
          <div>
            <label htmlFor="contact-phone" className="block text-sm font-semibold text-coffee-700 dark:text-coffee-100 mb-1">
              Teléfono
            </label>
            <input
              id="contact-phone"
              type="tel"
              {...register('phone', { required: 'Ingresa tu teléfono' })}
              className="w-full px-4 py-2 rounded-lg border border-coffee-200 dark:border-coffee-700 bg-transparent text-coffee-900 dark:text-coffee-50 focus:outline-none focus:ring-2 focus:ring-accent-500"
            />
            {errors.phone && (
              <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
            )}
          </div>

          {/* Mensaje */}
          <div>
            <label htmlFor="contact-message" className="block text-sm font-semibold text-coffee-700 dark:text-coffee-100 mb-1">
              Mensaje
            </label>
            <textarea
              id="contact-message"
              rows={4}
              {...register('message', { required: 'Escribe tu mensaje' })}
              className="w-full px-4 py-2 rounded-lg border border-coffee-200 dark:border-coffee-700 bg-transparent text-coffee-900 dark:text-coffee-50 focus:outline-none focus:ring-2 focus:ring-accent-500"
            />
            {errors.message && (
              <p className="text-sm text-red-500 mt-1">{errors.message.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent-500 text-white font-semibold hover:bg-accent-500/90 transition"
          >
            <Send className="w-4 h-4" />
            Enviar por WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}