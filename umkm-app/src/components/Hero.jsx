export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row gap-6 items-center">
      <div className="flex-1 space-y-8">
        <div className="inline-block bg-secondary text-white border-2 border-black neubrutalist-shadow-sm px-4 py-2 text-[14px] leading-[1.2] font-bold uppercase">
          Diskon Spesial Setiap Jumat!
        </div>

        <h1 className="text-[32px] md:text-[64px] leading-[1.1] font-extrabold tracking-[-0.02em]">
          Manjakan Lidah dengan{' '}
          <span className="text-primary italic">Gurih</span> &{' '}
          <span className="text-secondary">Manis</span>
        </h1>

        <p className="text-[18px] leading-[1.6] font-medium text-on-surface-variant max-w-xl">
          Cemilan kekinian dengan cita rasa premium. Dari dimsum mentai hingga
          martabak manis, semua ada di sini. Diskon 20% setiap hari Jumat!
        </p>

        <div className="flex flex-wrap gap-4">
          <button className="bg-primary-container text-on-primary-container border-2 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active px-8 py-4 rounded-md text-[24px] leading-[1.3] font-extrabold cursor-pointer">
            Pesan Sekarang
          </button>
          <button className="bg-white text-on-surface border-2 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active px-8 py-4 rounded-md text-[24px] leading-[1.3] font-extrabold cursor-pointer">
            Lihat Menu
          </button>
        </div>
      </div>

      <div className="flex-1 w-full">
        <div className="relative w-full aspect-[1.79] rounded-md border-4 border-black neubrutalist-shadow overflow-hidden">
          <img
            alt="GurihManis Collection"
            className="w-full h-full object-cover"
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80"
          />
          <div className="absolute top-4 left-4 bg-secondary text-white px-4 py-2 border-2 border-black neubrutalist-shadow-sm text-[14px] leading-[1.2] font-bold">
            BEST SELLER
          </div>
        </div>
      </div>
    </section>
  )
}
