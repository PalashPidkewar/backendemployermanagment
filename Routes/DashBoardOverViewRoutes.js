import express from 'express'
import { DashboardTotalEmployers, DashboardTotalEmployersSalary } from '../Controllers/DashboardOverview.js';
import { verifyToken } from '../Middleware/AuthMiddlware.js';

const route = express.Router();


route.get('/dashboard-total-employer',verifyToken,  DashboardTotalEmployers);
route.get('/dashboard-total-salary-pay',verifyToken,DashboardTotalEmployersSalary);

export default route;


