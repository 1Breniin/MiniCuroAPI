import { Router } from "express";

const router = new Router();


router.get("/", (req, res) => {
    res.send("hello todos");
});

router.get("/:id", (req, res) => {
    const id = req.params.id;
    res.send("hello um so " + id);
});

router.post("/", (req, res) =>{
    const body = JSON.stringify(req.body)
    res.send("criei algo aqui." + body)
})

router.put("/:id", (req, res) => {
    const id = req.params.id;
    const body = JSON.stringify(req.body)
    res.send("Atualizei tudo" + id + " " + body);

})

router.patch("/:id", (req, res) => {
    const id = req.params.id;
    const body = JSON.stringify(req.body)
    res.send("Atualizei parcial" + id + " " + body);

})


router.delete("/:id", (req, res) => {
    const id = req.params.id;
    res.send("Atualizei tudo" + id);

})

export default router;
