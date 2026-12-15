import { Router } from "express";

import ServiceController from "../controllers/ServiceController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/services" , ServiceController.GetAll)
router.get("/service/:id",ServiceController.GetOne)
router.post("/create", auth.authUser ,  ServiceController.Create);
router.patch("/edit/:id" , auth.authUser , ServiceController.editProduct)
router.delete("/delete/:id" , ServiceController.Delete)


export default router;
