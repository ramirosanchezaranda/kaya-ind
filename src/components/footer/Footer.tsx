import React from 'react';
import Link from 'next/link';
import ThreeBackground from '../animations/ThreeBackground';
const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div>
      <div 
        data-aos="fade-up" 
        data-aos-delay="100" 
        className="text-center glass-section"
      >
        <div className="text-xl font-bold mb-4 w-10/12 mx-auto">Contáctanos</div>
        <form 
          className="p-4 w-full max-w-md mx-auto" 
          action="https://formsubmit.co/327021ed980c060bab386d35e46a3092" 
          method="POST"
        >
          <label htmlFor="email">Email</label><br />
          <input 
            className="form-input px-4 py-2 brutalist-border w-full" 
            type="email" 
            id="email" 
            name="email" 
            required 
          /><br /><br />

          <label htmlFor="subject">Asunto</label><br />
          <input 
            className="form-input px-4 py-2 brutalist-border w-full" 
            type="text" 
            id="subject" 
            name="subject" 
            required 
          /><br /><br />

          <label htmlFor="message">Mensaje</label><br />
          <textarea 
            className="form-input px-4 py-2 brutalist-border w-full" 
            id="message" 
            name="message" 
            required 
          ></textarea><br /><br />

          <p className="mb-4 text-sm">
            Usamos estos datos solo para responderte. El mensaje nos llega por FormSubmit. Podés pedir que los
            borremos por este mismo medio.
          </p>

          <button 
            type="submit" 
            className="form-input p-2 brutalist-border"
          >
            Enviar Mensaje
          </button>

          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_next" value="https://kaya-ind.vercel.app/" />
          <ThreeBackground />
        </form>

        <div 
          data-aos="fade-up" 
          data-aos-delay="200" 
          className="text-center flex flex-col items-center justify-center"
        >
          <div className="text-xl font-bold mb-4 mt-8">Síguenos</div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link 
              href="https://www.instagram.com/indumentaria.kaya" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="brutalist-border p-2"
            >
              Instagram
            </Link>
            <Link 
              href="https://wa.me/5491138229376" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="brutalist-border p-2"
            >
              WhatsApp
            </Link>
            <Link 
              href="https://www.facebook.com/profile.php?id=61559965091694" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="brutalist-border p-2"
            >
              Facebook
            </Link>
          </div>
        </div>
      </div>

      <footer className=" py-12 mt-10">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div data-aos="fade-up">
              <h3 className="text-2xl font-bold mb-4">Kaya</h3>
              <p className="font-bold">Indumentaria</p>
              <p className="mt-2 text-sm">
                © {currentYear} Kaya Indumentaria. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
