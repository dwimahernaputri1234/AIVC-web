import { useApp } from '../context/AppContext'

export default function MenuSection() {
  const { menuItems } = useApp()

  const gurih = menuItems.filter((i) => i.category === 'Gurih')
  const manis = menuItems.filter((i) => i.category === 'Manis')

  const allTags = menuItems.map((i) => i.name)

  const renderGrid = (items, tagBg) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item) => (
        <div
          key={item.id}
          className="group cursor-pointer bg-white border-4 border-black rounded-md neubrutalist-shadow neubrutalist-hover transition-all p-4 space-y-4 flex flex-col"
        >
          <div className="relative h-52 w-full rounded-md border-2 border-black overflow-hidden">
            <img
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              src={item.image}
            />
          </div>
          <div className="space-y-2">
            <h4 className="text-[24px] leading-[1.3] font-extrabold">{item.name}</h4>
            <p className="text-[16px] leading-[1.6] font-medium text-on-surface-variant">
              {item.desc}
            </p>
          </div>
          <div className="mt-auto pt-4 flex items-center justify-between">
            <span className="text-[24px] leading-[1.3] font-extrabold text-primary">
              {item.price}
            </span>
            <span className="material-symbols-outlined text-primary">
              add_circle
            </span>
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <section className="space-y-16">
      <div className="text-center space-y-4">
        <h2 className="text-[32px] md:text-[48px] leading-[1.1] font-extrabold">
          Menu Andalan Kami
        </h2>
        <p className="text-[16px] leading-[1.6] font-medium max-w-2xl mx-auto text-on-surface-variant">
          Dari yang gurih hingga manis, semua siap memanjakan lidah Anda.
        </p>
        {allTags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3">
            {allTags.map((tag) => (
              <span
                key={tag}
                className="bg-surface-container text-on-surface font-bold text-[14px] leading-[1.2] px-4 py-2 rounded-full border-2 border-black"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {gurih.length > 0 && (
        <div className="space-y-8">
          <h3 className="text-[24px] leading-[1.3] font-extrabold flex items-center gap-3">
            <span className="inline-block bg-primary-fixed text-on-primary-fixed px-4 py-1 rounded-full border-2 border-black text-[14px] leading-[1.2] font-bold">
              Gurih
            </span>
          </h3>
          {renderGrid(gurih)}
        </div>
      )}

      {manis.length > 0 && (
        <div className="space-y-8">
          <h3 className="text-[24px] leading-[1.3] font-extrabold flex items-center gap-3">
            <span className="inline-block bg-secondary-fixed text-on-secondary-fixed px-4 py-1 rounded-full border-2 border-black text-[14px] leading-[1.2] font-bold">
              Manis
            </span>
          </h3>
          {renderGrid(manis)}
        </div>
      )}

      <div className="text-center">
        <button className="bg-primary text-white border-4 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active px-12 py-6 rounded-md text-[24px] leading-[1.3] font-extrabold uppercase cursor-pointer">
          Lihat Semua Menu
        </button>
      </div>
    </section>
  )
}
