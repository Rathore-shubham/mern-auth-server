import express from "express"
import Item from "../models/Item.js"

const router = express.Router()


//get all items
router.get("/", async (req, res) => {
    

    const getItems = await Item.find()
    res.json(getItems)
})


//create item
router.post("/", async (req,res) => {
    const createItem = await Item.create(req.body)
    res.json(createItem)
})

//update item
router.put("/:id", async (req,res) => {
    const updateItem = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updateItem)
})


//delete item
router.delete("/:id", async (req,res) => {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "item deleted" })
})

export default router