import RepoTask from "../repositories/task_repository.mjs"
//SACAR USER, GAME, PRICE, PASSWORD

async function paginaPrincipal(req, res) {
  try {
    const catalog = await RepoTask.showCatalog();

    const user = req.body.user || null;
    let favourites = [];
    if (user) {
      favourites = await RepoTask.showFavourites(user);
    }

    res.json({
      catalog,
      favourites
    });
  } catch (err) {
    console.error("Error en paginaPrincipal", err);
    res.status(500).send("ERROR AL CARGAR LA PAGINA PRINCIPAL");
  }
}
async function showCatalog(req, res){
    const {catalog} = await RepoTask.showCatalog()
    if(catalog && catalog.rows){
        res.json(catalog)
    }else{
        res.status(500).send("ERROR: NO SE PUEDE MOSTRAR EL CATALOGO")
    }
}
async function showFavourites(req, res){
    const { user} = req.body;
    const {favourites} = await RepoTask.showFavourites(user)
    if(favourites && favourites.rows){
        res.json(favourites)
    }else{
        res.status(500).send("NO HAY FAVORITOS")
    }
}
async function priceCart(req, res){
    //REVISAR
    const { user, game, price, activate } = req.body;
    const {total} = await RepoTask.priceCart(user, game, price, activate)
    if(total && total.rows){
        res.json(total)
    }else{
        res.status(500).send("ERROR AL INCLUIR EN VENDIDOS")
    }
}
async function addFavourites(req, res){
    const { user, game, price} = req.body;
    const {addF} = await RepoTask.addFavourites(user, game, price)
    if(addF && addF.rows){
        res.json(addF)
    }else{
        res.status(500).send("ERROR AL INSERTAR EN FAVORITOS")
    }
}
async function createUser(req, res){
    const { user, passw} = req.body;
    const {createU} = await RepoTask.createUser(user, passw)
    if(createU && createU.rows){
        res.json(createU)
    }else{
        res.status(500).send("ERROR AL CREAR USUARIO")
    }
}
async function startSession(req, res){
    const { user, passw} = req.body;
    const {session} = await RepoTask.startSession(user, passw)
    if(session && session.rows){
        res.json(session)
    }else{
        res.status(500).send("NO SE ENCONTRO AL USUSARIO")
    }
}
export default {
    paginaPrincipal,
    startSession,
    createUser,
    addFavourites,
    priceCart,
    showCatalog,
    showFavourites
};