import express from 'express'
import { HoraActual, FechaCompleta } from './time.js'

export const app = express()

app.get('/', (req, res) => {
  res.send('Bienvenido a la hora actual')
})

app.get('/hora', (req, res) => {
  const hora = HoraActual()
  res.send(hora)
})

app.get('/fecha-completa', (req, res) => {
  const fechaCompleta = FechaCompleta()
  res.send(fechaCompleta)
})

app.use('', (req, res) => {
  res.status(404).send('Página no encontrada')
})