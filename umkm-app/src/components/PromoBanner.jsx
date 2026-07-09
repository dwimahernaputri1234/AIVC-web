export default function PromoBanner() {
  return (
    <section className="bg-secondary border-4 border-black rounded-md neubrutalist-shadow p-12 text-center text-white space-y-8">
      <div className="inline-block bg-white text-secondary px-6 py-3 border-2 border-black neubrutalist-shadow-sm text-[24px] leading-[1.3] font-extrabold">
        #JumatDiskon
      </div>
      <h2 className="text-[32px] md:text-[48px] leading-[1.1] font-extrabold">
        Setiap Jumat Diskon 20%!
      </h2>
      <p className="text-[18px] leading-[1.6] font-medium max-w-2xl mx-auto text-secondary-fixed">
        Nikmati potongan harga spesial setiap hari Jumat untuk semua menu
        pilihan. Cocok banget buat ngabuburit atau kumpul bareng teman!
      </p>
      <div className="flex flex-wrap justify-center gap-6">
        <div className="bg-white text-secondary border-2 border-black neubrutalist-shadow-sm px-8 py-4 rounded-md text-center">
          <div className="text-[14px] leading-[1.2] font-bold uppercase">Min. Pembelian</div>
          <div className="text-[24px] leading-[1.3] font-extrabold">Rp 30K</div>
        </div>
        <div className="bg-white text-secondary border-2 border-black neubrutalist-shadow-sm px-8 py-4 rounded-md text-center">
          <div className="text-[14px] leading-[1.2] font-bold uppercase">Berlaku</div>
          <div className="text-[24px] leading-[1.3] font-extrabold">Setiap Jumat</div>
        </div>
        <div className="bg-white text-secondary border-2 border-black neubrutalist-shadow-sm px-8 py-4 rounded-md text-center">
          <div className="text-[14px] leading-[1.2] font-bold uppercase">Kode</div>
          <div className="text-[24px] leading-[1.3] font-extrabold">JUMAT20</div>
        </div>
      </div>
      <button className="bg-white text-secondary border-4 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active px-12 py-6 rounded-md text-[24px] leading-[1.3] font-extrabold uppercase cursor-pointer">
        Pesan Sekarang
      </button>
    </section>
  )
}
