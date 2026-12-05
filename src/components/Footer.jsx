const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-32 pb-10 w-full">
      {/* Container Konten Atas */}
      <div className="py-4 flex md:flex-row flex-col gap-6 md:gap-0 justify-center items-center">
        <div className="flex items-center gap-4">
          <a
            href="mailto:jkotriady@gmail.com"
            aria-label="Kirim email ke Rae Triadi"
            className="hover:text-lime-400 transition"
          >
            <i className="ri-mail-fill ri-2x" aria-hidden="true"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/rae-triadi-990513215/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profil LinkedIn Rae Triadi"
            className="hover:text-lime-400 transition"
          >
            <i className="ri-linkedin-fill ri-2x" aria-hidden="true"></i>
          </a>
          <a
            href="https://github.com/rae4321"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profil GitHub Rae Triadi"
            className="hover:text-lime-400 transition"
          >
            <i className="ri-github-fill ri-2x" aria-hidden="true"></i>
          </a>
          <a
            href="https://wa.me/6285887920128?text=Halo%20Rae%2C%20saya%20melihat%20portfolio%20kamu%20dan%20tertarik%20untuk%20diskusi."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi Rae Triadi via WhatsApp"
            className="hover:text-lime-400 transition"
          >
            <i className="ri-whatsapp-fill ri-2x" aria-hidden="true"></i>
          </a>
        </div>
      </div>

      {/* Bagian Copyright Paling Bawah & Tengah */}
      <div className="mt-5 text-center border-white/10 pt-5">
        <p className="text-sm opacity-50">
          &copy; {currentYear} <span className="font-medium">Rae Triadi</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;