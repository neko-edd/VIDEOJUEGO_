//MANEJAMOS LA BASE DE DATOS PERO NO LLAMA A LA BASE DE DATOS
//PROCESA LA PETICIÓN, SACA LOS DATOS Y SE LO DA AL REPOSITORIO PARA QUE EJECUTE LA BASE DE DATOS
import RepoTask from "../repositories/task_repository.mjs"

async function crearPost(req, res){
    const datosPost = req.body.tarea
    if(datosPost){
        await RepoTask.crearPost(datosPost)
        //FINALIZÓ
        res.sendStatus(200)
    }else{
        res.json({
            resultado: "ERROR",
            error: "NO SE HA ENVIADO EL TEXTO DE LA TAREA"
        })
    }
}
async function buscarTareaPorId(req, res){
    const {id} = req.params //{id} ES IGUAL QUE const id = req.params.id
    
    if(id && id.trim()){
        const numId = Number(id)
        if(!isNaN(numId)){
            const tarea = await RepoTask.buscarTareaPorId(id)
            //FINALIZÓ
            res.sendStatus(200)

            if(!tarea){
                res.status(500).send("ERROR EN EL REPOSITORIO: NO SE HA ENCONTRADO EL REPOSITORIO")
            }else{
                res.json(tarea)
                tarea.printBasico()
            }

        }else{
            res.status(500).send("EL ID DE LA TAREA DEBE SER UN ENTERO POSITIVO") 
        }

    }else{
        res.status(500).send("NO SE HA ENVIADO EL ID DE LA TAREA")
    }

}

async function buscarTareas(req, res){
    const resultado = await RepoTask.buscarTareas()
    if(resultado && resultado.rows){
        res.json(resultado)
    }else{
        res.status(500).send("ERROR: HA HABIDO UN ERROR-NO HAY TAREAS")
    }
}

export default {
    crearPost: crearPost,
    buscarTareaPorId: buscarTareaPorId,
    buscarTareas: buscarTareas
}
/*module.exports = {
    crearPost: crearPost
}*/