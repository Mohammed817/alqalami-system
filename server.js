require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { Pool } = require('pg')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const app = express()
app.use(cors())
app.use(express.json())

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
})

app.get("/", (req, res) => {
  res.send("🚀 نظام كروت شبكة - alqalami يعمل بنجاح")
})

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running...")
})