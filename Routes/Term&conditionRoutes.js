import { Term_condtion, Termandconditionupdate, TermConditiondelete, Viewtermandcondition } from "../Controllers/Terms&Condition.js";


import express from 'express'
import { verifyToken } from "../Middleware/AuthMiddlware.js";
import { isAuth } from "../Middleware/UserMiddleware.js";

const Route= express.Router()

Route.post('/TermandCondition_add',verifyToken,Term_condtion);
Route.post('/TermandCondition_update/:id',verifyToken,Termandconditionupdate);
Route.post('/TermandCondition-deleted/:id',verifyToken,TermConditiondelete);
Route.get('/View_Termandcondition',isAuth,Viewtermandcondition);
export default Route;