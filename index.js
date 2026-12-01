const express = require("express");
const cors = require("cors");
const multer = require("multer");
const Joi = require("joi");
const app = express();
const mongoose = require("mongoose")
require("dotenv").config();
app.use(express.static("public"));
app.use(express.json());
app.use(cors());

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, "./public/images/");
    },
    filename: (req, file, cb) => {
      cb(null, file.originalname);
    },
  });
  
const upload = multer({ storage: storage });

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to mongodb..."))
  .catch((err) => console.error("could not connect to mongodb...", err));

const titleSchema = new mongoose.Schema({
    name:String,
    year:Number,
    count:String,
    type:String,
    rating:Number,
    status:String,
    cover:String,
    coverfull:String,
    genre:String,
    description:String,
    trailer:String,
});

const Title = mongoose.model("Title",titleSchema);

app.get("/api/titles", async (req,res)=>{
    const titles = await Title.find()
    res.send(titles);
});

app.get("/api/titles/:id", async (req,res)=>{
  const foundTitle = await Title.findById(req.params.id);
  res.send(foundTitle);
});

app.post("/api/titles", upload.fields([{name: "cover"},{name: "coverfull"}]), async (req,res)=>{
    console.log("In POST")

    const cover = req.files?.cover ? `images/${req.files.cover[0].filename}` : "";
    const coverfull = req.files?.coverfull ? `images/${req.files.coverfull[0].filename}` : "";

    const title = new Title({
    name:req.body.name,
    year:Number(req.body.year),
    count:req.body.count,
    type:req.body.type,
    rating:Number(req.body.rating),
    status:req.body.status,
    cover,
    coverfull,
    genre:req.body.genre,
    description:req.body.description,
    trailer:req.body.trailer,
});

    console.log(title.toObject())

    const result = validatetitle(title.toObject());

    if(result.error) {
        console.log("Error in validation")
        res.status(400).send(result.error.details[0].message);
        return
    }

    console.log("Validation Passed")

    const newTitle = await title.save();

    res.status(200).send(newTitle);
})


app.put("/api/titles/:id", upload.fields([{name: "cover"},{name: "coverfull"}]), async (req,res)=>{
    console.log("In put")

    const existingTitle = await Title.findById(req.params.id);

    const cover = req.files?.cover ? `images/${req.files.cover[0].filename}` : existingTitle.cover;
    const coverfull = req.files?.coverfull ? `images/${req.files.coverfull[0].filename}` : existingTitle.coverfull;

    const fieldsToUpdate = {
        name : req.body.name,
        year : Number(req.body.year),
        count : req.body.count,
        type : req.body.type,
        rating : Number(req.body.rating),
        status : req.body.status,
        cover : cover,
        coverfull : coverfull,
        genre : req.body.genre,
        description : req.body.description,
        trailer : req.body.trailer
    }

    const result = validatetitle(fieldsToUpdate);

    if(result.error) {
        console.log("Error in validation")
        res.status(400).send(result.error.details[0].message);
        return
    }

    console.log("Validation Passed") 

    const success = await Title.updateOne({_id:req.params.id},fieldsToUpdate)

    if (!success) {
        res.status(404).send("Title not Found");
        return;
    }

    const title = await Title.findById(req.params.id);


    res.status(200).send(title);
    console.log(title)
})


app.delete("/api/titles/:id", async (req,res)=>{

    const foundTitle = await Title.findByIdAndDelete(req.params.id)

    if (!foundTitle){
        res.status(404).send("The title you want to modify is not avaliable")
        return
    }

    res.status(200).send(foundTitle)
})

const validatetitle = (title) => {
    const schema = Joi.object({
        _id:Joi.allow(""),
        name:Joi.string().min(3).required(),
        year:Joi.number().min(1900).required(),
        count:Joi.string().required(),
        type:Joi.string().required(),
        rating:Joi.number().min(0).required(),
        status:Joi.string().required(),
        cover:Joi.required(),
        coverfull:Joi.required(),
        genre:Joi.string().min(5).required(),
        description:Joi.string().min(100).required(),
        trailer:Joi.string().allow(""),
    })
    return schema.validate(title)
}

//listen for incoming requests
app.listen(3001, ()=>{
  console.log("Server is up and running");
});