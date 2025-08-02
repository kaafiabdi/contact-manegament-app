import express from "express"
import control from "../controllers/control.js"

const router = express.Router()

router.post("/user/register", control.Register)
router.post("/user/login", control.login)
router.post("/contact/register", control.RegisterContact)
router.get("/contact/get", control.getContact)
router.put("/contact/update/:id", control.update)
router.delete("/contact/delete/:id", control.Delete)



export default router