import { useRef, useState, type FormEvent } from 'react'
import ActionButton from '../components/ActionButton'
import './LoginPage.css'

function emailIssue(input: HTMLInputElement): string {
  if (input.validity.valueMissing) return 'Введіть електронну пошту.'
  if (input.validity.typeMismatch) return 'Перевірте адресу, наприклад name@example.com.'
  return ''
}

export default function LoginPage() {
  const email = useRef<HTMLInputElement>(null)
  const password = useRef<HTMLInputElement>(null)
  const [emailError, setEmailError] = useState('')
  const [passwordMissing, setPasswordMissing] = useState(false)
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [checked, setChecked] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.current || !password.current) return

    const addressIssue = emailIssue(email.current)
    const missingPassword = password.current.validity.valueMissing
    setEmailError(addressIssue)
    setPasswordMissing(missingPassword)
    setChecked(false)

    if (addressIssue || missingPassword) {
      const invalidInput = addressIssue ? email.current : password.current
      invalidInput.focus()
      return
    }

    // Коли буде погоджено API, тут можна передати дані сервісу входу.
    setChecked(true)
  }

  return (
    <section className="panel login-panel" aria-labelledby="login-heading">
      <div className="login-body">
        <h1 id="login-heading">Вхід у Nexia</h1>
        <p className="login-intro">Для перевірки форми введіть тестову пошту та пароль.</p>
        <form noValidate method="post" onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="login-email">Електронна пошта</label>
            <input id="login-email" name="email" ref={email} type="email" required
              autoComplete="username" inputMode="email" autoCapitalize="none" spellCheck={false}
              placeholder="name@example.com" aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? 'login-email-error' : undefined}
              onChange={(e) => {
                setChecked(false)
                if (emailError) setEmailError(emailIssue(e.currentTarget))
              }}
            />
            {emailError && <p className="login-error" id="login-email-error" role="alert">{emailError}</p>}
          </div>
          <div className="login-field">
            <label htmlFor="login-password">Пароль</label>
            <div className="password-wrap">
              <input id="login-password" name="password" ref={password}
                type={passwordVisible ? 'text' : 'password'} required autoComplete="current-password"
                placeholder="Введіть пароль" aria-invalid={passwordMissing}
                aria-describedby={passwordMissing ? 'login-password-error' : undefined}
                onChange={(e) => {
                  setChecked(false)
                  if (passwordMissing) setPasswordMissing(e.currentTarget.validity.valueMissing)
                }}
              />
              <button type="button" className="password-toggle" aria-controls="login-password"
                aria-label={passwordVisible ? 'Сховати пароль' : 'Показати пароль'}
                onClick={() => setPasswordVisible((visible) => !visible)}>
                {passwordVisible ? 'Сховати' : 'Показати'}
              </button>
            </div>
            {passwordMissing && <p className="login-error" id="login-password-error" role="alert">Введіть пароль.</p>}
          </div>
          <ActionButton className="login-submit" type="submit">Увійти <span aria-hidden="true">→</span></ActionButton>
          <p className="login-status" role="status">
            {checked ? 'Форму перевірено. Вхід до акаунта стане доступним після підключення сервера.' : ''}
          </p>
        </form>
      </div>
    </section>
  )
}
