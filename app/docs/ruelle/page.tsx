import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Dokumentasi Tema Ruelle (WordPress)",
  description:
    "Panduan pemasangan tema WordPress Ruelle untuk kafe dan restoran: upload tema, Polylang dua bahasa, demo satu klik, menu, lokasi, dan reservasi WhatsApp.",
  alternates: { canonical: "/docs/ruelle" },
};

type Section = { id: string; title: string; body: React.ReactNode };

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="rounded bg-surface-2 px-1.5 py-0.5 text-[0.9em] text-zinc-200">{children}</code>
);

const sections: Section[] = [
  {
    id: "isi-paket",
    title: "Isi paket",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><Code>ruelle.zip</Code>: file tema untuk di-upload ke WordPress. Jangan diekstrak.</li>
        <li><Code>PANDUAN.md</Code> (panduan offline), <Code>LISENSI.txt</Code>, <Code>CHANGELOG.md</Code>, <Code>CREDITS-foto.txt</Code>.</li>
      </ul>
    ),
  },
  {
    id: "kebutuhan",
    title: "Yang dibutuhkan",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>WordPress 6.6 atau lebih baru (diuji di 7.2), PHP 7.4 ke atas. Bisa di hosting apa pun atau di komputer sendiri dengan LocalWP.</li>
        <li>Plugin gratis <b>Polylang</b> kalau ingin dua bahasa (Inggris + Indonesia). Tanpa Polylang, tema tetap jalan dalam satu bahasa.</li>
        <li>Tidak perlu page builder. Semua diedit di editor bawaan WordPress (Gutenberg / Site Editor).</li>
      </ul>
    ),
  },
  {
    id: "pasang-tema",
    title: "1. Pasang tema",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>WordPress Admin → <b>Appearance → Themes → Add New Theme → Upload Theme</b> → pilih <Code>ruelle.zip</Code> → <b>Install Now</b> → <b>Activate</b>.</li>
        <li>Untuk dua bahasa: <b>Plugins → Add New Plugin</b>, cari &quot;Polylang&quot;, pasang lalu aktifkan. Wizard Polylang boleh dilewati karena langkah berikutnya mengatur bahasanya.</li>
      </ol>
    ),
  },
  {
    id: "demo",
    title: "2. Pasang konten demo",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>Buka <b>Appearance → Ruelle Demo</b> → klik <b>Install demo content</b>.</li>
        <li>Enam halaman dibuat: Home, Menu, Our Story, Locations, Private Dining, Reservations. Home otomatis menjadi halaman depan.</li>
        <li>Dengan Polylang aktif, tiap halaman juga dibuat versi Indonesianya (<Code>/id/</Code>, <Code>/id/daftar-menu/</Code>, dan seterusnya) dan keduanya saling terhubung. Tombol <b>EN | ID</b> muncul di header.</li>
        <li>Jalankan di situs baru. Halaman dengan alamat yang sama (mis. <Code>/menu/</Code>) akan diganti.</li>
      </ol>
    ),
  },
  {
    id: "ganti-isi",
    title: "3. Mengganti isi",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Teks, harga, foto</b>: Pages → buka halaman → klik blok dan ketik langsung.</li>
        <li><b>Nama/logo restoran</b>: Settings → General → Site Title, atau ganti blok Site Title dengan Site Logo di header.</li>
        <li><b>Navigasi &amp; tombol Reserve</b>: Appearance → Editor → Patterns → Template Parts → <b>Header</b>.</li>
        <li><b>Alamat, jam buka, kontak di bawah</b>: Template Part <b>Footer</b>.</li>
        <li><b>Nomor WhatsApp</b>: demo memakai <Code>6281200000000</Code>. Ganti di halaman Home (bagian reservasi), Private Dining, Reservations, dan footer. Format: kode negara tanpa tanda plus.</li>
        <li><b>Foto latar halaman dalam</b>: setiap halaman dalam dibuka dengan blok <b>Cover</b> berisi judul dan konten pertama. Klik area foto → <i>Replace</i> untuk mengganti foto; kegelapan diatur di <i>Overlay opacity</i>.</li>
      </ul>
    ),
  },
  {
    id: "menu",
    title: "4. Menu makanan & minuman",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Tambah hidangan</b>: di halaman Menu, buka <b>List View</b>, pilih grup <Code>ruelle-menu-item</Code>, tekan <b>Ctrl+Shift+D</b> untuk duplikat, lalu ganti nama, deskripsi, dan harga.</li>
        <li><b>Tambah kategori</b>: inserter (+) → <b>Patterns → Ruelle → Menu: one category</b>. Isi HTML anchor-nya (Advanced → HTML anchor, mis. <Code>seafood</Code>), lalu tambahkan satu tombol di deretan tombol kategori di atas halaman dengan link <Code>#seafood</Code>.</li>
        <li><b>Menu PDF</b>: upload PDF ke Media, salin URL-nya, tempel di tombol <b>Download PDF menu</b>.</li>
      </ul>
    ),
  },
  {
    id: "dua-bahasa",
    title: "5. Dua bahasa (Polylang)",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Halaman Inggris di alamat biasa, halaman Indonesia di <Code>/id/...</Code>.</li>
        <li>Setelah mengedit halaman Inggris, buka versi Indonesianya lewat kolom <b>Languages</b> di sidebar editor dan sesuaikan teksnya.</li>
        <li>Header dan footer punya versi sendiri: <b>Header (Bahasa Indonesia)</b> dan <b>Footer (Bahasa Indonesia)</b>. Tema otomatis memakainya di halaman Indonesia. Kalau mengubah satu, ubah juga pasangannya.</li>
        <li>Halaman baru: buat versi Inggris, lalu klik ikon + di kolom Languages untuk membuat terjemahannya.</li>
      </ul>
    ),
  },
  {
    id: "tampilan",
    title: "6. Warna, font & pattern",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Warna dan font</b>: Appearance → Editor → <b>Styles</b>. Palet bawaan: Wine, Wine Dark, Cream, Sand, Gold, Ink. Latar default Ink dan teks Cream; untuk versi terang, ubah Background dan Text di Styles → Colors. Font Cormorant Garamond dan Jost sudah ada di dalam tema, jadi tidak memanggil Google Fonts.</li>
        <li><b>Satu konsep gelap</b> di seluruh situs: latar foto, judul kapital, foto ber-bingkai emas, dan tombol emas. Susunannya berbeda di tiap halaman: beranda (hero, intro, kartu, jam buka, menu andalan, galeri), bab cerita per tahun (Our Story), daftar cabang berselang kiri-kanan (Locations), kartu ruangan berdampingan (Private Dining), papan menu (Menu), dan kartu booking + peta (Reservations).</li>
        <li><b>21 pattern siap pakai</b> di inserter → Patterns → Ruelle, untuk menyusun halaman baru dengan gaya yang sama.</li>
        <li><b>Efek scroll</b>: blok naik pelan saat di-scroll dan foto header zoom halus saat dibuka. Efek otomatis mati bagi pengunjung yang mengaktifkan &quot;kurangi gerakan&quot; di perangkatnya.</li>
      </ul>
    ),
  },
  {
    id: "masalah-umum",
    title: "7. Masalah umum",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Halaman /menu/ dll. tidak ditemukan (404)</b>: Settings → Permalinks → pilih <i>Post name</i> → Save.</li>
        <li><b>Halaman Indonesia masih berbahasa Inggris</b>: pastikan Polylang aktif sebelum menekan Install demo content, lalu jalankan ulang demo.</li>
        <li><b>/id/ membuka /id/beranda/</b>: Languages → Settings → URL modifications → centang <i>The front page URL contains the language code instead of the page name</i>.</li>
        <li><b>Tombol EN | ID tidak muncul</b>: Polylang belum aktif atau bahasa belum ditambahkan.</li>
        <li><b>Peta tidak tampil</b>: edit blok Custom HTML di halaman Reservations, tempel kode embed dari Google Maps (Share → Embed a map).</li>
      </ul>
    ),
  },
  {
    id: "lisensi",
    title: "8. Lisensi",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Kode tema berlisensi <b>GNU GPL v2</b> atau lebih baru, sama seperti WordPress.</li>
        <li>Satu pembelian = support dan update untuk <b>1 situs</b>. Agensi/freelancer boleh memasang untuk 1 klien per pembelian; untuk beberapa klien, beli <b>Lisensi Agency</b> (dijual terpisah).</li>
        <li>Font: SIL Open Font License. Foto demo: Unsplash License (boleh komersial), tetapi sebaiknya diganti dengan foto restoran sendiri. Detail di <Code>LISENSI.txt</Code>.</li>
      </ul>
    ),
  },
  {
    id: "support",
    title: "9. Support & update",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Support 6 bulan</b> sejak pembelian: bantuan pemasangan dan perbaikan bug tema lewat formulir kontak di bawah. Sertakan nomor order, alamat situs, langkah yang dilakukan, dan screenshot.</li>
        <li><b>Update gratis selamanya</b>, dikirim lewat platform tempat Anda membeli. Pasang dengan Upload Theme → pilih zip versi baru → <i>Replace current with uploaded</i>. Isi halaman Anda tidak ikut berubah.</li>
        <li>Kustomisasi di luar fitur tema bisa dipesan terpisah.</li>
      </ul>
    ),
  },
  {
    id: "penting",
    title: "Penting sebelum online",
    body: (
      <p>Nama &quot;Maison Ruelle&quot;, alamat, nomor telepon, chef, menu, dan harga di demo <b>semuanya fiktif</b>. Ganti dengan data usaha Anda sebelum situs dipublikasikan.</p>
    ),
  },
];

export default function RuelleDocsPage() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />

      <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8">
        <span className="inline-block rounded-full bg-accent-glow px-3 py-1 text-xs font-medium text-accent">
          Dokumentasi Tema WordPress
        </span>
        <h1 className="mt-4 font-heading text-4xl font-extrabold text-white sm:text-5xl">Ruelle</h1>
        <p className="mt-4 text-zinc-400">
          Tema WordPress untuk kafe, restoran, dan toko roti dengan nuansa elegan: menu dengan harga, lokasi, jamuan privat, dan reservasi lewat WhatsApp, dalam bahasa Inggris dan Indonesia. Versi 1.0.0. Panduan ini membawa situs Anda ke tampilan seperti demo dalam beberapa menit.
        </p>

        <nav aria-label="Daftar isi" className="mt-10 rounded-2xl border border-white/10 bg-surface p-5">
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Daftar isi</p>
          <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-zinc-300 transition hover:text-accent">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 space-y-12 leading-relaxed text-zinc-400">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="mb-4 font-heading text-2xl font-bold text-white">{s.title}</h2>
              {s.body}
            </section>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-accent/30 bg-accent-glow p-6">
          <h2 className="font-heading text-xl font-bold text-white">Butuh bantuan atau menemukan bug?</h2>
          <p className="mt-2 text-zinc-300">Isi formulir kontak dengan nomor order dan alamat situs Anda. Kami balas di hari kerja.</p>
          <Link
            href="/#contact"
            className="mt-4 inline-flex rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition hover:brightness-110"
          >
            Hubungi Red Lens
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
