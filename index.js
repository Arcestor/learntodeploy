const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/login', (req, res) => {
  res.send('USER LOGIN PAGE')
})

app.get('/youtube', (req, res) => {
  res.send('KRSNA')
})

app.get('/sher', (req, res) => {
  res.send('meow moew')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
