require('dotenv').config()
const express = require('express')
const app = express()
const port = 2000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('Hello Twitter!')})

app.get('/login', (req, res) => {
    res.send('<h1>Join our community!</h1>')})

app.get('/community_link', (req, res) => {
    res.send('<a href="https://chat.whatsapp.com/LNcqnZKPARa8eQ5bBh2fat">Join our WhatsApp Group</a>')})

app.listen(process.env.port, () => {
  console.log(`Example app listening on port ${port}`)
})