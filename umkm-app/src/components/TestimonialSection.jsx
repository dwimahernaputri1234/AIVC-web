export default function TestimonialSection() {
  return (
    <section className="bg-surface-container border-4 border-black rounded-md neubrutalist-shadow p-8 md:p-12 space-y-12">
      <h2 className="text-[32px] md:text-[48px] leading-[1.1] font-extrabold text-center">
        Apa Kata Pelanggan
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            name: 'Sarah A.',
            text: 'Dimsum mentainya enak banget! Diskon Jumat bikin makin hemat. Recomended!',
            rating: 5,
          },
          {
            name: 'Rizky H.',
            text: 'Martabak manisnya nendang, chicken roll juga juara. Bakal order lagi!',
            rating: 5,
          },
          {
            name: 'Dewi P.',
            text: 'Salad buah segar dan dessert boxnya cantik banget. Cocok buat hadiah.',
            rating: 4,
          },
        ].map((t) => (
          <div
            key={t.name}
            className="bg-white border-4 border-black rounded-md neubrutalist-shadow-sm p-6 space-y-4"
          >
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="material-symbols-outlined text-primary-fixed-dim">
                  {i < t.rating ? 'star' : 'star_border'}
                </span>
              ))}
            </div>
            <p className="text-[16px] leading-[1.6] font-medium text-on-surface-variant italic">
              &ldquo;{t.text}&rdquo;
            </p>
            <p className="text-[14px] leading-[1.2] font-bold text-on-surface">
              — {t.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
