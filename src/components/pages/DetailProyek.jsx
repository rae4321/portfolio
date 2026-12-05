import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { listProyek } from '../../data';
import NotFound from './NotFound';
import UiverseButton from '../UiverseButton';
import TechBadge from '../TechBadge';

const DetailProyek = () => {
  const { id } = useParams();
  const proyek = listProyek.find((item) => item.id === parseInt(id, 10));

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!proyek) return;

    const defaultTitle = 'Rae Triadi | Full-Stack Developer';
    const defaultDesc =
      'Portofolio Rae Triadi, lulusan Teknik Informatika dengan pengalaman membangun aplikasi web responsif (React, Laravel, Supabase), UI/UX, dan sistem berbasis IoT.';

    // 1. Update Title Dinamis
    document.title = `${proyek.nama} — Rae Triadi`;

    // 2. Update Meta Description Dinamis
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', proyek.deskLengkap || proyek.desk);
    }

    // 3. Update Canonical URL Dinamis
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', `https://www.raetriadi.tech/proyek/${proyek.id}`);
    }

    // Kembalikan ke metadata beranda saat meninggalkan halaman detail
    return () => {
      document.title = defaultTitle;
      if (metaDescription) metaDescription.setAttribute('content', defaultDesc);
      if (canonicalLink) canonicalLink.setAttribute('href', 'https://www.raetriadi.tech/');
    };
  }, [id, proyek]);

  // Jika ID tidak ditemukan, tampilkan halaman NotFound
  if (!proyek) {
    return <NotFound />;
  }

  const hasLiveDemo = proyek.link && proyek.link.trim() !== '';
  const hasGithub = proyek.github && proyek.github.trim() !== '';

  return (
    <main className="max-w-4xl mx-auto py-20 px-4">
      <div className="mb-6">
        <UiverseButton to="/" aria-label="Kembali ke Beranda">
          <i className="ri-arrow-left-line" aria-hidden="true"></i> Kembali
        </UiverseButton>
      </div>

      <article>
        {/* Gambar Proyek */}
        <img
          src={proyek.gambar}
          alt={`Tampilan antarmuka ${proyek.nama} — Proyek oleh Rae Triadi`}
          className="w-full h-auto max-w-full object-cover rounded-xl border border-zinc-500 mb-8"
        />

        {/* Judul & Role */}
        <header className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <h1 className="text-3xl sm:text-4xl font-semibold">{proyek.nama}</h1>
          {proyek.role && (
            <span className="py-1 px-4 text-sm border border-zinc-500 rounded-full">
              {proyek.role}
            </span>
          )}
        </header>

        {/* Deskripsi Lengkap */}
        <section aria-label="Deskripsi Proyek" className="mb-8">
          <p className="text-base/loose opacity-80">
            {proyek.deskLengkap || proyek.desk}
          </p>
        </section>

        {/* Tech Stack (Gunakan H2 setelah H1 agar hierarki berurutan) */}
        <section aria-labelledby="heading-tech-stack" className="mb-8">
          <h2 id="heading-tech-stack" className="text-xl font-semibold mb-3">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {proyek.tools.map((tool, index) => (
              <TechBadge key={index} name={tool} />
            ))}
          </div>
        </section>

        {/* Tombol Aksi: Demo & GitHub Repo */}
          <div className="flex flex-wrap gap-6 pt-2">
          <UiverseButton
          href={proyek.link && proyek.link.trim() !== "" ? proyek.link : undefined}
          to={!proyek.link || proyek.link.trim() === "" ? "/404" : undefined}
        >
          <i className="ri-external-link-line text-lg" aria-hidden="true"></i> Demo
        </UiverseButton>

          {/* Tombol 2: GitHub Repo (Biru) */}
          <UiverseButton
            variant="blue"
            href={proyek.github && proyek.github.trim() !== "" ? proyek.github : undefined}
            to={!proyek.github || proyek.github.trim() === "" ? "/404" : undefined}
          >
            <i className="ri-github-fill text-lg" aria-hidden="true"></i> GitHub Repo
          </UiverseButton>
        </div>
      </article>
    </main>
  );
};

export default DetailProyek;