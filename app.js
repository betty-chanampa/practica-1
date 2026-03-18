const Database = require("better-sqlite3")
const express = require("express")
const app =express()
const db = new Database("./productos.db")

db.exec(`
    CREATE TABLE IF NOT EXISTS productos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT,
        stock INTGER,
        precio REAL

    )
`)

const count = db.prepare("SELECT COUNT(*) as total FROM productos").get()
if (count.total === 0) {
    const insert = db.prepare("INSERT INTO productos (nombre ,stock,precio) VALUES (?,?,?)");
    insert.run("mous", 50, 10000.0)
    insert.run("teclado", 50, 15000.0)
    insert.run("monitor", 50, 50000.0)

}



//const select = db.prepare("SELECT * FROM productos")
//console.log(select.all())
app.get("/productos",(req,res)=>{
    const datos=db.prepare("SELECT * FROM productos").all()
    res.json(datos)

})
app.get("/productos/:id",(req,res)=>{
    const id =req.params.id
    const datos=db.prepare("SELECT * FROM productos WHERE id=?").get(id)
    res.json(datos)

})
app.listen(3000,()=>{
    console.log("servidor escuchando puerto 3000")
})