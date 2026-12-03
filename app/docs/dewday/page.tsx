import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Dokumentasi Tema DEWDAY (Shopify)",
  description:
    "Panduan pemasangan dan pengaturan tema Shopify DEWDAY untuk toko beauty: upload tema, import produk, shade, filter, dan theme settings.",
  alternates: { canonical: "/docs/dewday" },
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
        <li><Code>dewday-theme.zip</Code>: file tema untuk di-upload ke Shopify. Jangan diekstrak.</li>
        <li><Code>products.csv</Code>: 16 produk demo (skincare, makeup, body, paket) lengkap dengan shade, harga promo, tag filter, dan link foto.</li>
        <li><Code>photos/</Code>: foto produk cadangan.</li>
      </ul>
    ),
  },
  {
    id: "pasang-tema",
    title: "1. Pasang tema",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>Shopify Admin → <b>Online Store → Themes</b> → <b>Add theme</b> → <b>Upload zip file</b> → pilih <Code>dewday-theme.zip</Code>.</li>
        <li>Klik <b>Customize</b> untuk melihat tampilan, lalu <b>Publish</b> kalau sudah siap.</li>
      </ol>
    ),
  },
  {
    id: "import-produk",
    title: "2. Import produk demo",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>Hapus produk contoh bawaan Shopify: Products → centang semua → <b>Delete products</b>.</li>
        <li>Products → <b>Import</b> → pilih <Code>products.csv</Code> → <b>Upload and preview</b> → <b>Import products</b>.</li>
        <li>Foto ikut otomatis. Setelah selesai, beranda tampil seperti demo: hero, kategori, Paling laris, Shade finder, Rutinitas 3 langkah, Bahan kunci, Ulasan, Newsletter.</li>
      </ol>
    ),
  },
  {
    id: "data-produk",
    title: "3. Cara tema membaca data produk",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Subjudul kartu</b> (mis. &quot;Serum Hidrasi dan Cerah&quot;): kolom <b>Product type</b>.</li>
        <li><b>Manfaat, Bahan kunci, Cara pakai, Ukuran</b>: di <b>Description</b>. Paragraf pertama = kalimat singkat, lalu judul <i>Heading 4</i> &quot;Manfaat&quot;, &quot;Bahan kunci&quot; (atau &quot;Isi paket&quot;), &quot;Cara pakai&quot;, &quot;Ukuran&quot;. Judul lain menjadi accordion tambahan.</li>
        <li><b>Kategori</b>: tag <Code>skincare</Code>, <Code>makeup</Code>, <Code>body</Code>, <Code>sets</Code>.</li>
        <li><b>Filter Solusi</b>: tag <Code>hydrate</Code>, <Code>brighten</Code>, <Code>protect</Code>, <Code>cleanse</Code>, <Code>glow</Code>, <Code>face</Code>, <Code>cheek</Code>, <Code>lip</Code>, <Code>scent</Code>. <b>Jenis kulit</b>: <Code>skin-dry</Code>, <Code>skin-oily</Code>, <Code>skin-combo</Code>, <Code>skin-sens</Code>, <Code>skin-all</Code>.</li>
        <li><b>Badge</b>: tag <Code>best-seller</Code> / <Code>new</Code>; badge Hemat % otomatis dari Compare-at price.</li>
        <li><b>Rating</b>: otomatis dari app ulasan, atau tag demo <Code>rating:4.8</Code> dan <Code>reviews:1240</Code>.</li>
        <li><b>Shade</b>: varian dengan opsi bernama <b>Shade</b> (atau Warna/Color). Warnanya diatur di Theme settings → Products → <b>Shade colours</b>.</li>
      </ul>
    ),
  },
  {
    id: "menu-koleksi",
    title: "4. Menu & koleksi",
    body: (
      <>
        <p>Menu Skincare, Makeup, Body, Paket, Cari Shade, dan Promo <b>langsung jalan</b> memakai tag, tanpa membuat koleksi. Matikan lewat Customize → Header kalau ingin memakai menu sendiri.</p>
        <p className="mt-3">Koleksi sungguhan (opsional): buat koleksi Automated dengan handle <Code>skincare</Code>, <Code>makeup</Code>, <Code>body</Code>, <Code>sets</Code> (kondisi Tag is equal to …) dan <Code>sale</Code> (Compare-at price is greater than 0). Paragraf pertama deskripsi koleksi tampil di bawah judul, sisanya di bagian &quot;Tentang koleksi&quot; bersama FAQ.</p>
      </>
    ),
  },
  {
    id: "customize",
    title: "5. Atur tampilan tanpa coding",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Theme settings</b>: Colors (termasuk palet pastel), Typography (font bawaan Fraunces + DM Sans atau font Shopify), Layout (produk per baris, bentuk foto, bentuk tombol), Cart (batas gratis ongkir), Products (rating, warna shade).</li>
        <li><b>Header</b>: logo gambar atau logo teks dua warna (&quot;dew&quot; + &quot;day&quot;).</li>
        <li><b>Beranda</b>: Hero, Trust strip, Category tiles, Product carousel, Shade finder, Routine steps, Key ingredients, Customer reviews, Newsletter.</li>
        <li><b>Halaman koleksi</b>: bulatan kategori, tile editorial per koleksi, FAQ. <b>Halaman produk</b>: perks dan ulasan per produk.</li>
        <li>Section umum di semua halaman: Rich text, Image with text, Custom Liquid, Apps.</li>
      </ul>
    ),
  },
  {
    id: "pembayaran",
    title: "6. Pembayaran, ongkir & promo",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Tema memakai keranjang dan <b>checkout resmi Shopify</b>. Pembayaran diatur di Settings → Payments (penyedia pihak ketiga, transfer bank manual, atau COD).</li>
        <li>Tarif gratis ongkir dibuat di Settings → Shipping and delivery; angka di bar keranjang diatur di Theme settings → Cart.</li>
        <li>Kode promo (mis. DEWDAY10) dibuat di <b>Discounts</b>. Kolom kode promo di keranjang langsung memakai diskon Shopify.</li>
      </ul>
    ),
  },
  {
    id: "wishlist",
    title: "7. Wishlist & bahasa",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Wishlist</b>: Online Store → Pages → Add page, judul &quot;Wishlist&quot;, handle <Code>wishlist</Code>, template <Code>page.wishlist</Code>.</li>
        <li><b>ID / EN</b>: tambahkan bahasa kedua di Settings → Languages; tombol bahasa muncul otomatis di header.</li>
      </ul>
    ),
  },
  {
    id: "penting",
    title: "Penting sebelum jualan",
    body: (
      <p>Klaim seperti &quot;vegan&quot;, &quot;cruelty-free&quot;, &quot;diuji dermatologis&quot;, &quot;SPF50&quot;, bahan, harga, serta ulasan dan nama pelanggan di tema dan CSV <b>hanya contoh demo</b>. Ganti dengan data produk sendiri dan pastikan sesuai izin BPOM.</p>
    ),
  },
];

export default function DewdayDocsPage() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />

      <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8">
        <span className="inline-block rounded-full bg-accent-glow px-3 py-1 text-xs font-medium text-accent">
          Dokumentasi Tema Shopify
        </span>
        <h1 className="mt-4 font-heading text-4xl font-extrabold text-white sm:text-5xl">DEWDAY</h1>
        <p className="mt-4 text-zinc-400">
          Tema toko skincare & makeup untuk Shopify (Online Store 2.0), lengkap dengan shade finder dan filter jenis kulit. Panduan ini membawa toko Anda ke tampilan seperti live demo dalam beberapa menit.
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
          <h2 className="font-heading text-xl font-bold text-white">Butuh bantuan?</h2>
          <p className="mt-2 text-zinc-300">Tim Red Lens siap membantu pemasangan dan kustomisasi tema.</p>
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
