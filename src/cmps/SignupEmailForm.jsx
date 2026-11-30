import { useState } from 'react'

const rules = [
  { id: 'len', text: 'At least 8 characters', test: (p) => p.length >= 8 },
  {
    id: 'upper',
    text: 'At least 1 uppercase letter',
    test: (p) => /[A-Z]/.test(p),
  },
  {
    id: 'lower',
    text: 'At least 1 lowercase letter',
    test: (p) => /[a-z]/.test(p),
  },
  { id: 'num', text: 'At least 1 number', test: (p) => /\d/.test(p) },
]

export function SignupEmailForm({ mode = 'signup', onSubmit }) {
  const isSignup = mode === 'signup'
  const [creds, setCreds] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)

  function handleChange(ev) {
    const { name, value } = ev.target
    setCreds((prev) => ({ ...prev, [name]: value }))
  }

  const isEmailValid = /^\S+@\S+\.\S+$/.test(creds.email)
  const isPasswordValid = isSignup
    ? rules.every((rule) => rule.test(creds.password))
    : creds.password.length > 0
  const canSubmit = isEmailValid && isPasswordValid

  function handleSubmit(ev) {
    ev.preventDefault()
    if (canSubmit) onSubmit(creds)
  }

  return (
    <form className="email-form" onSubmit={handleSubmit}>
      <h2>
        {isSignup ? 'Continue with your email' : 'Sign in to your account'}
      </h2>

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        name="email"
        placeholder="name@email.com"
        value={creds.email}
        onChange={handleChange}
      />

      <label htmlFor="password">Password</label>
      <div className="password-field">
        <input
          id="password"
          type={showPassword ? 'text' : 'password'}
          name="password"
          value={creds.password}
          onChange={handleChange}
        />
        <button
          type="button"
          className="toggle-eye"
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>

      {isSignup && (
        <ul className="rules">
          {rules.map((rule) => (
            <li
              key={rule.id}
              className={rule.test(creds.password) ? 'met' : ''}
            >
              {rule.text}
            </li>
          ))}
        </ul>
      )}

      <button type="submit" className="continue-btn" disabled={!canSubmit}>
        Continue
      </button>
    </form>
  )
}
