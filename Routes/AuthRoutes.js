import express from 'express'
const route = express.Router()


import { passwordReset } from '../Controllers/AuthConto.js';
import { Registration } from "../Controllers/AuthConto.js";
import { Login } from '../Controllers/AuthConto.js';
import { verifyToken } from '../Middleware/AuthMiddlware.js';
import { isAuth } from '../Middleware/UserMiddleware.js';






route.post('/register',Registration);
route.post('/login',Login);
route.post('/reset-pass', isAuth,verifyToken,passwordReset)

export default route;