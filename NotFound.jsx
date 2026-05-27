import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950 p-4 flex items-center justify-center">
      <div className="w-full max-w-2xl rounded-[2rem] border border-white/80 bg-white/90 p-10 text-center shadow-2xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/90">
        <h1 className="text-5xl font-bold text-slate-900 dark:text-white">404</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">That page does not exist yet.</p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-white font-semibold transition hover:scale-[1.02]"
        >
          Return home
        </Link>
      </div>
    </div>
  )
}

export default NotFound
