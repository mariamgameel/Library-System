require ("dotenv").config();
const express = require ("express");
const mongoose = require ("mongoose");
const main = express();
main.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
.then(()=>console.log("Connected to libraryDB"))
.catch(err=>console.error("Could not connect",err));
const port = process.env.PORT || 3000;
main.get("/",(req,res)=>{
    res.send(`server is running on port${port}`);
});


main.post("/api/books",async(req,res)=>{
    try{
        const book = new Book(req.body);
        await book.save();
        res.status(201).json(book);
    } catch(err){
        res.status(400).json({error:err.message});
    }
});
main.get("api/books",async(req,res)=>{
    try{
        const books = await Book.find().populate("author");
        res.json(books);
    } catch(err){
        res.status(500).json({error:err.message});
    }
});

main.listen(port,()=>{
    console.log(`server is running on port${port}`);
});