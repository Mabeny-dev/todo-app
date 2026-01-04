import express from "express"
import path, { dirname } from "node:path"
import { fileURLToPath } from "node:url"
import authRoutes from "./routes/authRoutes.js"
import todoRoutes from "./routes/todoRoutes.js"
import authMiddleware from "./middleware/authMiddleware.js"

const app = express()
const PORT = process.env.PORT || 8000

// Get the file path from the URL of the module.
const __filename = fileURLToPath(import.meta.url) // Location of server.js on the computer.

// Get the directory name from the file path.
const __dirname = dirname(__filename) // Folder in which server.js is in.

// Middleware
app.use(express.json())

//Serve all the static files in the public folder
app.use(express.static(path.join(__dirname, "../public")))

//Serving up the HTML file from the /public directory
app.get("/", (req, res) => {
  res.sendFile(__dirname, "public", "index.html")
})

// Routes
//1. Authentication Routes
app.use("/auth", authRoutes)

//2. Todo Routes
app.use("/todos", authMiddleware, todoRoutes)

app.listen(PORT, () => console.log(`Server connected on port: ${PORT}`))
