import { useState, useEffect } from 'react'

const GOOGLE_SHEET_URL = import.meta.env.VITE_GOOGLE_SHEET_URL

const Contact = ({ id, prefilledService }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: prefilledService
      ? `Hi, I'm interested in your ${prefilledService} service.`
      : '',
  })
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({
        ...prev,
        message: `Hi, I'm interested in your ${prefilledService} service.`,
      }))
    }
  }, [prefilledService])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const form = new FormData()
      form.append('firstName', formData.firstName)
      form.append('lastName', formData.lastName)
      form.append('email', formData.email)
      form.append('phone', formData.phone)
      form.append('message', formData.message)

      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        body: form,
      })

      setStatus('sent')
      setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id={id} className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Get In Touch</h1>
        <p className="text-base text-gray-400 mb-10">
          Let's discuss how we can help each other
        </p>

        <form onSubmit={handleSubmit} className="max-w-lg space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone <span className="text-gray-400 text-xs">(optional)</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message <span className="text-red-400">*</span>
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              placeholder="Tell me how we can help each other..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-gray-400 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="px-6 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'sent' && (
            <p className="text-sm text-green-600">Message sent successfully!</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-red-500">Something went wrong. Please try again.</p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
