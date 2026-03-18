import { useTranslations } from '@/hooks/use-translations';
import { Mail, MapPin, Phone } from 'lucide-react';
import logoSrc from '@assets/image_1773846473939.png';

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-[#0A3D91] text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logoSrc} alt="NEIDENT DIGITAL Logo" className="w-10 h-10 brightness-0 invert" />
              <span className="font-display font-bold text-xl tracking-tight">
                NEIDENT <span className="text-cyan-400">NP</span>
              </span>
            </div>
            <p className="text-blue-100/70 text-sm mt-4 leading-relaxed">
              {t.about.desc.substring(0, 150)}...
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4 text-cyan-400">Links</h4>
            <ul className="space-y-2 text-sm text-blue-100/80">
              <li><a href="#home" className="hover:text-white transition-colors">{t.nav.home}</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">{t.nav.services}</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">{t.nav.about}</a></li>
              <li><a href="#methodology" className="hover:text-white transition-colors">{t.nav.methodology}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4 text-cyan-400">{t.nav.contact}</h4>
            <ul className="space-y-3 text-sm text-blue-100/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>{t.footer.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>+52 2295204455</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>neidentdigital@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Map Placeholder */}
          <div className="h-40 rounded-xl overflow-hidden bg-blue-950/50 border border-white/10 relative group">
            {/* Placeholder for iframe */}
            <div className="absolute inset-0 flex items-center justify-center text-blue-100/50 text-sm font-medium">
              Google Maps
            </div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115065.17646675031!2d-100.40798606132717!3d25.648728108422774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86629531b437f8f5%3A0xa3d3d3ca6ac89894!2sMonterrey%2C%20N.L.!5e0!3m2!1sen!2smx!4v1700000000000!5m2!1sen!2smx" 
              width="100%" 
              height="100%" 
              style={{ border: 0, opacity: 0.5 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="group-hover:opacity-80 transition-opacity duration-500 relative z-10 mix-blend-luminosity"
            />
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-sm text-blue-100/50">
          <p>© {new Date().getFullYear()} NEIDENT DIGITAL NP. {t.footer.rights}</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            {/* Social links placeholder */}
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
