import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../lib/api'

const Profile = () => {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/auth/profile')
        setProfile(data)
      } catch (err) {
        setError('Unable to fetch profile data.')
      }
    }

    fetchProfile()
  }, [isAuthenticated, navigate])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950 p-4 flex items-center justify-center">
      <div className="w-full max-w-3xl rounded-[2rem] border border-white/80 bg-white/90 p-8 shadow-2xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/90">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Your profile</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Manage authenticated access and saved reports.</p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-full bg-red-500 px-5 py-3 text-white transition hover:bg-red-600"
          >
            Sign out
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-950/80">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Account details</h2>
            <div className="mt-6 space-y-4">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Username</p>
                <p className="mt-2 text-lg font-medium text-slate-900 dark:text-white">{profile?.username || user?.username}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Email</p>
                <p className="mt-2 text-lg font-medium text-slate-900 dark:text-white">{profile?.email || user?.email || '—'}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Member since</p>
                <p className="mt-2 text-lg font-medium text-slate-900 dark:text-white">{profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'Loading…'}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-950/80">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Quick actions</h2>
            <div className="mt-6 space-y-4 text-slate-600 dark:text-slate-300">
              <p>View your saved profiling reports in the Reports tab and export them as text files.</p>
              <p>Use the analyzer to generate optimization suggestions and sync them to the dashboard instantly.</p>
              <p>If you need help, your token is stored securely and used only for protected API actions.</p>
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">{error}</div>
        )}
      </div>
    </div>
  )
}

export default Profile
