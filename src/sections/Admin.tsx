import { useState } from 'react'

type Message = {
  id: number
  name: string
  email: string
  subject: string
  message: string
  created_at: string
}

const API = 'http://localhost:5000/api/admin/messages'

function formatDate(value: string) {
  // SQLite stores UTC, so convert it to local time
  return new Date(value.replace(' ', 'T') + 'Z').toLocaleString('fa-IR')
}

export default function Admin() {
  const [password, setPassword] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [loggedIn, setLoggedIn] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function load(pass: string) {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(API, { headers: { 'x-admin-password': pass } })
      if (res.status === 401) {
        setError('رمز اشتباه است.')
        setLoggedIn(false)
        return
      }
      const data = await res.json()
      setMessages(data.messages)
      setLoggedIn(true)
    } catch {
      setError('ارتباط با سرور برقرار نشد.')
    } finally {
      setLoading(false)
    }
  }

  async function remove(id: number) {
    if (!window.confirm('این پیام حذف شود؟')) return
    await fetch(`${API}/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': password },
    })
    setMessages((prev) => prev.filter((m) => m.id !== id))
  }

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-[#F5F5F3] flex items-center justify-center p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            load(password)
          }}
          className="bg-white p-8 rounded-xl shadow w-full max-w-sm space-y-4"
        >
          <h1 className="text-2xl font-semibold text-[#202525]">NEXORA Admin</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#202525] text-white rounded-lg py-2"
          >
            {loading ? '...' : 'Login'}
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F5F3] p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-[#202525]">
            پیام‌ها ({messages.length})
          </h1>
          <div className="space-x-2">
            <button
              onClick={() => load(password)}
              className="px-4 py-2 rounded-lg border border-[#56747B] text-[#56747B]"
            >
              Refresh
            </button>
            <button
              onClick={() => {
                setLoggedIn(false)
                setPassword('')
                setMessages([])
              }}
              className="px-4 py-2 rounded-lg bg-[#202525] text-white"
            >
              Logout
            </button>
          </div>
        </div>

        {messages.length === 0 && <p className="text-gray-500">هنوز پیامی نیست.</p>}

        <div className="space-y-4">
          {messages.map((m) => (
            <div key={m.id} className="bg-white rounded-xl shadow p-5">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h2 className="font-semibold text-[#202525]">{m.subject}</h2>
                  <p className="text-sm text-[#56747B]">
                    {m.name} — {m.email}
                  </p>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap">
                  {formatDate(m.created_at)}
                </span>
              </div>
              <p className="mt-3 text-gray-700 whitespace-pre-wrap">{m.message}</p>
              <button
                onClick={() => remove(m.id)}
                className="mt-4 text-sm text-red-600 hover:underline"
              >
                حذف
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}