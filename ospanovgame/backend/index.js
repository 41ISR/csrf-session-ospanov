const express = require("express")
const session = require("express-session")

const app = express()
app.use(express.json())

app.use(
  session({
    secret: 'super-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true },
  })
)

app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000')
})