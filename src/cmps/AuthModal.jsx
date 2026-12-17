import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router'
import { login, signup } from '../store/actions/user.actions'
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service'
import { Modal } from './Modal'
import { SignupEmailForm } from './SignupEmailForm'

const perks = [
  'Over 700 categories',
  'Quality work done faster',
  'Access to talent and businesses across the globe',
]

export function AuthModal({ mode, onClose }) {
  const [isSignup, setIsSignup] = useState(mode === 'signup')
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isDetails = pathname.startsWith('/gig/')

  useEffect(() => {
    if (mode) {
      setIsSignup(mode === 'signup')
    }
  }, [mode])

  async function onSubmit({ email, password }) {
    let user
    try {
      if (isSignup) {
        user = await signup({
          username: email,
          password,
          fullName: email.split('@')[0],
        })
        showSuccessMsg('Welcome! ' + user?.fullName)
      } else {
        user = await login({ username: email, password })
        showSuccessMsg('Welcome ' + user?.fullName + ' !')
      }
      onClose()
      if (!isDetails) navigate('/gig')
    } catch (err) {
      const errorMsg =
        err.response?.data?.err ||
        err.response?.data ||
        (isSignup ? 'Cannot sign up' : 'Cannot log in')

      showErrorMsg(errorMsg)
    }
  }

  return (
    <Modal isShown={!!mode} onCloseModal={onClose}>
      <article className="signup-modal">
        <div className="signup-img">
          <h2>Success starts here</h2>
          <ul>
            {perks.map((perk) => (
              <li key={perk}>
                <img src="/icons/done-icon.svg" alt="" />
                <p>{perk}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="signup-form">
          <SignupEmailForm
            mode={isSignup ? 'signup' : 'login'}
            onModeChange={(mode) => setIsSignup(mode === 'signup')}
            onSubmit={onSubmit}
          />
        </div>
      </article>
    </Modal>
  )
}
