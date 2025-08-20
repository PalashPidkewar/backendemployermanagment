import express from 'express'
const router = express.Router();

import { isAuth } from '../Middleware/UserMiddleware.js'
import { verifyToken } from '../Middleware/AuthMiddlware.js';
import { getAbsentCount, getAllAttendance, getAttendanceByUser, getPresentCount, markAttendance } from '../Controllers/AttandanceControll.js';




router.post('/attandancemark', isAuth, markAttendance );
router.get('/getAll-attandance',verifyToken,getAllAttendance);
router.get('/get-AttendanceByUser',verifyToken,getAttendanceByUser)
router.get('/presentcount-byuser',verifyToken,getPresentCount)
router.get('/presentabsent-byuser',verifyToken,   getAbsentCount)



export default router;