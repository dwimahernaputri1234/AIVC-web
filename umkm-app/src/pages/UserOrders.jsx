import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'

export default function UserOrders() {
  const { user } = useAuth()
  const { menuItems, placeOrder, cancelOrder, getUserOrders } = useApp()
  const [cart, setCart] = useState({})
  const [showConfirm, setShowConfirm] = useState(false)

  const orders = getUserOrders(user?.username)

  const gurih = menuItems.filter((i) => i.category === 'Gurih')
  const manis = menuItems.filter((i) => i.category === 'Manis')

  const toggleCart = (item) => {
    setCart((prev) => {
      const next = { ...prev }
      if (next[item.id]) {
        delete next[item.id]
      } else {
        next[item.id] = { ...item, qty: 1 }
      }
      return next
    })
  }

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
      return
    }
    setCart((prev) => ({
      ...prev,
      [id]: { ...prev[id], qty },
    }))
  }

  const cartItems = Object.values(cart)
  const totalItems = cartItems.reduce((sum, i) => sum + i.qty, 0)

  const handleOrder = () => {
    const items = cartItems.map((i) => ({ name: i.name, qty: i.qty, price: i.price }))
    placeOrder(user.username, items, `Rp ${totalItems * 15}K`)
    setCart({})
    setShowConfirm(false)
  }

  const renderMenuGrid = (items) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item) => {
        const inCart = !!cart[item.id]
        return (
          <div
            key={item.id}
            className={`group cursor-pointer bg-white border-4 border-black rounded-md neubrutalist-shadow neubrutalist-hover transition-all p-4 space-y-4 flex flex-col ${inCart ? 'ring-4 ring-primary' : ''}`}
          >
            <div className="relative h-40 w-full rounded-md border-2 border-black overflow-hidden">
              <img
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                src={item.image}
              />
              {inCart && (
                <div className="absolute top-2 right-2 bg-primary text-white text-[12px] font-bold px-2 py-1 border-2 border-black rounded">
                  {cart[item.id].qty}x
                </div>
              )}
            </div>
            <div className="space-y-1 flex-1">
              <h4 className="text-[20px] leading-[1.3] font-extrabold">{item.name}</h4>
              <p className="text-[14px] leading-[1.4] font-medium text-on-surface-variant">
                {item.desc}
              </p>
              <p className="text-[20px] leading-[1.3] font-extrabold text-primary">
                {item.price}
              </p>
            </div>
            {inCart ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(item.id, (cart[item.id].qty || 1) - 1)}
                  className="w-10 h-10 border-2 border-black rounded-md neubrutalist-shadow-sm bg-surface-container text-[20px] font-bold cursor-pointer"
                >
                  -
                </button>
                <span className="flex-1 text-center text-[18px] font-extrabold">
                  {cart[item.id].qty}
                </span>
                <button
                  onClick={() => updateQty(item.id, (cart[item.id].qty || 1) + 1)}
                  className="w-10 h-10 border-2 border-black rounded-md neubrutalist-shadow-sm bg-primary-container text-[20px] font-bold cursor-pointer"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                onClick={() => toggleCart(item)}
                className="w-full bg-primary-container text-on-primary-container border-2 border-black neubrutalist-shadow-sm neubrutalist-hover neubrutalist-active py-2 rounded-md text-[14px] leading-[1.2] font-bold uppercase cursor-pointer"
              >
                + Pesan
              </button>
            )}
          </div>
        )
      })}
    </div>
  )

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[32px] md:text-[48px] leading-[1.1] font-extrabold">
            Pesan Cemilan
          </h1>
          <p className="text-[16px] leading-[1.6] font-medium text-on-surface-variant">
            Halo {user?.name}, pilih cemilan favorit kamu!
          </p>
        </div>
        {totalItems > 0 && (
          <button
            onClick={() => setShowConfirm(true)}
            className="bg-secondary text-white border-2 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active px-8 py-3 rounded-md text-[16px] leading-[1.6] font-bold uppercase cursor-pointer"
          >
            Pesan ({totalItems})
          </button>
        )}
      </div>

      {gurih.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-[24px] leading-[1.3] font-extrabold flex items-center gap-3">
            <span className="inline-block bg-primary-fixed text-on-primary-fixed px-4 py-1 rounded-full border-2 border-black text-[14px] leading-[1.2] font-bold">
              Gurih
            </span>
          </h3>
          {renderMenuGrid(gurih)}
        </div>
      )}

      {manis.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-[24px] leading-[1.3] font-extrabold flex items-center gap-3">
            <span className="inline-block bg-secondary-fixed text-on-secondary-fixed px-4 py-1 rounded-full border-2 border-black text-[14px] leading-[1.2] font-bold">
              Manis
            </span>
          </h3>
          {renderMenuGrid(manis)}
        </div>
      )}

      {/* Confirm Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">
          <div className="bg-white border-4 border-black rounded-md neubrutalist-shadow max-w-md w-full p-8 space-y-6">
            <h2 className="text-[24px] leading-[1.3] font-extrabold">Konfirmasi Pesanan</h2>
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between border-b-2 border-black pb-2">
                  <span className="font-bold">
                    {item.name} x{item.qty}
                  </span>
                  <span className="font-extrabold text-primary">{item.price}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-4">
              <button
                onClick={handleOrder}
                className="flex-1 bg-primary text-white border-2 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active py-3 rounded-md text-[16px] leading-[1.6] font-bold uppercase cursor-pointer"
              >
                Pesan Sekarang
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 bg-white text-on-surface border-2 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active py-3 rounded-md text-[16px] leading-[1.6] font-bold uppercase cursor-pointer"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order History */}
      {orders.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-[24px] leading-[1.3] font-extrabold">Riwayat Pesanan</h2>
          <div className="space-y-4">
            {orders.toReversed().map((order) => (
              <div
                key={order.id}
                className={`bg-white border-4 border-black rounded-md neubrutalist-shadow-sm p-6 space-y-3 ${
                  order.status === 'cancelled' ? 'opacity-60' : ''
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[14px] leading-[1.2] font-bold text-on-surface-variant">
                      {new Date(order.createdAt).toLocaleString('id-ID')}
                    </p>
                    <p className="text-[16px] leading-[1.6] font-medium">
                      {order.items.map((i) => `${i.name} x${i.qty}`).join(', ')}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block px-3 py-1 rounded-full border-2 border-black text-[12px] font-bold ${
                        order.status === 'pending'
                          ? 'bg-primary-fixed text-on-primary-fixed'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {order.status === 'pending' ? 'Diproses' : 'Dibatalkan'}
                    </span>
                  </div>
                </div>
                {order.status === 'pending' && (
                  <button
                    onClick={() => cancelOrder(order.id)}
                    className="bg-error-container text-on-error-container border-2 border-black neubrutalist-shadow-sm neubrutalist-hover px-4 py-2 rounded-md text-[14px] leading-[1.2] font-bold cursor-pointer"
                  >
                    Batalkan Pesanan
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
