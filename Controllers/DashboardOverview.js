import UserAuth from "../models/Authmodels.js";
import NewEmployer from "../models/NewEmployer.js";
export const DashboardTotalEmployers = async (req, res) => {
  try {
   
    const userCount = await UserAuth.countDocuments({ role: "user" });

    res.status(200).json({
      msg: "Total users with role 'user' fetched successfully",
      totalUsers: userCount,
    });
  } catch (error) {
    res.status(500).json({
      msg: "Error fetching user count",
      error: error.message,
    });
  }
};




export const DashboardTotalEmployersSalary = async (req, res) => {
  try {
    // MongoDB aggregation to sum all salaries
    const result = await NewEmployer.aggregate([
      {
        $group: {
          _id: null,
          totalSalary: { $sum: "$Salary" },
        },
      },
    ]);

    const totalSalary = result.length > 0 ? result[0].totalSalary : 0;

    res.status(200).json({
      msg: "Total employer salary calculated successfully",
      totalSalary: totalSalary,
    });
  } catch (error) {
    res.status(500).json({
      msg: "Error calculating total salary",
      error: error.message,
    });
  }
};





