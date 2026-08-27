import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/

function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', gender: '', phone: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Enter your name.'
    if (!emailPattern.test(form.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!form.gender) nextErrors.gender = 'Select your gender.'
    if (!/^(?:\+977[-\s]?)?9\d{9}$/.test(form.phone.trim())) nextErrors.phone = 'Enter a valid Nepal phone number.'
    if (form.password.length < 8) nextErrors.passwordLength = 'Password must be at least 8 characters.'
    if (!/\d/.test(form.password)) nextErrors.passwordNumber = 'Password must include at least one number.'
    if (form.password !== form.confirmPassword) nextErrors.confirmPassword = 'Passwords do not match.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitError('')
    if (!validate()) return

    try {
      signup(form.name, form.email, form.password, form.gender, form.phone)
      navigate('/', { replace: true })
    } catch (error) {
      if (error.message.includes('already exists')) {
        setErrors((current) => ({ ...current, email: error.message }))
      } else {
        setSubmitError(error.message)
      }
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-slate-100 sm:px-6 lg:py-24">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-black/30 sm:p-10 lg:p-12">
        <p className="text-sm uppercase tracking-[0.28em] text-amber-300">Join CineHub</p>
        <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Create your account</h1>
        <p className="mt-3 text-sm leading-7 text-slate-300">Save your bookings and make your next movie night effortless.</p>

        <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit} noValidate>
          <Field label="Name" type="text" value={form.name} onChange={(value) => updateField('name', value)} error={errors.name} />
          <Field label="Email" type="email" value={form.email} onChange={(value) => updateField('email', value)} error={errors.email} />
          <SelectField label="Gender" value={form.gender} onChange={(value) => updateField('gender', value)} error={errors.gender} />
          <Field label="Phone" type="tel" value={form.phone} onChange={(value) => updateField('phone', value)} error={errors.phone} />
          <Field label="Password" type="password" value={form.password} onChange={(value) => updateField('password', value)} error={errors.passwordLength || errors.passwordNumber} />
          <div className="grid content-center gap-1 text-xs">
            <p className={form.password.length >= 8 ? 'text-emerald-300' : 'text-rose-300'}>
              {form.password.length >= 8 ? '✓' : '•'} Must be 8+ characters
            </p>
            <p className={/\d/.test(form.password) ? 'text-emerald-300' : 'text-rose-300'}>
              {/\d/.test(form.password) ? '✓' : '•'} Must include a number
            </p>
          </div>
          <Field label="Confirm Password" type="password" value={form.confirmPassword} onChange={(value) => updateField('confirmPassword', value)} error={errors.confirmPassword} />
          {submitError ? <p className="rounded-xl border border-rose-400/30 bg-rose-400/10 p-3 text-sm text-rose-200 sm:col-span-2">{submitError}</p> : null}
          <button type="submit" className="min-h-12 rounded-full bg-gradient-to-r from-orange-400 to-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:brightness-105 sm:col-span-2">
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account? <Link to="/login" className="font-semibold text-amber-300 hover:text-amber-200">Login</Link>
        </p>
      </div>
    </section>
  )
}

function SelectField({ label, value, onChange, error }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-200">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)} className="min-h-12 rounded-xl border border-white/10 bg-slate-900/80 px-4 text-white outline-none transition focus:border-amber-300/60 focus:ring-2 focus:ring-amber-300/20">
        <option value="" className="bg-slate-950">Select gender</option>
        <option value="Male" className="bg-slate-950">Male</option>
        <option value="Female" className="bg-slate-950">Female</option>
        <option value="Other" className="bg-slate-950">Other</option>
        <option value="Prefer not to say" className="bg-slate-950">Prefer not to say</option>
      </select>
      {error ? <span className="text-xs font-normal text-rose-300">{error}</span> : null}
    </label>
  )
}

function Field({ label, type, value, onChange, error }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-200">
      {label}
      <input type={type} value={value} onChange={(event) => onChange(event.target.value)} className="min-h-12 rounded-xl border border-white/10 bg-slate-900/80 px-4 text-white outline-none transition focus:border-amber-300/60 focus:ring-2 focus:ring-amber-300/20" />
      {error ? <span className="text-xs font-normal text-rose-300">{error}</span> : null}
    </label>
  )
}

export default Signup
