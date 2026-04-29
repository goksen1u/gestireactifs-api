import "reflect-metadata"
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { initializeDatabase } from './config/database'
import { reactifRoutes } from './routes/reactifRoutes'
import { stockRoutes } from './routes/stockRoutes'
import { errorHandler } from './middlewares/errorHandler'
import { authRoutes } from './routes/authRoutes'

const app = new Hono()

app.onError(errorHandler)

app.use('/*', cors({
    origin: 'http://localhost:3000',
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowHeaders: ['Content-Type', 'Authorization', 'X-API-Key'],
}))

app.get('/', (c) => {
    return c.json({ message: 'API GestiReactifs' })
})

app.route('/api/auth', authRoutes)
app.route('/api/reactifs', reactifRoutes)
app.route('/api/stocks', stockRoutes)

initializeDatabase()

const port = Number(process.env.PORT) || 3000
console.log(`Serveur demarre sur http://localhost:${port}`)

export default {
    port,
    fetch: app.fetch,
}

