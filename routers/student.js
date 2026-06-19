import express, { Router } from "express";
import { create,updateApi,read,delet} from "../controller/student.js";
const StudentRouter = express.Router();

StudentRouter.post("/create",create);
StudentRouter.get("/read",read);
StudentRouter.patch("/status-update/:id",updateApi);
StudentRouter.delete("/delete/:id",delet);

export default  StudentRouter