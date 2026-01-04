import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import db from "../db.js"

const router = express.Router()

// Register a new user endpoint auth/register
router.post("/register", (req, res) => {
  const { username, password } = req.body

  // Save the username and an irreversibly encrypted password
  // Encrypt the password

  const hashedPassword = bcrypt.hashSync(password, 8)
  /*  mabeny.johnson@gmail.com 
        $2b$08$YelJVcHfcmJEnhGQ0FCWpeSXkEXxORUsf8k0VN9S94ZYZ54K8X9HG
    */

  // To save the new user to the db
  try {
    const insertUser = db.prepare(`INSERT INTO users (username, password) 
            VALUES(? , ?)`)

    const insertHashedResult = insertUser.run(username, hashedPassword)

    //Now that we have a user, add a default to do
    const defaultTodo = `Hello :) Add your first todo!`
    const insertTodo = db.prepare(`INSERT INTO todos (user_id, task)
            VALUES(?, ?)`)

    insertTodo.run(insertHashedResult.lastInsertRowid, defaultTodo)

    // Create a token
    const token = jwt.sign(
      { id: insertHashedResult.lastInsertRowid },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    )
    return res.status(201).json({ token })
  } catch (err) {
    console.log(err.message)
    res.sendStatus(503)
  }
})

router.post("/login", (req, res) => {
  // We get their email and look up the password associated with it.
  const { username, password } = req.body

  try {
    const queryUser = db.prepare("SELECT * FROM users WHERE username = ?")
    const user = queryUser.get(username)

    //If we cannot find a user associated with that name,
    // return from the function.
    if (!user) {
      return res.status(404).json({ message: "User not found!" })
    }

    const passwordIsValid = bcrypt.compareSync(password, user.password)

    //If the passwords do not match, return out of the function.
    if (!passwordIsValid) {
      return res.status(503).json({ message: "Invalid password!" })
    }

    // On successful authentication
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    })
    res.json({ token })
  } catch (err) {
    return res.status(401).json({ message: err.message })
  }
})

export default router
