import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import StudentRouter from "./routers/student.js";
const app = express();
app.use(express.json());
app.use(cors({origin:"http://localhost:3000"})); 
app.use("/student",StudentRouter)


mongoose.connect("mongodb://localhost:27017/students")
  .then(() => {
    app.listen("5000", () => {
      console.log("server is runnig in port 5000");
    });
    console.log("data is connected");
  })
  .catch((error) => {
    console.log("datbase is not conected");
  });