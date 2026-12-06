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
  const navigate = useNavigate()
  const isSignup = mode === 'signup'
  const { pathname } = useLocation()
  const isDetails = pathname.startsWith('/gig/')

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
      showErrorMsg(isSignup ? 'Cannot sign up' : 'Cannot log in')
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
          <SignupEmailForm mode={mode} onSubmit={onSubmit} />
        </div>
      </article>
    </Modal>
  )
}
