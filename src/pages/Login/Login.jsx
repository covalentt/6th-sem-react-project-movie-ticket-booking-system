import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  const validate = () => {
    const nextErrors = {}

    if (!emailPattern.test(email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (password.length < 8 || !/\d/.test(password)) {
      nextErrors.password = 'Use at least 8 characters and include a number.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitError('')

    if (!validate()) return

    try {
      login(email, password)
      navigate(location.state?.from || '/', { replace: true })
    } catch (error) {
      setSubmitError(error.message)
    }
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 text-slate-100 sm:px-6 lg:py-24">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-black/30 sm:p-10 lg:p-12">
        <p className="text-sm uppercase tracking-[0.28em] text-amber-300">Welcome back</p>
        <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Sign in to CineHub</h1>
        <p className="mt-3 text-sm leading-7 text-slate-300">Access your bookings and continue reserving your favorite seats.</p>

        <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit} noValidate>
          <Field label="Email" type="email" value={email} onChange={setEmail} error={errors.email} />
          <Field label="Password" type="password" value={password} onChange={setPassword} error={errors.password} />
          {submitError ? <p className="rounded-xl border border-rose-400/30 bg-rose-400/10 p-3 text-sm text-rose-200 sm:col-span-2">{submitError}</p> : null}
          <button type="submit" disabled={!emailPattern.test(email.trim()) || password.length < 8 || !/\d/.test(password)} className="min-h-12 rounded-full bg-gradient-to-r from-orange-400 to-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2">
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          New to CineHub? <Link to="/signup" className="font-semibold text-amber-300 hover:text-amber-200">Create an account</Link>
        </p>
      </div>
    </section>
  )
}

function Field({ label, type, value, onChange, error }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-200">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 rounded-xl border border-white/10 bg-slate-900/80 px-4 text-white outline-none transition focus:border-amber-300/60 focus:ring-2 focus:ring-amber-300/20"
      />
      {error ? <span className="text-xs font-normal text-rose-300">{error}</span> : null}
    </label>
  )
}

export default Login
