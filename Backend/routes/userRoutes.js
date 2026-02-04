import express from 'express';
import { registerUser,loginUser,getActiveUser,deleteUser, updateUser, getUser } from '../controllers/userController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';


const router = express.Router();

// POST route to register user
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get("/fetch",getUser)
router.get("/active",authMiddleware,getActiveUser);
router.put("/update/:id",authMiddleware,updateUser);
router.delete('/:id', deleteUser);

export default router;
