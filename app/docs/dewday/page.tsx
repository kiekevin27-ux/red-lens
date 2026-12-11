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
        <li><Code>README.md</Code> (panduan offline), <Code>LISENSI.txt</Code>, <Code>CHANGELOG.md</Code>.</li>
      </ul>
    ),
  },
  {
    id: "pasang-tema",
    title: "1. Pasang tema",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>Shopify Admin → <b>Online Store → Themes</b> → <b>Add theme</b> → <b>Upload zip file</b> → pilih <Code>dewday-theme.zip</Code>.</li>
        <li>Klik <b>Customize</b> untuk melihat tampilan, lalu <b>Publish</b> kalau sudah siap. Tema lama tetap tersimpan di Theme library.</li>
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
        <li>Foto ikut otomatis. Setelah selesai, beranda tampil seperti demo: hero, favorit, product spotlight, promo cards, shade finder, perks, ulasan, FAQ, galeri sosial.</li>
      </ol>
    ),
  },
  {
    id: "menu-koleksi",
    title: "3. Menu, mega menu & koleksi",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Menu bawaan (Belanja dengan mega menu, Cari Shade, Promo) <b>langsung jalan</b> memakai tag produk.</li>
        <li>Menu sendiri: Online Store → <b>Navigation</b> → edit Main menu, lalu Customize → Header → matikan <i>Use the built-in DEWDAY menu</i>. Item yang punya <b>sub-item</b> otomatis menjadi mega menu; foto promonya diatur di Header → <i>Mega menu promo card</i>.</li>
        <li>Koleksi sungguhan (opsional): koleksi Automated dengan handle <Code>skincare</Code>, <Code>makeup</Code>, <Code>body</Code>, <Code>sets</Code> (Tag is equal to …) dan <Code>sale</Code> (Compare-at price is greater than 0).</li>
        <li>Filter bawaan memakai tag. Kalau app <b>Search &amp; Discovery</b> dipasang, tema otomatis memakai filter Shopify; urutkan (sort) selalu tersedia.</li>
      </ul>
    ),
  },
  {
    id: "data-produk",
    title: "4. Data produk & metafield",
    body: (
      <>
        <ul className="list-disc space-y-2 pl-5">
          <li><b>Subjudul kartu</b>: kolom <b>Product type</b>.</li>
          <li><b>Manfaat, Bahan kunci, Cara pakai, Ukuran</b>: di <b>Description</b> dengan judul <i>Heading 4</i> &quot;Manfaat&quot;, &quot;Bahan kunci&quot;, &quot;Cara pakai&quot;, &quot;Ukuran&quot;.</li>
          <li><b>Kategori</b>: tag <Code>skincare</Code>, <Code>makeup</Code>, <Code>body</Code>, <Code>sets</Code>. <b>Solusi</b>: <Code>hydrate</Code>, <Code>brighten</Code>, <Code>protect</Code>, <Code>cleanse</Code>, <Code>glow</Code>, <Code>face</Code>, <Code>cheek</Code>, <Code>lip</Code>, <Code>scent</Code>. <b>Jenis kulit</b>: <Code>skin-dry</Code>, <Code>skin-oily</Code>, <Code>skin-combo</Code>, <Code>skin-sens</Code>, <Code>skin-all</Code>.</li>
          <li><b>Badge</b>: tag <Code>best-seller</Code> / <Code>new</Code>; badge Hemat % dan Habis otomatis.</li>
          <li><b>Rating</b>: otomatis dari app ulasan, atau tag demo <Code>rating:4.8</Code> dan <Code>reviews:1240</Code>.</li>
          <li><b>Shade</b>: varian dengan opsi <b>Shade</b> (atau Warna/Color); kode warnanya di Theme settings → Products → <b>Shade colours</b>.</li>
        </ul>
        <p className="mt-4"><b>Isi berbeda per produk (dynamic source)</b>: buat definisi di Settings → Custom data → Products (mis. Cara pakai, Bahan, Panduan ukuran, Tekstur), isi di tiap produk, lalu di Customize klik ikon <i>Connect dynamic source</i> di blok <b>Description accordions</b>, <b>Collapsible tab</b>, <b>Product highlights</b>, atau <b>Results</b>.</p>
      </>
    ),
  },
  {
    id: "customize",
    title: "5. Section & tampilan (Customize)",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Semua halaman memakai template JSON Online Store 2.0: section bisa ditambah, dihapus, disembunyikan, dan digeser di beranda, produk, koleksi, blog, artikel, pencarian, halaman, dan 404.</li>
        <li><b>Section</b>: Hero (foto/video), Product carousel, Product spotlight, Promo cards, Perks accordion, Customer reviews, FAQ, Social gallery, Shade finder, Category tiles, Routine, Key ingredients, Trust strip, Newsletter, Rich text, Image with text, Custom Liquid, Apps. Khusus produk: Product highlights, Results, ulasan, rekomendasi.</li>
        <li><b>Foto tidak terpotong</b>: setiap section bergambar punya <b>Image shape</b> dengan default <i>Original (no cropping)</i>. Untuk bentuk tetap, atur <b>focal point</b> foto. Hero punya pilihan tinggi <i>Fit the image</i>, Full screen, Large, Medium.</li>
      </ul>
    ),
  },
  {
    id: "theme-settings",
    title: "6. Theme settings",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Colors</b>: latar, teks, border, promo, palet pastel, tombol utama &amp; sekunder, badge.</li>
        <li><b>Typography</b>: font heading &amp; body dari font library Shopify (default Jost), ukuran heading dan teks.</li>
        <li><b>Layout</b>: lebar halaman, produk per baris, bentuk foto produk, bentuk tombol, radius sudut.</li>
        <li><b>Cart</b>: tipe keranjang (<i>Slide-out drawer</i> atau <i>Cart page</i>) dan batas gratis ongkir.</li>
        <li><b>Branding</b>: logo, tinggi logo, favicon, gambar share. <b>Social media</b>: Instagram, TikTok, YouTube, WhatsApp.</li>
      </ul>
    ),
  },
  {
    id: "pembayaran",
    title: "7. Pembayaran, ongkir & promo",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Tema memakai keranjang dan <b>checkout resmi Shopify</b>. Pembayaran diatur di Settings → Payments.</li>
        <li>Tarif gratis ongkir dibuat di Settings → Shipping and delivery; angka di bar keranjang diatur di Theme settings → Cart.</li>
        <li>Kode promo dibuat di <b>Discounts</b>. Tombol <b>Buy it now</b> diatur di blok Buy buttons halaman produk.</li>
      </ul>
    ),
  },
  {
    id: "wishlist",
    title: "8. Bahasa & wishlist",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>ID / EN</b>: atur bahasa utama di Settings → Languages. Teks bawaan bisa diubah di Themes → ⋯ → <b>Edit default theme content</b>.</li>
        <li><b>Wishlist</b>: Online Store → Pages → Add page, judul &quot;Wishlist&quot;, handle <Code>wishlist</Code>, template <Code>page.wishlist</Code>.</li>
      </ul>
    ),
  },
  {
    id: "masalah-umum",
    title: "9. Masalah umum",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Semua produk &quot;Habis&quot;</b>: matikan <i>Track quantity</i> atau isi stok di Products.</li>
        <li><b>Foto produk tidak muncul</b>: upload manual dari folder <Code>photos/</Code>.</li>
        <li><b>Menu mengarah ke halaman kosong</b>: beri produk tag kategori atau buat koleksi dengan handle yang sama.</li>
        <li><b>Warna shade abu-abu</b>: tambahkan <Code>Nama shade: #kode</Code> di Shade colours; nama harus sama persis dengan varian.</li>
        <li><b>Teks masih bahasa Inggris</b>: jadikan Bahasa Indonesia sebagai bahasa default di Settings → Languages.</li>
      </ul>
    ),
  },
  {
    id: "lisensi",
    title: "10. Lisensi",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Lisensi Standar</b>: 1 pembelian = 1 toko Shopify. Agensi/freelancer boleh memasang untuk 1 klien per lisensi.</li>
        <li><b>Lisensi Agency/Extended</b> (dijual terpisah) untuk beberapa toko klien.</li>
        <li>Dilarang menjual ulang, membagikan, atau mendistribusikan file tema dalam bentuk apa pun. Ketentuan lengkap ada di <Code>LISENSI.txt</Code>.</li>
      </ul>
    ),
  },
  {
    id: "support",
    title: "11. Support & update",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Support 6 bulan</b> sejak pembelian: bantuan pemasangan dan perbaikan bug tema, lewat formulir kontak di bawah. Sertakan nomor order, alamat toko (<Code>nama-toko.myshopify.com</Code>), langkah yang dilakukan, dan screenshot.</li>
        <li><b>Update gratis selamanya</b>, dikirim lewat platform tempat Anda membeli. Pasang dengan upload zip versi baru sebagai tema baru, lalu Publish.</li>
        <li>Kustomisasi di luar fitur tema bisa dipesan terpisah.</li>
      </ul>
    ),
  },
  {
    id: "penting",
    title: "Penting sebelum jualan",
    body: (
      <p>Klaim seperti &quot;vegan&quot;, &quot;cruelty-free&quot;, &quot;diuji dermatologis&quot;, &quot;SPF50&quot;, bahan, angka hasil uji, harga, serta ulasan dan nama pelanggan di tema dan CSV <b>hanya contoh demo</b>. Ganti dengan data produk sendiri dan pastikan sesuai izin BPOM.</p>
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
          Tema toko skincare & makeup untuk Shopify (Online Store 2.0) bergaya editorial, lengkap dengan mega menu, shade finder, dan filter jenis kulit. Versi 2.0.0. Panduan ini membawa toko Anda ke tampilan seperti live demo dalam beberapa menit.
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
          <p className="mt-2 text-zinc-300">Isi formulir kontak dengan nomor order dan alamat toko Anda. Kami balas di hari kerja.</p>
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
