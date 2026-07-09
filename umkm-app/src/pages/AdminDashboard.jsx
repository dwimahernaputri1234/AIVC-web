import { useState } from 'react'
import { useApp } from '../context/AppContext'

const defaultForm = { name: '', category: 'Gurih', desc: '', price: '', image: '' }

export default function AdminDashboard() {
  const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem } = useApp()
  const [form, setForm] = useState(defaultForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.desc || !form.price) return
    if (editingId) {
      updateMenuItem(editingId, form)
    } else {
      addMenuItem(form)
    }
    setForm(defaultForm)
    setEditingId(null)
    setShowForm(false)
  }

  const handleEdit = (item) => {
    setForm({ name: item.name, category: item.category, desc: item.desc, price: item.price, image: item.image })
    setEditingId(item.id)
    setShowForm(true)
  }

  const handleCancel = () => {
    setForm(defaultForm)
    setEditingId(null)
    setShowForm(false)
  }

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[32px] md:text-[48px] leading-[1.1] font-extrabold">
            Dashboard Admin
          </h1>
          <p className="text-[16px] leading-[1.6] font-medium text-on-surface-variant">
            Kelola menu cemilan GurihManis
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-primary-container text-on-primary-container border-2 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active px-6 py-3 rounded-md text-[16px] leading-[1.6] font-bold uppercase cursor-pointer"
        >
          + Tambah Menu
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border-4 border-black rounded-md neubrutalist-shadow p-8 space-y-6"
        >
          <h2 className="text-[24px] leading-[1.3] font-extrabold">
            {editingId ? 'Edit Menu' : 'Tambah Menu Baru'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[14px] leading-[1.2] font-bold">Nama Menu</label>
              <input
                name="name" value={form.name} onChange={handleChange}
                className="w-full border-2 border-black rounded-md p-3 bg-background text-[16px] leading-[1.6] font-medium focus:bg-primary-container focus:outline-none neubrutalist-shadow-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[14px] leading-[1.2] font-bold">Kategori</label>
              <select
                name="category" value={form.category} onChange={handleChange}
                className="w-full border-2 border-black rounded-md p-3 bg-background text-[16px] leading-[1.6] font-medium focus:bg-primary-container focus:outline-none neubrutalist-shadow-sm"
              >
                <option value="Gurih">Gurih</option>
                <option value="Manis">Manis</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[14px] leading-[1.2] font-bold">Harga</label>
              <input
                name="price" value={form.price} onChange={handleChange}
                className="w-full border-2 border-black rounded-md p-3 bg-background text-[16px] leading-[1.6] font-medium focus:bg-primary-container focus:outline-none neubrutalist-shadow-sm"
                placeholder="Rp 20K"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[14px] leading-[1.2] font-bold">URL Gambar</label>
              <input
                name="image" value={form.image} onChange={handleChange}
                className="w-full border-2 border-black rounded-md p-3 bg-background text-[16px] leading-[1.6] font-medium focus:bg-primary-container focus:outline-none neubrutalist-shadow-sm"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[14px] leading-[1.2] font-bold">Deskripsi</label>
              <textarea
                name="desc" value={form.desc} onChange={handleChange}
                rows="2"
                className="w-full border-2 border-black rounded-md p-3 bg-background text-[16px] leading-[1.6] font-medium focus:bg-primary-container focus:outline-none neubrutalist-shadow-sm"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-primary text-white border-2 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active px-8 py-3 rounded-md text-[16px] leading-[1.6] font-bold uppercase cursor-pointer"
            >
              {editingId ? 'Simpan' : 'Tambah'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="bg-white text-on-surface border-2 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active px-8 py-3 rounded-md text-[16px] leading-[1.6] font-bold uppercase cursor-pointer"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      <div className="space-y-6">
        {['Gurih', 'Manis'].map((cat) => {
          const items = menuItems.filter((i) => i.category === cat)
          if (!items.length) return null
          return (
            <div key={cat} className="space-y-4">
              <h3 className="text-[24px] leading-[1.3] font-extrabold">{cat}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border-4 border-black rounded-md neubrutalist-shadow-sm p-4 space-y-3"
                  >
                    <div className="h-32 w-full rounded-md border-2 border-black overflow-hidden">
                      <img
                        alt={item.name}
                        className="w-full h-full object-cover"
                        src={item.image}
                      />
                    </div>
                    <div>
                      <h4 className="text-[18px] leading-[1.3] font-extrabold">{item.name}</h4>
                      <p className="text-[14px] leading-[1.4] font-medium text-on-surface-variant line-clamp-2">
                        {item.desc}
                      </p>
                      <p className="text-[18px] leading-[1.3] font-extrabold text-primary mt-1">
                        {item.price}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="flex-1 bg-primary-fixed text-on-primary-fixed border-2 border-black neubrutalist-shadow-sm neubrutalist-hover px-3 py-2 rounded-md text-[14px] leading-[1.2] font-bold cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteMenuItem(item.id)}
                        className="flex-1 bg-error-container text-on-error-container border-2 border-black neubrutalist-shadow-sm neubrutalist-hover px-3 py-2 rounded-md text-[14px] leading-[1.2] font-bold cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
