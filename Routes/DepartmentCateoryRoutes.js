import express from 'express'
import {createDepartment,  DeleteCategoryDepartment, TotalDepartment, UpdateCateoryDepartment } from '../Controllers/Department.js'

import { verifyToken } from '../Middleware/AuthMiddlware.js';

const route =express.Router()


route.post('/addcaterory-department',verifyToken,createDepartment)
route.post('/addcaterory-department/deleted/:CategoryID',verifyToken,DeleteCategoryDepartment)
route.post('/addcaterory-department/:CateoryID',verifyToken,UpdateCateoryDepartment)
route.get('/total-department',verifyToken,TotalDepartment)
export default route
