import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export function Login() {
  const { login, register, error, setError } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    const user = mode === 'login' ? await login(email, password) : await register(name, email, password)
setBusy(false)
if (user) navigate(user.role === 'admin' ? '/admin' : '/account')
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">{mode === 'login' ? 'Welcome back' : 'Join Furniture Studio'}</p>
        <h1>{mode === 'login' ? 'Come on in.' : 'Create your account.'}</h1>
        <form onSubmit={submit} autoComplete="off">
          {mode === 'register' && (
            <input
              value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required
              name="furniture_studio_fullname" autoComplete="off"
            />
          )}
          <input
            value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" type="email" required
            name="furniture_studio_login_id" autoComplete="off"
            readOnly onFocus={(e) => e.target.removeAttribute('readonly')}
          />
          <input
            value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" required minLength={8}
            name="furniture_studio_login_secret" autoComplete="new-password"
            readOnly onFocus={(e) => e.target.removeAttribute('readonly')}
          />
          {mode === 'register' && <small>At least 8 characters, with an uppercase letter, lowercase letter, and a number.</small>}
          <button className="button dark full" type="submit" disabled={busy}>
            {busy ? 'Please wait…' : mode === 'login' ? 'Continue' : 'Create account'} <ArrowRight size={16} />
          </button>
          {error && <p className="form-error">{error}</p>}
        </form>
        <small>
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button type="button" className="underlink" onClick={() => { setError(''); setMode(mode === 'login' ? 'register' : 'login') }}>
            {mode === 'login' ? 'Register' : 'Log in'}
          </button>
        </small>
      </div>
    </main>
  )
}
