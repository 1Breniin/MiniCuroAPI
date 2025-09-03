import express from "express";

const app = express();
app.use(express.json());

app.get("/hello", (req, res) => {
    res.send("hello todos");
});

app.get("/hello/:id", (req, res) => {
    console.log(req.params.id);
    res.send("hello um so");
});

app.post("/hello", (req, res) =>{
    console.log(req.body);
    res.send("criei algo aqui.")
})

app.listen (3000, () => {
    console.log("Escutando a porta 3000");
});