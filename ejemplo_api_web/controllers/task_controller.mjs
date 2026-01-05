import axios from "axios"

class TaskController{
    constructor(){
        this.client = axios.create({
            baseURL: "http://localhost:60000"
        })
    }
    buscarPorId = async (req, res) => {
        const id = req.query.id
        if(id.trim()){
            const datos = await axios.get(`http://localhost:60000/buscar-por-id/${id}`)

            if(datos.data){
                console.log(datos)
                res.render("tarea.ejs", {tarea: datos.data})
            }else{
                res.sendStatus(404)
            }
        }else{
            res.sendStatus(304)
        }
        
    }
    buscarTareas = async (req, res) => {
        try{
            const datos = await this.client.get("/tareas")
            if(datos.data){
                res.render("tareas.ejs", {tareas: datos.data})
            }else{
                res.status(400).send("NO SE HAN ENCONTRADO TAREAS")
            }
        }catch(err){
            console.error("ERROR AL BUSCAR TODAS LAS TAREAS", err.message)
            res.status(500).send("ERROR AL BUSCAR TODAS LAS TAREAS")
        }
    } 
}

export default new TaskController()