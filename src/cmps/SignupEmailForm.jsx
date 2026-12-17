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

// eslint-disable-next-line react/prop-types
export function SignupEmailForm({ mode = 'signup', onSubmit, onModeChange }) {
  const [creds, setCreds] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const isSignup = mode === 'signup'

  function handleChange(ev) {
    const { name, value } = ev.target
    setCreds((prev) => ({ ...prev, [name]: value }))
  }

  const isEmailValid = /^\S+@\S+\.\S+$/.test(creds.email)
  const isPasswordValid = isSignup
    ? rules.every((rule) => rule.test(creds.password))
    : creds.password.length > 0

  const canSubmit = isEmailValid && isPasswordValid

  async function handleSubmit(ev) {
    ev.preventDefault()
    if (!canSubmit || isLoading) return

    setIsLoading(true)
    try {
      await onSubmit(creds)
      clearForm()
    } finally {
      setIsLoading(false)
    }
  }

  function clearForm() {
    setCreds({ email: '', password: '' })
    setShowPassword(false)
  }

  return (
    <form className="email-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>{isSignup ? 'Create a new account' : 'Sign in to your account'}</h2>
        <p>
          {isSignup ? 'Already' : 'Don’t'} have an account?
          <button
            type="button"
            className="switch-mode"
            onClick={() => onModeChange(isSignup ? 'login' : 'signup')}
          >
            {isSignup ? 'Sign in' : 'Join here'}
          </button>
        </p>
      </div>

      <div className="input-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="name@email.com"
          value={creds.email}
          onChange={handleChange}
          autoFocus
        />
      </div>

      <div className="input-group">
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
      </div>

      {isSignup && (
        <ul className="rules">
          {rules.map((rule) => (
            <li
              key={rule.id}
              className={rule.test(creds.password) ? 'met' : ''}
            >
              {!rule.test(creds.password) ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="none"
                  viewBox="0 0 16 16"
                  data-track-tag="check_circle_icon"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="m5.25 7.94 2.063 2.062 3.437-4.125m4 2.123a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 0 1 13.5 0"
                  ></path>
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  data-track-tag="check_circle_solid_icon"
                >
                  <path
                    stroke="#fff"
                    strokeWidth=".7"
                    fillRule="evenodd"
                    d="M8 15.5a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15m3.327-9.146a.698.698 0 0 0-1.072-.894l-3 3.6-1.552-1.553a.698.698 0 0 0-.987.986l2.093 2.093a.697.697 0 0 0 1.03-.046z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              )}
              <p>{rule.text}</p>
            </li>
          ))}
        </ul>
      )}

      <button
        type="submit"
        className="continue-btn"
        disabled={!canSubmit || isLoading}
      >
        {isLoading ? 'Please wait...' : 'Continue'}
      </button>
    </form>
  )
}
