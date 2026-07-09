export default function HowToOrder() {
  const steps = [
    {
      num: '1',
      bg: 'bg-primary-container text-on-primary-container',
      title: 'Pilih Cemilan',
      desc: 'Jelajahi berbagai pilihan cemilan premium kami di katalog.',
    },
    {
      num: '2',
      bg: 'bg-secondary-container text-white',
      title: 'Bayar Aman',
      desc: 'Proses transaksi yang cepat dan terenkripsi untuk keamanan Anda.',
    },
    {
      num: '3',
      bg: 'bg-tertiary-container text-on-tertiary-container',
      title: 'Nikmati Kelezatan',
      desc: 'Cemilan akan segera diantar ke pintu rumah Anda dalam sekejap.',
    },
  ]

  return (
    <section className="bg-surface-container border-4 border-black rounded-md neubrutalist-shadow p-8 md:p-12 space-y-12">
      <h2 className="text-[32px] md:text-[48px] leading-[1.1] font-extrabold text-center">
        Cara Pesan Mudah
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {steps.map((step) => (
          <div
            key={step.num}
            className="flex flex-col items-center text-center space-y-6"
          >
            <div
              className={`w-20 h-20 ${step.bg} border-4 border-black rounded-md neubrutalist-shadow-sm flex items-center justify-center text-[24px] leading-[1.3] font-extrabold`}
            >
              {step.num}
            </div>
            <div className="space-y-2">
              <h3 className="text-[24px] leading-[1.3] font-extrabold">
                {step.title}
              </h3>
              <p className="text-[16px] leading-[1.6] font-medium text-on-surface-variant">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
