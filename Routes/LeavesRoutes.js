import express from 'express'

import { applyLeave, getAllLeaveRequests, getLeaveStatusCounts, getMyLeaveRequests,  updateLeaveStatus } from '../Controllers/LeavesConto.js'
import { verifyToken } from '../Middleware/AuthMiddlware.js'
import { isAuth } from '../Middleware/UserMiddleware.js'


const route= express.Router()

route.post('/Leaves-emp',isAuth,applyLeave)
route.get('/getAll-empLeaves',verifyToken,getAllLeaveRequests)
route.post('/update-leaves-status/:leaveId', verifyToken, updateLeaveStatus)
route.get('/getmyleavesRequest',verifyToken,getMyLeaveRequests)
route.get('/leavestatuspendingcount',verifyToken,getLeaveStatusCounts)
export default route;

