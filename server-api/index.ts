import { existsSync } from 'node:fs'
import cors from 'cors'
import express from 'express'
import { handleErrors, sendNotFound } from './lib/http'
import { db } from './lib/store'
import { catalogRouter } from './routes/catalog'
import { contentRouter } from './routes/content'

if (existsSync('.env')) process.loadEnvFile('.env')

const port = Number(process.env.API_PORT ?? 3001)
const origin = (process.env.CORS_ORIGIN ?? 'http://localhost:3000').split(',')

const app = express()
app.disable('x-powered-by')
app.use(cors({ origin, methods: ['GET'] }))

app.get('/api/health', (_req, res) => {
  res.json({ data: { status: 'ok', products: db.products.length } })
})
app.use('/api', catalogRouter, contentRouter)
app.use(sendNotFound)
app.use(handleErrors)

app.listen(port, () => console.log(`Katalog API hazır: http://localhost:${port}/api`))
