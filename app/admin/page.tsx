'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { defaultArticles } from '@/data/articles'
import type { Article } from '@/lib/types'
import Navbar from '@/components/Navbar'

const ADMIN_USER = 'admin'
const ADMIN_PASS = 'hakeemx2025'

const emptyForm = { title: '', category: '', emoji: '📄', readTime: '5 min', summary: '', content: '', author: '' }

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [creds, setCreds] = useState({ user: '', pass: '' })
  const [loginError, setLoginError] = useState(false)
  const [articles, setArticles] = useState<Article[]>(defaultArticles)
  const [view, setView] = useState<'list' | 'form'>('list')
  const [editId, setEditId] = useState<number | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      const stored = localStorage.getItem('hakeemx_articles')
      if (stored) setArticles(JSON.parse(stored))
    } catch {}
  }, [])

  function save(list: Article[]) {
    setArticles(list)
    localStorage.setItem('hakeemx_articles', JSON.stringify(list))
  }

  function showToast(msg: string) {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  function doLogin(e: React.FormEvent) {
    e.preventDefault()
    if (creds.user === ADMIN_USER && creds.pass === ADMIN_PASS) {
      setLoggedIn(true)
      setLoginError(false)
    } else {
      setLoginError(true)
    }
  }

  function openNew() {
    setForm(emptyForm)
    setEditId(null)
    setView('form')
  }

  function openEdit(a: Article) {
    setForm({ title: a.title, category: a.category, emoji: a.emoji, readTime: a.readTime, summary: a.summary, content: a.content, author: a.author })
    setEditId(a.id)
    setView('form')
  }

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function submitForm(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title || !form.category || !form.summary || !form.content) {
      showToast('Please fill in all required fields.')
      return
    }
    const now = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
    if (editId !== null) {
      const updated = articles.map((a) =>
        a.id === editId ? { ...a, ...form, gradient: a.gradient } : a
      )
      save(updated)
      showToast('Article updated.')
    } else {
      const newArticle: Article = {
        id: Date.now(),
        ...form,
        gradient: 'from-blue-600 to-indigo-700',
        date: now,
      }
      save([newArticle, ...articles])
      showToast('Article published.')
    }
    setView('list')
  }

  function confirmDelete() {
    if (deleteTarget === null) return
    save(articles.filter((a) => a.id !== deleteTarget))
    setDeleteTarget(null)
    showToast('Article deleted.')
  }

  const cats = new Set(articles.map((a) => a.category))

  if (!loggedIn) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen flex items-center justify-center px-6 pt-20 bg-[#f8fafb]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-sm bg-white rounded-2xl border border-gray-100 shadow-md p-8"
          >
            <div className="text-center mb-6">
              <div className="text-4xl mb-3">🔐</div>
              <h2 className="text-xl font-bold text-[#0C0C0C]" style={{ fontFamily: '"Playfair Display", serif' }}>
                Admin Login
              </h2>
              <p className="text-xs text-gray-400 mt-1">HakeemX Content Management</p>
            </div>
            <form onSubmit={doLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Username</label>
                <input
                  type="text"
                  placeholder="admin"
                  value={creds.user}
                  onChange={(e) => setCreds({ ...creds, user: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:outline-none focus:border-[#1168ED]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={creds.pass}
                  onChange={(e) => setCreds({ ...creds, pass: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:outline-none focus:border-[#1168ED]"
                />
              </div>
              {loginError && (
                <p className="text-red-500 text-xs">Incorrect credentials. Try admin / hakeemx2025</p>
              )}
              <button
                type="submit"
                className="w-full bg-[#1168ED] hover:bg-[#0d50c4] text-white font-semibold py-2.5 rounded-xl transition-colors"
              >
                Sign In
              </button>
              <p className="text-center text-xs text-gray-400">Default: admin / hakeemx2025</p>
            </form>
          </motion.div>
        </main>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#f8fafb] pt-20">
        <div className="flex min-h-[calc(100vh-64px)]">
          {/* Sidebar */}
          <aside className="hidden md:block w-56 bg-gradient-to-b from-[#0C0C0C] to-[#0d2236] text-white p-5 flex-shrink-0">
            <div className="flex items-center gap-2.5 mb-8">
              <div className="w-8 h-8 rounded-lg bg-[#1168ED] flex items-center justify-center text-sm font-bold">H</div>
              <div>
                <div className="text-sm font-semibold">HakeemX</div>
                <div className="text-[0.7rem] text-[#7a90ba]">Admin Panel</div>
              </div>
            </div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-[#7a90ba] mb-3">Content</p>
            {[
              { icon: '📄', label: 'Articles', action: () => setView('list') },
              { icon: '✏️', label: 'New Article', action: openNew },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm text-[#b0b8c8] hover:bg-white/10 hover:text-white transition-colors mb-1"
              >
                {item.icon} {item.label}
              </button>
            ))}
            <div className="mt-6">
              <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-[#7a90ba] mb-3">Account</p>
              <button
                onClick={() => setLoggedIn(false)}
                className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm text-[#b0b8c8] hover:bg-white/10 hover:text-white transition-colors"
              >
                🚪 Sign Out
              </button>
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1 p-6 overflow-auto">
            {view === 'list' ? (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-[#0C0C0C]" style={{ fontFamily: '"Playfair Display", serif' }}>Articles</h2>
                  <button onClick={openNew} className="bg-[#1168ED] text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-[#0d50c4] transition-colors">
                    + New Article
                  </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { num: articles.length, label: 'Total Articles' },
                    { num: cats.size, label: 'Categories' },
                    { num: '✓', label: 'All Published' },
                  ].map((s) => (
                    <div key={s.label} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                      <div className="text-2xl font-bold text-[#1168ED]">{s.num}</div>
                      <div className="text-xs text-gray-400 mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Table */}
                <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50">
                        {['Title', 'Category', 'Date', 'Read Time', 'Actions'].map((h) => (
                          <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {articles.map((a) => (
                        <tr key={a.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                          <td className="px-4 py-3.5 font-medium text-[#0C0C0C]">{a.emoji} {a.title}</td>
                          <td className="px-4 py-3.5">
                            <span className="text-xs bg-[#e8f0fd] text-[#1168ED] font-semibold px-2.5 py-1 rounded-full">{a.category}</span>
                          </td>
                          <td className="px-4 py-3.5 text-gray-400">{a.date}</td>
                          <td className="px-4 py-3.5 text-gray-400">{a.readTime}</td>
                          <td className="px-4 py-3.5">
                            <button onClick={() => openEdit(a)} className="text-xs bg-[#e8f0fd] text-[#0d50c4] font-medium px-3 py-1.5 rounded-lg hover:bg-[#1168ED] hover:text-white transition-colors mr-2">
                              Edit
                            </button>
                            <button onClick={() => setDeleteTarget(a.id)} className="text-xs bg-red-50 text-red-500 font-medium px-3 py-1.5 rounded-lg hover:bg-red-500 hover:text-white transition-colors">
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-[#0C0C0C]" style={{ fontFamily: '"Playfair Display", serif' }}>
                    {editId !== null ? 'Edit Article' : 'New Article'}
                  </h2>
                </div>
                <form onSubmit={submitForm} className="bg-white border border-gray-100 rounded-2xl p-7 shadow-sm max-w-2xl space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Article Title *', name: 'title', placeholder: 'e.g. Understanding Migraine Triggers' },
                      { label: 'Category *', name: 'category', placeholder: 'e.g. Neurology' },
                    ].map((f) => (
                      <div key={f.name}>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">{f.label}</label>
                        <input type="text" name={f.name} placeholder={f.placeholder} value={(form as Record<string, string>)[f.name]} onChange={handleFormChange}
                          className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:outline-none focus:border-[#1168ED]" />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Emoji Icon', name: 'emoji', placeholder: '🧠' },
                      { label: 'Read Time', name: 'readTime', placeholder: '5 min' },
                    ].map((f) => (
                      <div key={f.name}>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">{f.label}</label>
                        <input type="text" name={f.name} placeholder={f.placeholder} value={(form as Record<string, string>)[f.name]} onChange={handleFormChange}
                          className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:outline-none focus:border-[#1168ED]" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Short Summary *</label>
                    <textarea name="summary" rows={2} placeholder="Brief description of the article..." value={form.summary} onChange={handleFormChange}
                      className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:outline-none focus:border-[#1168ED] resize-y" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Full Article Content * (HTML: &lt;h2&gt;, &lt;p&gt;, &lt;ul&gt;, &lt;li&gt;)</label>
                    <textarea name="content" rows={10} placeholder="<h2>Introduction</h2>&#10;<p>Your article content here...</p>" value={form.content} onChange={handleFormChange}
                      className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:outline-none focus:border-[#1168ED] resize-y font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Author Name</label>
                    <input type="text" name="author" placeholder="Dr. Ali Khan" value={form.author} onChange={handleFormChange}
                      className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:outline-none focus:border-[#1168ED]" />
                  </div>
                  <div className="flex gap-3 justify-end pt-2">
                    <button type="button" onClick={() => setView('list')} className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                      Cancel
                    </button>
                    <button type="submit" className="px-5 py-2.5 bg-[#1168ED] text-white rounded-xl text-sm font-semibold hover:bg-[#0d50c4] transition-colors">
                      Save Article
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </main>

      {/* Delete confirm modal */}
      {deleteTarget !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-6">
          <div className="bg-white rounded-2xl p-7 max-w-sm w-full shadow-2xl">
            <h3 className="font-bold text-[#0C0C0C] text-lg mb-2" style={{ fontFamily: '"Playfair Display", serif' }}>Delete Article?</h3>
            <p className="text-gray-400 text-sm mb-6">This action cannot be undone.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setDeleteTarget(null)} className="px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 bg-[#0C0C0C] text-white text-sm px-5 py-3 rounded-xl shadow-lg z-50 animate-fade-up">
          {toast}
        </div>
      )}
    </>
  )
}
