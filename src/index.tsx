import { Hono } from 'hono'
import { serveStatic } from '@hono/bun'
import { getSignedCookie, setSignedCookie, deleteCookie } from 'hono/cookie'
import * as fs from "node:fs/promises"

const app = new Hono()

const COOKIE_SECRET = "my-secret-key"

app.use('/css/*', serveStatic({ path: './public/css' }))
app.use('/', serveStatic({ path: './src/templates/index.html' }))

app.post('/auth/login', async (c) => {
  const body = await c.req.parseBody()
  const username = body['username']
  const password = body['password']

  const template = await fs.readFile('./src/templates/index.html', 'utf-8')

  // console.log('t:', template)

  if (username === 'admin' && password === 'password') {
    await setSignedCookie(c, 'auth', String(username), COOKIE_SECRET, {
      httpOnly: true,
      sameSite: 'Lax',
      path: '/',
      maxAge: 60 * 60 * 24,
    })

    return c.redirect('/dashboard')
  }

  const errorT = `<div class="error-message">Invalid username or password</div>`

  const templateWithError = template.replace('<-- marker -->', errorT).replace('div.hidden', 'div.show')

  return c.html(templateWithError, 401)
})

app.get('/dashboard', async (c) => {
  const username = await getSignedCookie(c, COOKIE_SECRET, 'auth')

  if (!username) {
    return c.redirect('/')
  }

  return c.html(`
    <h1>Welcome, ${username}!</h1>
    <form action="/logout" method="POST">
      <button type="submit">Logout</button>
    </form>
    `)
})

app.post('/logout', async (c) => {
  deleteCookie(c, 'auth', { path: '/' })

  return c.redirect('/')
})

export default {
  port: 3000,
  fetch: app.fetch,
}
