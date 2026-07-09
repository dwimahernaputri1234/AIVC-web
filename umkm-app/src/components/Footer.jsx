export default function Footer() {
  return (
    <footer className="w-full mt-auto border-t-4 border-black bg-surface-container-highest">
      <div className="flex flex-col md:flex-row justify-between items-center px-5 md:px-16 py-12 max-w-[1280px] mx-auto gap-6">
        <div className="space-y-4 text-center md:text-left">
          <div className="text-[24px] leading-[1.3] font-extrabold text-primary">
            GurihManis
          </div>
          <p className="text-[16px] leading-[1.6] font-medium text-on-surface-variant max-w-xs">
            Cemilan kekinian untuk melengkapi setiap momen spesial Anda. Diskon
            spesial setiap hari Jumat!
          </p>
          <p className="text-[14px] leading-[1.2] font-bold text-on-surface-variant">
            &copy; 2024 GurihManis Snack Co. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {['Kebijakan Privasi', 'Syarat & Ketentuan', 'Info Pengiriman', 'Hubungi Kami'].map(
            (item) => (
              <a
                key={item}
                href="#"
                className="text-on-surface-variant font-bold text-[14px] leading-[1.2] hover:text-secondary transition-colors underline decoration-2 underline-offset-4"
              >
                {item}
              </a>
            )
          )}
        </div>

        <div className="flex gap-4">
          <div className="w-10 h-10 border-2 border-black rounded-md flex items-center justify-center neubrutalist-shadow-sm bg-white cursor-pointer hover:bg-secondary hover:text-white transition-colors">
            <span className="material-symbols-outlined">share</span>
          </div>
          <div className="w-10 h-10 border-2 border-black rounded-md flex items-center justify-center neubrutalist-shadow-sm bg-white cursor-pointer hover:bg-secondary hover:text-white transition-colors">
            <span className="material-symbols-outlined">mail</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
