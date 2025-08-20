import express from 'express'
const route = express.Router()
import { verifyToken } from '../Middleware/AuthMiddlware.js';
import { addNewEmployer, getSingleEmployerViewData, updateEmployer } from '../Controllers/NewEmployerCont.js';
import { getAllEmployers } from '../Controllers/NewEmployerCont.js';
 import { searchEmp } from '../Controllers/NewEmployerCont.js';
 
route.post('/new-emp',verifyToken,addNewEmployer)
route.get('/view-emp',verifyToken,getAllEmployers)
route.get('/search-emp',verifyToken,searchEmp)
route.post('/update-data-emp',verifyToken,updateEmployer);
route.get('/view-all-dta/:id',verifyToken,getSingleEmployerViewData)

export default route;