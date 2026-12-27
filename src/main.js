
import { createClient } from '@supabase/supabase-js'
import './style.css'

const SUPABASE_URL = 'sb_publishable_Bw5RlRZ0TZ46IYd-Pa9ndg_E2xJcDU1'
const SUPABASE_ANON_KEY = 'sb_publishable_Bw5RlRZ0TZ46IYd-Pa9ndg_E2xJcDU1'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

document.querySelector('#root').innerHTML = `
  <main class="container">
    <h1>Multi-Store Attendance</h1>
    <p>Employee Attendance Management System</p>

    <section class="login-card">
      <h2>Login</h2>
      <form id="login-form">
        <label for="employee-id">Employee ID</label>
        <input id="employee-id" type="text" inputmode="numeric"
          maxlength="6" placeholder="Enter your 6-digit ID" required />

        <label for="password">Password</label>
        <input id="password" type="password"
          placeholder="Enter password" required />

        <button type="submit">Login</button>
        <p id="message" role="status"></p>
      </form>
    </section>
  </main>
`

document.querySelector('#login-form').addEventListener('submit', async (event) => {
  event.preventDefault()
  const message = document.querySelector('#message')
  message.textContent = 'Login system is being prepared.'
})
