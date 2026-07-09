import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

const DEFAULT_MENU = [
  {
    id: '1', category: 'Gurih', name: 'Dimsum Mentai',
    desc: 'Dimsum ayam udang dengan saus mentai pedas gurih.',
    price: 'Rp 18K', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
  },
  {
    id: '2', category: 'Gurih', name: 'Chicken Roll',
    desc: 'Gulungan ayam renyah dengan isian keju mozzarella.',
    price: 'Rp 15K', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80',
  },
  {
    id: '3', category: 'Gurih', name: 'Corndog',
    desc: 'Sosis goreng tepung dengan taburan gula pasir.',
    price: 'Rp 12K', image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&q=80',
  },
  {
    id: '4', category: 'Gurih', name: 'Kebab',
    desc: 'Kebab tortilla isi daging sapi, sayur, dan saus spesial.',
    price: 'Rp 20K', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&q=80',
  },
  {
    id: '5', category: 'Manis', name: 'Dessert Box',
    desc: 'Layered dessert dengan cream cheese dan topping buah.',
    price: 'Rp 25K', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80',
  },
  {
    id: '6', category: 'Manis', name: 'Salad Buah',
    desc: 'Aneka buah segar dengan saus yogurt dan granola.',
    price: 'Rp 15K', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
  },
  {
    id: '7', category: 'Manis', name: 'Donat',
    desc: 'Donat empuk dengan glaze cokelat dan topping meses.',
    price: 'Rp 10K', image: 'https://images.unsplash.com/photo-1709384357783-383201b15f62?w=400&q=80',
  },
  {
    id: '8', category: 'Manis', name: 'Martabak',
    desc: 'Martabak manis tebal dengan isian cokelat keju kacang.',
    price: 'Rp 22K', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
  },
]

export function AppProvider({ children }) {
  const [menuItems, setMenuItems] = useState([])
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const savedMenu = localStorage.getItem('gurihmanis_menu')
    setMenuItems(savedMenu ? JSON.parse(savedMenu) : DEFAULT_MENU)
    const savedOrders = localStorage.getItem('gurihmanis_orders')
    if (savedOrders) setOrders(JSON.parse(savedOrders))
  }, [])

  useEffect(() => {
    if (menuItems.length) localStorage.setItem('gurihmanis_menu', JSON.stringify(menuItems))
  }, [menuItems])

  useEffect(() => {
    localStorage.setItem('gurihmanis_orders', JSON.stringify(orders))
  }, [orders])

  const addMenuItem = (item) => {
    const newItem = { ...item, id: Date.now().toString() }
    setMenuItems((prev) => [...prev, newItem])
  }

  const updateMenuItem = (id, data) => {
    setMenuItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...data } : i)))
  }

  const deleteMenuItem = (id) => {
    setMenuItems((prev) => prev.filter((i) => i.id !== id))
  }

  const getMenuByCategory = () => {
    const gurih = menuItems.filter((i) => i.category === 'Gurih')
    const manis = menuItems.filter((i) => i.category === 'Manis')
    const result = []
    if (gurih.length) result.push({ category: 'Gurih', tagBg: 'bg-primary-fixed text-on-primary-fixed', items: gurih })
    if (manis.length) result.push({ category: 'Manis', tagBg: 'bg-secondary-fixed text-on-secondary-fixed', items: manis })
    return result
  }

  const placeOrder = (username, items, total) => {
    const order = {
      id: Date.now().toString(),
      username,
      items,
      total,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    setOrders((prev) => [...prev, order])
    return order
  }

  const cancelOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'cancelled' } : o))
    )
  }

  const getUserOrders = (username) => orders.filter((o) => o.username === username)
  const getAllOrders = () => orders

  return (
    <AppContext.Provider
      value={{
        menuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        getMenuByCategory,
        placeOrder,
        cancelOrder,
        getUserOrders,
        getAllOrders,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
