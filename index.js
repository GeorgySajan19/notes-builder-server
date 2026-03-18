//1 import json server
const jsonServer = require('json-server')

//2 create app
const reactnoteServer = jsonServer.create()

//3 create router
const router = jsonServer.router('db.json')

//4 middleware
const middleware = jsonServer.defaults()

//5 port
const PORT = 3000

//6 use middleware
reactnoteServer.use(middleware)
reactnoteServer.use(jsonServer.bodyParser)
reactnoteServer.use(router)

//7 run server
reactnoteServer.listen(PORT,()=>{
    console.log("Notes server running on port", PORT);
})