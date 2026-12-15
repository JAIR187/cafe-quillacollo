import { MapPin, Clock } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { businessInfo } from '../data/business';
import { businessHours } from '../data/hours';

// Seção Ubicación — mapa, dirección y horarios
export function Location() {
  return (
    <section id="ubicacion" className="py-20 px-4 max-w-6xl mx-auto">
      <SectionTitle
        eyebrow="Ubicación"
        title="Ven a visitarnos"
        subtitle="Estamos en el corazón de Quillacollo, Cochabamba."
      />

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Mapa */}
        <div className="rounded-2xl overflow-hidden shadow-lg h-80 md:h-full min-h-80">
          <iframe
            title="Mapa de Café Quillacollo"
            src={businessInfo.mapEmbedUrl}
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Info: dirección + horarios */}
        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-6 h-6 text-accent-500 shrink-0 mt-1" />
            <div>
              <h3 className="font-display font-bold text-lg text-coffee-700 dark:text-coffee-100">
                Dirección
              </h3>
              <p className="text-coffee-600 dark:text-coffee-200">
                {businessInfo.address}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-6 h-6 text-accent-500 shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="font-display font-bold text-lg text-coffee-700 dark:text-coffee-100 mb-2">
                Horarios
              </h3>
              <ul className="space-y-1 text-sm">
                {businessHours.map((h) => (
                  <li
                    key={h.day}
                    className="flex justify-between text-coffee-600 dark:text-coffee-200"
                  >
                    <span>{h.day}</span>
                    <span>
                      {h.closed ? 'Cerrado' : `${h.open} – ${h.close}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}