import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import Authroute from './Routes/AuthRoutes.js'
import NewEmployer from './Routes/NewEmployer.js'
import connectDB from './Config/database.js'
import Leaves from './Routes/LeavesRoutes.js'
import DepartmentCateory from './Routes/DepartmentCateoryRoutes.js'
import Term_Condition_Route from './Routes/Term&conditionRoutes.js'
import Dashboardoverview_Route from './Routes/DashBoardOverViewRoutes.js'
import Attandance_Router from './Routes/AttandanceRoutes.js'
const app =express()


app.use(express.json())
app.use(cors())
dotenv.config();
connectDB()
app.use('/api',Authroute);
app.use('/api/id',NewEmployer)
app.use('/api/Leaves',Leaves)
app.use('/api/dep',DepartmentCateory)
app.use('/api',Term_Condition_Route)
app.use('/api',Dashboardoverview_Route)
app.use('/api',Attandance_Router)

const PORT =process.env.PORT || 9000;
app.listen(PORT,()=>{
    console.log(`server is running on${PORT}`)
})



