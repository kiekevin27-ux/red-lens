import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Dokumentasi Tema BASIK (Shopify)",
  description:
    "Panduan pemasangan dan pengaturan tema Shopify BASIK: upload tema, import produk, menu, beranda, theme settings, dan section.",
  alternates: { canonical: "/docs/basik" },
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
        <li>
          <Code>basik-theme.zip</Code>: file tema yang di-upload ke Shopify. Jangan diekstrak.
        </li>
        <li>
          <Code>products.csv</Code>: 24 produk contoh lengkap dengan varian warna/ukuran, harga promo, tag, dan link foto.
        </li>
        <li>
          <Code>photos/</Code>: 72 foto model (1 per warna), <Code>photos-flat/</Code>: 72 foto produk flat-lay, dan <Code>hero-images/</Code>: gambar hero &amp; banner (sudah ikut di dalam tema).
        </li>
        <li>
          <Code>README.md</Code> (panduan offline), <Code>LISENSI.txt</Code>, <Code>CHANGELOG.md</Code>.
        </li>
      </ul>
    ),
  },
  {
    id: "pasang-tema",
    title: "1. Pasang tema",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Shopify Admin → <b>Online Store → Themes</b> → <b>Add theme</b> → <b>Upload zip file</b> → pilih <Code>basik-theme.zip</Code>.
        </li>
        <li>
          Klik <b>Customize</b> untuk melihat tampilan, lalu <b>Publish</b> kalau sudah siap.
        </li>
        <li>
          Tema sudah membawa beranda demo: hero slider 4 slide, deretan Belanja Sekarang, banner Koleksi Wanita &amp; Pria, banner Promo, deretan pilihan Wanita, banner kategori Atasan / Bawahan / Outer, dan Newsletter. Toko tidak tampil kosong.
        </li>
      </ol>
    ),
  },
  {
    id: "import-produk",
    title: "2. Import produk demo",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Hapus produk contoh bawaan Shopify (snowboard, gift card, dll.): Products → centang semua → <b>Delete products</b>.
        </li>
        <li>
          Products → <b>Import</b> → pilih <Code>products.csv</Code> → <b>Upload and preview</b> → <b>Import products</b>.
        </li>
        <li>
          Foto diunduh otomatis dari kolom <i>Image Src</i>. Kalau ada yang gagal, buka produknya lalu drag foto dari folder <Code>photos/</Code> (nomor file = urutan produk).
        </li>
      </ol>
    ),
  },
  {
    id: "menu",
    title: "3. Menu Wanita / Pria",
    body: (
      <>
        <p>
          Menu Wanita (Atasan, Bawahan, Outer, Dress), Pria (Atasan, Bawahan, Outer), Semua Produk, dan Sale <b>langsung muncul</b> tanpa perlu membuat menu atau koleksi. Link-nya memakai tag produk dari CSV.
        </p>
        <p className="mt-3">
          Ingin menu sendiri? Buat di <b>Online Store → Navigation → Main menu</b>. Item yang punya sub-item otomatis menjadi dropdown (desktop) dan akordeon (HP). Begitu menu Anda punya submenu, menu bawaan diganti. Menu bawaan bisa dimatikan di Customize → Header.
        </p>
      </>
    ),
  },
  {
    id: "koleksi",
    title: "4. Koleksi (opsional)",
    body: (
      <>
        <p>Buat di Products → Collections → Create collection → <b>Automated</b>:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <b>Wanita</b> / <b>Pria</b>: Tag is equal to <Code>wanita</Code> / <Code>pria</Code>
          </li>
          <li>
            <b>Atasan, Bawahan, Outer, Dress</b>: Tag <Code>atasan</Code> / <Code>bawahan</Code> / <Code>outer</Code> / <Code>dress</Code>
          </li>
          <li>
            <b>Sale</b>: Compare-at price is greater than 0
          </li>
          <li>
            <b>Pilihan</b> (untuk &quot;Pilihan Kami&quot;): Match any → Tag <Code>new</Code>, Tag <Code>best-seller</Code>, Compare-at price &gt; 0
          </li>
        </ul>
        <p className="mt-3">
          Kalau koleksi dengan nama yang sama ada, tombol dan menu otomatis membuka koleksi itu. Halaman koleksi memakai banner foto model sesuai nama koleksi, atau gambar koleksi kalau Anda memasangnya.
        </p>
      </>
    ),
  },
  {
    id: "beranda",
    title: "5. Atur beranda",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <b>Hero slider</b>: foto tampil utuh tanpa terpotong. Klik tiap Slide untuk mengganti gambar, teks, dan 2 link berpanah. Isi <i>Mobile image</i> (foto potret) kalau ingin teks di atas foto di HP. Atur <i>Text colour</i> dan <i>Text position</i>.
        </li>
        <li>
          <b>Header</b> transparan di atas hero beranda (desktop) lalu putih saat di-scroll; upload <i>Light logo</i> kalau logo Anda gelap.
        </li>
        <li>
          <b>Featured picks</b> (deretan geser atau grid + link &quot;Lihat semua&quot;) dan <b>Split banners</b> (1–3 banner per baris, bentuk potret atau lebar): ganti foto, judul, link, dan koleksinya di editor. Section <b>Customer reviews</b>, <b>FAQ</b>, dan <b>Features bar</b> tetap tersedia lewat <b>Add section</b>.
        </li>
        <li>
          <b>Halaman produk</b> tersusun dari blok: Badges, Title, Subtitle, Price, Rating, Buy buttons, Shipping notes, Description &amp; details, Collapsible tab, Text, Custom Liquid, dan Apps. Geser urutannya, sembunyikan, atau tambah blok di Customize → Products → Default product.
        </li>
        <li>
          <b>Isi berbeda per produk</b>: Material &amp; care, Size &amp; fit, Collapsible tab, Subtitle, dan Text bisa dihubungkan ke <b>metafield</b> (ikon <i>Connect dynamic source</i>). Buat metafield-nya dulu di Settings → Custom data → Products.
        </li>
        <li>
          <b>Buy it now</b> (dynamic checkout) tampil di bawah tombol Tambah ke Tas setelah metode pembayaran aktif. Matikan di setting section produk kalau tidak dipakai.
        </li>
        <li>
          <b>Pencarian</b> dan <b>halaman koleksi</b> punya filter dan sorting. Atur jenis filter di aplikasi gratis <b>Shopify Search &amp; Discovery</b>.
        </li>
      </ul>
    ),
  },
  {
    id: "theme-settings",
    title: "6. Theme settings (tanpa edit kode)",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Colors</b>: latar, teks, kotak foto, garis, sale, tombol utama &amp; sekunder, label &quot;Baru&quot;, mode gelap (default mati).</li>
        <li><b>Typography</b>: font heading &amp; body dari Shopify font library (default Archivo), huruf kapital judul, ukuran.</li>
        <li><b>Layout</b>: lebar halaman, produk per baris, bentuk foto produk (termasuk <i>Original</i>), radius tombol, radius kartu produk, navigasi bawah ala aplikasi di HP (default mati).</li>
        <li><b>Cart</b>: tipe keranjang (<i>Slide-out drawer</i> atau <i>Cart page</i>), batas gratis ongkir, catatan pesanan. <b>Products</b>: swatch, panduan ukuran, rating.</li>
        <li><b>Branding</b>: logo, tinggi logo, favicon, gambar share.</li>
      </ul>
    ),
  },
  {
    id: "sections",
    title: "7. Section di semua halaman",
    body: (
      <>
        <p>
          BASIK adalah tema Online Store 2.0: section bisa ditambah, dihapus, dan digeser di <b>semua halaman</b> (beranda, produk, koleksi, blog, artikel, pencarian, keranjang, kontak, 404) lewat Customize → <b>Add section</b>.
        </p>
        <p className="mt-3">
          Section tersedia: Hero slider, Featured picks, Split banners, Category tiles, Collection list, Image with text, Rich text, Features bar, Customer reviews, FAQ, Newsletter, Campaign banner, Contact form, Custom Liquid, dan Apps.
        </p>
        <p className="mt-3">
          <b>Foto tidak terpotong</b>: section bergambar memakai bentuk foto asli secara default. Untuk bentuk tetap, atur <b>focal point</b> foto.
        </p>
      </>
    ),
  },
  {
    id: "halaman-khusus",
    title: "8. Wishlist & halaman campaign",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <b>Wishlist</b>: Online Store → Pages → Add page, judul &quot;Wishlist&quot;, handle <Code>wishlist</Code>, template <Code>page.wishlist</Code>.
        </li>
        <li>
          <b>Campaign</b> (misalnya &quot;12.12 Sale&quot;): Add page dengan template <Code>page.campaign</Code>, lalu atur judul, tanggal countdown, gambar, dan koleksi di Customize.
        </li>
      </ul>
    ),
  },
  {
    id: "bahasa",
    title: "9. Bahasa Indonesia / English",
    body: (
      <p>
        Tema sudah berisi terjemahan Indonesia dan English. Atur bahasa utama di Settings → Languages, lalu tambahkan bahasa kedua supaya tombol ID/EN muncul di header.
      </p>
    ),
  },
  {
    id: "faq",
    title: "10. Masalah umum",
    body: (
      <div className="space-y-4">
        <div>
          <p className="font-medium text-white">Semua produk tertulis &quot;Sold out&quot;?</p>
          <p>Matikan <i>Track quantity</i> di Products atau isi stok. <Code>products.csv</Code> versi 2.0 sudah tanpa pelacakan stok.</p>
        </div>
        <div>
          <p className="font-medium text-white">Setelah upload tema, produk yang tampil malah snowboard/gift card?</p>
          <p>Itu produk contoh bawaan Shopify. Tema tidak membawa produk; hapus produk contoh lalu import <Code>products.csv</Code>.</p>
        </div>
        <div>
          <p className="font-medium text-white">Mata uang tampil $?</p>
          <p>Settings → Store details → Store currency → Rupiah (IDR).</p>
        </div>
        <div>
          <p className="font-medium text-white">Tombol atau menu membuka semua produk, bukan kategori tertentu?</p>
          <p>Produk belum punya tag yang sesuai dan koleksinya belum dibuat. Import ulang CSV atau buat koleksinya (langkah 4).</p>
        </div>
        <div>
          <p className="font-medium text-white">Bagaimana backup tema?</p>
          <p>Online Store → Themes → ⋯ → <b>Download theme file</b>, atau <b>Duplicate</b> sebelum mengubah banyak hal.</p>
        </div>
      </div>
    ),
  },
  {
    id: "lisensi",
    title: "11. Lisensi",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Lisensi Standar</b>: 1 pembelian = 1 toko Shopify. Agensi/freelancer boleh memasang untuk 1 klien per lisensi.</li>
        <li><b>Lisensi Agency/Extended</b> (dijual terpisah) untuk beberapa toko klien.</li>
        <li>Dilarang menjual ulang, membagikan, atau mendistribusikan file tema. Ketentuan lengkap di <Code>LISENSI.txt</Code>.</li>
      </ul>
    ),
  },
  {
    id: "support",
    title: "12. Support & update",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li><b>Support 6 bulan</b> sejak pembelian lewat formulir kontak di bawah. Sertakan nomor order, alamat toko (<Code>nama-toko.myshopify.com</Code>), langkah yang dilakukan, dan screenshot.</li>
        <li><b>Update gratis selamanya</b>, dikirim lewat platform tempat Anda membeli. Pasang dengan upload zip versi baru sebagai tema baru, lalu Publish.</li>
        <li>Kustomisasi di luar fitur tema bisa dipesan terpisah.</li>
      </ul>
    ),
  },
];

export default function BasikDocsPage() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />

      <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8">
        <span className="inline-block rounded-full bg-accent-glow px-3 py-1 text-xs font-medium text-accent">
          Dokumentasi Tema Shopify
        </span>
        <h1 className="mt-4 font-heading text-4xl font-extrabold text-white sm:text-5xl">BASIK</h1>
        <p className="mt-4 text-zinc-400">
          Tema fashion casual untuk Shopify (Online Store 2.0) bergaya workwear editorial: header transparan, mega menu, foto tanpa terpotong. Versi 2.1.0. Panduan ini membawa toko Anda ke tampilan seperti live demo dalam beberapa menit.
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
