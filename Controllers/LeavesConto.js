import LeavseModel from "../models/LeavesModels.js";


//Employer apply laeves


export const applyLeave = async (req, res) => {
    try {
        const { LeavesType, fromDate, toDate, description } = req.body;

        const leave = await LeavseModel.create({

            
            LeavesType,
            fromDate,
            toDate,
            description,
            user: req.user._id,
            name: req.user.Name,
            email: req.user.Email,
        });

        res.status(201).json({ message: "Leave applied successfully", leave });
    } catch (error) {
        res.status(500).json({ message: "Error applying leave", error });
    }
};


//Admin proved leaves



export const getAllLeaveRequests = async (req, res) => {
    try {
        const leaves = await LeavseModel.find()
            //   .populate("user", "name email") // Fetch user details (only Name & Email)
            .select("name email status description ")
            .sort({ createdAt: -1 }); // Optional: sort newest first

        res.status(200).json(leaves);
    } catch (error) {
        res.status(500).json({ message: "Error fetching leaves", error });
    }
};



// 👑 Admin: Approve or reject leave

export const updateLeaveStatus = async (req, res) => {
    try {
        const { leaveId } = req.params;
        const { status } = req.body;

        // Validate status
        if (!["Accepted", "Rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        // Find and update the leave record
        const leave = await LeavseModel.findByIdAndUpdate(
            leaveId,
            { status },
            { new: true }
        ).populate("name email");

        // If no leave found
        if (!leave) {
            return res.status(404).json({ message: "Leave not found" });
        }

        // Success
        res.status(200).json({ message: `Leave ${status}`, leave });
    } catch (error) {
        console.error("Update Leave Status Error:", error);
        res.status(500).json({ message: "Error updating leave status", error: error.message });
    }
};


export const getMyLeaveRequests = async (req, res) => {
  try {
    const userId = req.user._id; // 👈 from verifyToken
  console.log("🔍 Logged in user ID:", req.user._id);
    const leaves = await LeavseModel.find({ user: userId }).sort({ createdAt: -1 });
   console.log("📝 Found Leaves:", leaves); // add this
    if (!Array.isArray(leaves)) {
      return res.status(500).json({ message: "Unexpected response format" });
    }

    res.status(200).json({ count: leaves.length, leaves });
  } catch (error) {
    console.error("Error fetching user's leaves:", error);
    res.status(500).json({ message: "Failed to fetch your leave requests", error: error.message });
  }
};




export const getLeaveStatusCounts = async (req, res) => {
  try {
    const results = await LeavseModel.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Convert grouped results into a cleaner object
    const statusCounts = results.reduce((acc, cur) => {
      acc[cur._id] = cur.count;
      return acc;
    }, {});

    res.json({
      success: true,
      data: {
        Pending: statusCounts.Pending || 0,
        Accepted: statusCounts.Accepted || 0,
        Rejected: statusCounts.Rejected || 0
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
