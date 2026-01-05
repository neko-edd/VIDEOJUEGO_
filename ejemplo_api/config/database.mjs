import {Pool} from "pg"

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    host: process.env.DB_HOST,
    max: 20 //CONEXIONES CONCURRENTES YA QUE USAMOS SOLO UN HILO

    //PODEMOS INCLUIR MAS INFORMACION
})

export default pool //LO EXPORTA SIN NOMBRE ASIGNADO POR _> DEFAULT