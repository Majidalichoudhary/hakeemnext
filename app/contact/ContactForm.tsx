'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ fname: '', lname: '', email: '', subject: 'General Inquiry', message: '' })
  const [error, setError] = useState('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.fname || !form.email || !form.message) {
      setError('Please fill in all required fields.')
      return
    }
    setError('')
    setSent(true)
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 px-6 min-h-screen bg-[#f8fafb]" id="main-content">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="grid md:grid-cols-5 gap-12"
          >
            {/* Left info */}
            <div className="md:col-span-2">
              <h1 className="text-[1.6rem] text-[#0C0C0C] mb-2" style={{ fontFamily: '"Playfair Display", serif' }}>
                Get in Touch
              </h1>
              <div className="w-10 h-0.5 bg-[#1168ED] rounded-full mb-4" />
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                Have a question, feedback, or a suggestion? We&apos;d be happy to hear from you and
                will respond as soon as possible.
              </p>

              {[
                { icon: '⏰', title: 'Response Time', desc: 'Usually within 24–48 hours' },
                { icon: '📰', title: 'Content Requests', desc: "Suggest health topics you'd like us to cover" },
              ].map((item) => (
                <div key={item.title} className="flex gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#e8f0fd] flex items-center justify-center text-xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0C0C0C]">{item.title}</p>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="md:col-span-3">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white border border-gray-100 rounded-2xl p-10 text-center shadow-sm"
                >
                  <div className="text-5xl mb-4">✅</div>
                  <p className="text-lg font-semibold text-[#1168ED]">Message sent!</p>
                  <p className="text-gray-400 text-sm mt-2">Thank you for reaching out. We&apos;ll get back to you shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm space-y-5">
                  <h2 className="font-semibold text-[#0C0C0C] text-lg mb-1">Send a Message</h2>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'First Name *', name: 'fname', placeholder: 'Ali' },
                      { label: 'Last Name', name: 'lname', placeholder: 'Khan' },
                    ].map((f) => (
                      <div key={f.name}>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">{f.label}</label>
                        <input type="text" name={f.name} placeholder={f.placeholder}
                          value={(form as Record<string, string>)[f.name]} onChange={handleChange}
                          className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:outline-none focus:border-[#1168ED] transition-colors" />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Email Address *</label>
                    <input type="email" name="email" placeholder="ali@example.com" value={form.email} onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:outline-none focus:border-[#1168ED] transition-colors" />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Subject</label>
                    <select name="subject" value={form.subject} onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:outline-none focus:border-[#1168ED] transition-colors">
                      {['General Inquiry', 'Article Suggestion', 'Partnership / Business', 'Correction / Feedback', 'Other'].map(
                        (o) => <option key={o}>{o}</option>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Message *</label>
                    <textarea name="message" rows={5} placeholder="Write your message here..."
                      value={form.message} onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-gray-50 focus:outline-none focus:border-[#1168ED] transition-colors resize-y min-h-[120px]" />
                  </div>

                  {error && <p className="text-red-500 text-sm">{error}</p>}

                  <button type="submit"
                    className="w-full bg-[#1168ED] hover:bg-[#0d50c4] text-white font-semibold py-3 rounded-xl transition-colors duration-200 shadow-sm">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
