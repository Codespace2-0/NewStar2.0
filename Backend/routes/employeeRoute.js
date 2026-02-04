import express from "express";
import multer from "multer";
import {
  addEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from "../controllers/employeeController.js";

const router = express.Router();
const upload = multer({ dest: "suppliers/" });

router.post("/add",upload.single("image"), addEmployee);
router.put("/:id", upload.single("image"),updateEmployee);
router.get("/", getAllEmployees);
router.get("/:id", getEmployeeById);
router.delete("/:id", deleteEmployee);

export default router;
