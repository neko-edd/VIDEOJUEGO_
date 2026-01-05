import express from "express"
import path from "path"
import taskRoutes from "./routes/task_routes.mjs"

const PORT = 60001
const app = express()
const actualRoute = path.resolve(".")

app.set("view engine", "ejs")//DEPENDENCIA EJS
app.set("views",path.join(actualRoute, "ejemplo_api_web", "views"))

app.use(express.static("public", path.join(actualRoute, "ejemplo_api_web", "publica")))
app.use(taskRoutes)

app.listen(PORT, () => console.log("ESCUCHANDO EN: ", PORT))