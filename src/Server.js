import express from "express";
import cors from "cors";
import bodyParse from "body-parser";

const app = express();
app.use(cor());
app.use(bodyParse.json());

const notes =[
    {
        "id" : 1,
        "titile" : 'note 1',
        "description" : "discription 1"
    },
    {
        "id" : 2,
        "titile" : 'note 2',
        "description" : "discription 2"
    },
    {
        "id" : 3,
        "titile" : 'note 3',
        "description" : "discription 3"
    }
];
app.listen(4000,()=>{
    console.log("Server is Running on port 4000")
})
