import { Router } from "express";
import { getUser, loginUser, logoutUser, registerUser } from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/authenticate.js";

const authRouter = Router();

authRouter.post('/register', registerUser);
authRouter.post('/login', loginUser);
authRouter.post('/logout', authenticate, logoutUser);
authRouter.get('/get-me', authenticate, getUser);

export default authRouter;