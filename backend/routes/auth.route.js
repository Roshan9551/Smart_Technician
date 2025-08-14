import express from 'express';
import { login, logout, signup } from '../controllers/auth.controller.js';

const router = express.Router();

router.post("/signup/customer",signup);
router.post("/signup/technician",signup);
router.post("/signup/admin",signup);

router.post("/login", login);

router.post("/logout", logout);

export default router;