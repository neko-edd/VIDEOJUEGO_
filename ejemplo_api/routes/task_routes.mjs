import express from "express"
import taskControllers from "../controllers/task_controller.mjs"

const router = new express.Router()

router.post("/crear", taskControllers.crearPost)
router.get("/buscar-por-id/:id", taskControllers.buscarTareaPorId)
router.get("/buscar-todas", taskControllers.buscarTareas)

export default router