import { Globe, Share2, Music2 } from 'lucide-react';
import { businessInfo } from '../data/business';

// Footer — enlaces sociales y créditos
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 px-4 bg-coffee-900 text-coffee-100">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-display font-bold text-lg">{businessInfo.name}</p>
          <p className="text-sm text-coffee-300">{businessInfo.tagline}</p>
        </div>

        <div className="flex gap-4">
          <a
            href={businessInfo.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-accent-500 transition"
          >
            <Globe className="w-5 h-5" />
          </a>
          <a
            href={businessInfo.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="hover:text-accent-500 transition"
          >
            <Share2 className="w-5 h-5" />
          </a>
          <a
            href={businessInfo.social.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="hover:text-accent-500 transition"
          >
            <Music2 className="w-5 h-5" />
          </a>
        </div>
      </div>

      <p className="text-center text-xs text-coffee-400 mt-6">
        © {year} {businessInfo.name}. Todos los derechos reservados.
      </p>
    </footer>
  );
}