import pool from "../config/database.mjs"
import {Task} from "../models/task_models.mjs"

async function crearPost(textoTarea){
    const client = await pool.connect()
    let result = ""
    try{

        const error = await client.query(`INSERT INTO tareas (texto) VALUES ('${textoTarea}')`)
        
        if(error){
            result.status(500).send("ERROR EN EL REPOSITORIO: ", error)
        }else{
            result.sendStatus(200)
        }

    }catch(err){
        console.error("ERROR EN LA CREACION DEL POST: ", err.message)
        result = err.message
    }finally{
        client.release()
    }
    return result
}

async function buscarTareaPorId(id){
    const client = await pool.connect()
    let task = undefined
    let array = []
    let result = ""
    try{

        const error = await client.query(`SELECT * FROM tareas WHERE id=${id}`)
        
        if(error){
            result.status(500).send("ERROR EN EL REPOSITORIO: ", error)
        }else{
            result.sendStatus(200)
        }

    }catch(err){
        console.error("ERROR EN LA CREACION DEL POST: ", err.message)
        result = err.message
    }finally{
        client.release()
    }
    if(result.rows){
        /*const {id, texto, created_at} = result.rows[0]
        task = new Task(id, texto, created_at)*/
        task = new Task(result.rows[0])
    }
    return result.rows
}

async function buscarTareas(){
    const client = await pool.connect()
    let result = ""
    let tasks = undefined
    try{

        result = await client.query("SELECT * FROM tareas")

    }catch(err){
        console.error("ERROR EN LA CREACION DEL POST: ", err.message)
        result = err.message
    }finally{
        client.release()
    }
        
    if(result && result.rows){
        tasks = result.rows.map((e) => new Task(e))
    }
    return tasks
}

export default {
    crearPost: crearPost,
    buscarTareaPorId: buscarTareaPorId,
    buscarTareas: buscarTareas
}