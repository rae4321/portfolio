import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import {
  SiReact,
  SiTailwindcss,
  SiLaravel,
  SiFigma,
  SiPython,
  SiVercel,
  SiSupabase,
  SiMysql,
  SiPostgresql,
  SiJavascript,
  SiPhp,
  SiPostman,
  SiFlask,
  SiGithub,
  SiNodedotjs,
  SiGooglegemini,
  SiClaudecode,
  SiCloudflare,
  SiCloudflarepages,
} from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';

import { listProyek, listSertifikat } from './data';
import LogoLoop from './components/LogoLoop.jsx';
import DetailProyek from './components/pages/DetailProyek.jsx';
import NotFound from './components/pages/NotFound.jsx';
import UiverseButton from './components/UiverseButton.jsx';
import Card from './components/Card';
import AlertToast from './components/AlertToast';
import TechBadge from './components/TechBadge';
import { FaLinkedinIn, FaEnvelope, FaDownload, FaArrowDown } from 'react-icons/fa';

const SplashCursor = lazy(() => import('./components/SplashCursor.jsx'));

const techLogos = [
  { node: <SiReact />, title: 'React', href: 'https://react.dev', hoverColor: '#61dafb' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com', hoverColor: '#38bdf8' },
  { node: <SiLaravel />, title: 'Laravel', href: 'https://laravel.com', hoverColor: '#f05340' },
  { node: <SiFigma />, title: 'Figma', href: 'https://www.figma.com', hoverColor: '#f24e1e' },
  { node: <SiPython />, title: 'Python', href: 'https://www.python.org', hoverColor: '#3776ab' },
  { node: <SiVercel />, title: 'Vercel', href: 'https://vercel.com', hoverColor: '#000000' },
  { node: <SiSupabase />, title: 'Supabase', href: 'https://supabase.com', hoverColor: '#3ecf8e' },
  { node: <SiMysql />, title: 'MySQL', href: 'https://www.mysql.com', hoverColor: '#4479a1' },
  { node: <SiPostgresql />, title: 'PostgreSQL', href: 'https://www.postgresql.org', hoverColor: '#336791' },
  { node: <SiJavascript />, title: 'JavaScript', href: 'https://www.javascript.com', hoverColor: '#f7df1e' },
  { node: <SiPhp />, title: 'PHP', href: 'https://www.php.net', hoverColor: '#777bb4' },
  { node: <SiPostman />, title: 'Postman', href: 'https://www.postman.com', hoverColor: '#ff6c37' },
  { node: <SiFlask />, title: 'Flask', href: 'https://flask.palletsprojects.com', hoverColor: '#000000' },
  { node: <SiGithub />, title: 'GitHub', href: 'https://github.com', hoverColor: '#181717' },
  { node: <SiNodedotjs />, title: 'Node.js', href: 'https://nodejs.org', hoverColor: '#339933' },
  { node: <SiGooglegemini />, title: 'Google Gemini', href: 'https://gemini.google.com', hoverColor: '#4285f4' },
  { node: <SiClaudecode />, title: 'Claude', href: 'https://claude.ai', hoverColor: '#fb923c' },
  { node: <SiCloudflare />, title: 'Cloudflare', href: 'https://www.cloudflare.com', hoverColor: '#f59e0b' },
  { node: <SiCloudflarepages />, title: 'Cloudflare Pages', href: 'https://pages.cloudflare.com', hoverColor: '#f59e0b' },
];

const SectionDivider = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-0.75 bg-zinc-800"
  />
);

function Home() {
  const roles = ['Web Developer', 'Frontend Developer', 'Backend Developer'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [statusKirim, setStatusKirim] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusKirim('loading');

    const formData = new FormData(e.target);
    const namaPengirim = formData.get('nama')?.trim() || 'Pengunjung';

    formData.append('access_key', 'f6c9fa05-042b-45c2-b93b-f9e2b84b954c');
    formData.append('subject', `Pesan Baru dari ${namaPengirim}`);
    formData.append('from_name', namaPengirim);

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: json,
      });

      const result = await response.json();

      if (result.success) {
        setStatusKirim('success');
        e.target.reset();
        setTimeout(() => setStatusKirim('idle'), 5000);
      } else {
        setStatusKirim('error');
      }
    } catch {
      setStatusKirim('error');
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <main>
      {/* Hero Section */}
      <section
        id="home"
        aria-label="Perkenalan Rae Triadi"
        className="relative flex w-full flex-col justify-between overflow-hidden"
        style={{ height: 'calc(100svh - 80px)', minHeight: '540px' }}
      >
        {/* LAYER 1 (Belakang): Teks Dekoratif Solid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center select-none pb-8"
        >
          <div className="w-full text-center animate__animated animate__fadeIn">
            <span
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(4.2rem, 19vw, 19.5rem)',
                lineHeight: 0.86,
                letterSpacing: '-0.01em',
                color: 'greenyellow',
              }}
              className="inline-block whitespace-nowrap uppercase"
            >
              DEVELOPER
            </span>
          </div>
        </div>

        {/* LAYER 2 (Tengah): Foto Profil menempel di bawah */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-center select-none">
          <img
            src="/hero_TI.webp"
            alt="Foto profil Rae Triadi — Full-Stack Web Developer"
            width="676"
            height="760"
            fetchPriority="high"
            decoding="async"
            draggable="false"
            style={{
              height: 'clamp(360px, 76svh, 760px)',
              filter: 'contrast(1.03) brightness(0.96)',
            }}
            className="block w-auto max-w-none object-contain object-bottom"
          />
        </div>

        {/* LAYER 3 (Depan): Subjudul + Teks Outline Dekoratif */}
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center select-none pb-8">
          <div className="w-full text-center">
            <div
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(4.2rem, 19vw, 19.5rem)',
                lineHeight: 0.86,
                letterSpacing: '-0.01em',
              }}
              className="relative inline-block whitespace-nowrap uppercase"
            >
              <p
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: 'clamp(11px, 1.15vw, 15px)',
                  lineHeight: 1.2,
                }}
                className="pointer-events-none absolute bottom-full left-0 mb-2 flex items-center gap-1.5 text-left font-normal tracking-normal normal-case whitespace-nowrap sm:mb-3"
              >
                <span>Focusing on </span>
                <span className="font-semibold text-lime-400">
                  {roles[roleIndex]}
                </span>
              </p>

              <span
                aria-hidden="true"
                style={{
                  color: 'transparent',
                  WebkitTextFillColor: 'transparent',
                  WebkitTextStroke: 'clamp(1.5px, 0.16vw, 2.2px) #EADCC0',
                }}
              >
                DEVELOPER
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: H1 Utama (Kiri) & Download CV + Lihat Proyek (Kanan) */}
        <div
          className="z-40 mt-auto flex w-full items-end justify-between"
          style={{ padding: 'clamp(16px, 2vw, 26px) clamp(18px, 3.5vw, 52px)' }}
        >
          <div className="flex items-center gap-4">
            <h1
              style={{ fontSize: 'clamp(10px, 1.1vw, 13px)', letterSpacing: '0.12em' }}
              className="font-medium uppercase whitespace-nowrap"
            >
              RAE TRIADI
              <span className="sr-only"> — Full-Stack &amp; Frontend Web Developer</span>
            </h1>

            <div className="hidden sm:flex items-center gap-3 text-sm">
              <a
                href="mailto:jkotriady@gmail.com"
                aria-label="Kirim email ke Rae Triadi"
                className="hover:opacity-100 hover:text-lime-400 transition"
              >
                <i className="ri-mail-line" aria-hidden="true"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/rae-triadi-990513215/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil LinkedIn Rae Triadi"
                className="hover:opacity-100 hover:text-lime-400 transition"
              >
                <FaLinkedinIn aria-hidden="true" />
              </a>
              <a
                href="https://github.com/rae4321"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil GitHub Rae Triadi"
                className="hover:opacity-100 hover:text-lime-400 transition"
              >
                <SiGithub aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            style={{ fontSize: 'clamp(10px, 1.1vw, 13px)', letterSpacing: '0.12em' }}
            className="flex items-center gap-6 font-medium uppercase"
          >
            <a
              href="CV_RAE TRIADI.pdf"
              download
              className="inline-flex items-center gap-1.5 transition hover:opacity-100 hover:text-lime-400"
            >
              <span>DOWNLOAD CV</span>
              <i className="ri-download-line" aria-hidden="true"></i>
            </a>
            <a
              href="#proyek"
              className="group inline-flex items-center gap-1.5 transition hover:opacity-100 hover:text-lime-400"
            >
              <span>LIHAT PROYEK</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">
                <i className="ri-arrow-down-line" aria-hidden="true"></i>
              </span>
            </a>
          </div>
        </div>

        <SectionDivider />
      </section>

      {/* Tentang & Tools */}
      <section className="relative tentang mt-10 py-20" id="tentang" aria-label="Tentang Rae Triadi">
        <Card
          title="ABOUT_ME.TXT"
          variant="white"
          className="xl:w-2/3 lg:w-full mx-auto"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <div className="p-2 sm:p-4">
            <p className="text-base/loose mb-8 opacity-90">
              Hi, perkenalkan saya Rae Triadi, Lulusan Teknik Informatika yang memiliki pengalaman
              berharga dalam menyeimbangkan dunia kerja dan akademik. Memiliki minat yang tinggi
              serta pemahaman mendalam di bidang Teknologi Informasi, khususnya dalam Pengembangan
              Website, Desain Antarmuka, dan Pengujian Aplikasi. Berorientasi pada detail, adaptif,
              dan siap berkontribusi secara profesional serta bersaing di industri teknologi yang
              dinamis.
            </p>

            <div className="flex items-center justify-between pt-6 border-t-[3px] border-black dark:border-zinc-700">
              <div className="flex items-center gap-8 sm:gap-12">
                <div>
                  <p className="text-3xl sm:text-4xl font-black mb-1">
                    4<span className="text-amber-400">+</span>
                  </p>
                  <p className="text-sm sm:text-base font-semibold opacity-80">Proyek Selesai</p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-black mb-1">
                    2<span className="text-amber-400">+</span>
                  </p>
                  <p className="text-sm sm:text-base font-semibold opacity-80">Tahun Pengalaman</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Tools Section */}
        <div className="tools mt-32">
          <h2
            className="text-center text-4xl/snug mb-4"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Tools yang dipakai
          </h2>
          <p
            className="text-base text-center opacity-50"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
          >
            Berikut adalah beberapa tools yang saya gunakan dalam pengembangan aplikasi web.
          </p>
        </div>

        <div
          style={{ position: 'relative', overflow: 'hidden' }}
          className="py-10"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          <LogoLoop logos={techLogos} speed={50} direction="left" />
        </div>

        <SectionDivider />
      </section>

      {/* Proyek */}
      <section className="relative proyek mt-10 py-20" id="proyek" aria-labelledby="heading-proyek">
        <h2
          id="heading-proyek"
          className="text-center text-4xl/snug mb-4"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Proyek
        </h2>
        <p
          className="text-base text-center opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          Berikut adalah beberapa proyek yang telah saya kerjakan.
        </p>

        <div
          className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          {listProyek.map((proyek) => (
            <article
              key={proyek.id}
              className="p-4 adaptive-card border border-zinc-500 rounded-md flex flex-col"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay={proyek.dad}
            >
              <img
                src={proyek.gambar}
                alt={`Tampilan proyek ${proyek.nama} oleh Rae Triadi`}
                loading="lazy"
                className="w-full h-48 object-cover rounded-md"
              />

              <div className="flex flex-col flex-1">
                <h3 className="text-2xl text-center my-4 line-clamp-2 min-h-16 flex items-center justify-center">
                  {proyek.nama}
                </h3>

                {proyek.desk && (
                  <p className="text-sm opacity-75 text-center line-clamp-3 mb-3 px-2">
                    {proyek.desk}
                  </p>
                )}

                {Array.isArray(proyek.tools) && proyek.tools.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-1.5 mb-4 px-2">
                    {proyek.tools.slice(0, 4).map((tool, index) => (
                      <TechBadge key={index} name={tool} />
                    ))}
                    {proyek.tools.length > 4 && (
                      <span className="text-xs px-2 py-0.5 rounded bg-zinc-800/80 text-zinc-400 border border-zinc-700 self-center">
                        +{proyek.tools.length - 4}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-auto pt-4 px-1 pb-1 text-center flex gap-2">
                  <UiverseButton
                    to={`/proyek/${proyek.id}`}
                    variant="yellow"
                    className="w-full"
                  >
                    Detail Proyek
                  </UiverseButton>
                </div>
              </div>
            </article>
          ))}
        </div>

        <SectionDivider />
      </section>

      {/* Sertifikat */}
      <section
        className="relative proyek mt-10 py-20"
        id="sertifikat"
        aria-labelledby="heading-sertifikat"
      >
        <h2
          id="heading-sertifikat"
          className="text-center text-4xl/snug mb-4"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Sertifikat
        </h2>
        <p
          className="text-base text-center opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          Berikut adalah beberapa sertifikat yang telah saya peroleh.
        </p>

        <div
          className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          {listSertifikat.map((sertifikat) => (
            <article
              key={sertifikat.id}
              className="p-4 adaptive-card border border-zinc-500 rounded-md flex flex-col"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay={sertifikat.dad}
            >
              <img
                src={sertifikat.gambar}
                alt={`${sertifikat.nama} — Rae Triadi`}
                loading="lazy"
                className="w-full h-48 object-cover rounded-md"
              />

              <div className="flex flex-col flex-1">
                <h3 className="text-2xl text-center my-4 line-clamp-2 min-h-16 flex items-center justify-center">
                  {sertifikat.nama}
                </h3>

                <div className="mt-auto pt-4 px-1 pb-1 text-center flex gap-2">
                  <UiverseButton
                    href={
                      sertifikat.link && sertifikat.link.trim() !== ''
                        ? sertifikat.link
                        : undefined
                    }
                    to={
                      !sertifikat.link || sertifikat.link.trim() === ''
                        ? '/404'
                        : undefined
                    }
                    variant="yellow"
                    className="w-full"
                  >
                    Lihat Detail
                  </UiverseButton>
                </div>
              </div>
            </article>
          ))}
        </div>

        <SectionDivider />
      </section>

      {/* Contact */}
      <section
        className="relative contact mt-10 py-20 sm:px-10 px-0"
        id="kontak"
        aria-labelledby="heading-kontak"
      >
        <h2
          id="heading-kontak"
          className="text-4xl mb-2 text-center"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Kontak
        </h2>
        <p
          className="text-base/loose text-center mb-10 opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          Jika Anda tertarik untuk bekerja sama atau memiliki pertanyaan, jangan ragu untuk
          menghubungi saya.
        </p>

        <Card
          title="SEND_MESSAGE.EXE"
          variant="dark"
          titleVariant="lime"
          className="sm:max-w-lg w-full mx-auto"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="500"
        >
          <form
            onSubmit={handleSubmit}
            className="p-2 sm:p-4"
            autoComplete="off"
            toolname="kirim_pesan_kontak"
            tooldescription="Mengirim pesan atau pertanyaan kerja sama langsung ke email Rae Triadi."
          >
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="nama" className="font-bold text-sm uppercase tracking-wide">
                  Nama Lengkap
                </label>
                <input
                  id="nama"
                  type="text"
                  name="nama"
                  autoComplete="name"
                  aria-label="Masukkan Nama Lengkap Anda"
                  placeholder="Masukkan Nama..."
                  className="border-2 border-black dark:border-zinc-500 bg-transparent p-2.5 focus:outline-none focus:shadow-[4px_4px_0_#000] transition-all"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-bold text-sm uppercase tracking-wide">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  aria-label="Masukkan Alamat Email Anda"
                  placeholder="Masukkan Email..."
                  className="border-2 border-black dark:border-zinc-500 bg-transparent p-2.5 focus:outline-none focus:shadow-[4px_4px_0_#000] transition-all"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="pesan" className="font-bold text-sm uppercase tracking-wide">
                  Pesan
                </label>
                <textarea
                  name="pesan"
                  id="pesan"
                  rows="6"
                  aria-label="Masukkan Pesan Anda"
                  placeholder="Pesan..."
                  className="border-2 border-black dark:border-zinc-500 bg-transparent p-2.5 focus:outline-none focus:shadow-[4px_4px_0_#000] transition-all"
                  required
                ></textarea>
              </div>

              <div className="text-center pt-2">
                <button
                  type="submit"
                  disabled={statusKirim === 'loading'}
                  className="w-full py-2.5 px-4 font-['Montserrat',sans-serif] font-black uppercase tracking-wider text-black bg-[#4ade80] border-[3px] border-black shadow-[4px_4px_0_#000] cursor-pointer transition-all duration-200 ease-in-out hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#000] hover:bg-[#a3e635] active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {statusKirim === 'loading' ? 'Mengirim...' : 'Kirim Pesan'}
                </button>
              </div>
            </div>
          </form>
        </Card>

        <SectionDivider />
      </section>

      {/* Floating Alert Toast di Pojok Kanan Bawah */}
      {(statusKirim === 'success' || statusKirim === 'error') && (
        <div className="fixed bottom-6 right-6 z-50 animate__animated animate__fadeInUp">
          <AlertToast
            type={statusKirim}
            title={statusKirim === 'success' ? 'Pesan Terkirim!' : 'Gagal Mengirim!'}
            subtitle={
              statusKirim === 'success'
                ? 'Terima kasih, pesan kamu sudah masuk.'
                : 'Terjadi kesalahan, silakan coba lagi.'
            }
            onClose={() => setStatusKirim('idle')}
          />
        </div>
      )}
    </main>
  );
}

// ROUTING UTAMA
function App() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {isDesktop && (
        <Suspense fallback={null}>
          <SplashCursor
            DENSITY_DISSIPATION={3.5}
            VELOCITY_DISSIPATION={2}
            PRESSURE={0.1}
            CURL={3}
            SPLAT_RADIUS={0.2}
            SPLAT_FORCE={6000}
            COLOR_UPDATE_SPEED={10}
            SHADING
            RAINBOW_MODE={false}
            COLOR="#6bbcff"
          />
        </Suspense>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/proyek/:id" element={<DetailProyek />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;