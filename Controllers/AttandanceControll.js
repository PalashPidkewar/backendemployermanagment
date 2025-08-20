import attendanceModel from "../models/Attandancemodels.js";

// ✅ Mark Attendance (Present or Absent)
export const markAttendance = async (req, res) => {
  try {
    const { status } = req.body;

    const today = new Date();
    today.setHours(0, 0, 0, 0); 

    const existingAttendance = await attendanceModel.findOne({
      user: req.user._id,
      date: {
        $gte: today,
        $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000),
      },
    });

    if (existingAttendance) {
      return res.status(400).json({ message: 'Attendance already marked for today' });
    }

    const attendance = new attendanceModel({ 
      user: req.user._id, 
       username: req.user.Name,
       email:req.user.Email,
      status 
    });
    
    await attendance.save();

    res.status(201).json({ message: `Attendance marked as ${status}`, attendance });
  } catch (error) {
    res.status(500).json({ message: 'Error marking attendance', error: error.message });
  }
};


// ✅ Get All Attendance
export const getAllAttendance = async (req, res) => {
  try {
    const records = await attendanceModel.find().select('user username email  status ');
    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching attendance records', error: error.message });
  }
};


// ✅ Get Attendance by User
export const getAttendanceByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const records = await Attendance.find({ user: userId }).populate('user', 'Name Email');
    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user attendance', error: error.message });
  }
};

// ✅ Get Present Count


export const getPresentCount = async (req, res) => {
  try {
    const count = await attendanceModel.countDocuments({ status: 'present' });
    res.status(200).json({ presentCount: count });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching present count', error: error.message });
  }
};


// ✅ Get Absent Count
export const getAbsentCount = async (req, res) => {
  try {
    const count = await attendanceModel.countDocuments({ status: 'absent' });
    res.status(200).json({ absentCount: count });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching absent count', error: error.message });
  }
};


//getall present today
export const getPresentTodaycount = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // start of today

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1); // end of today

    const count = await attendanceModel.countDocuments({
      status: 'present',
      date: {
        $gte: today,
        $lt: tomorrow
      }
    });

    res.status(200).json({ presentToday: count });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching today\'s present count', error: error.message });
  }
};

//get allAbsent today 
export const getAbsentTodayCount = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const count = await attendanceModel.countDocuments({
      status: 'absent',
      date: {
        $gte: today,
        $lt: tomorrow
      }
    });

    res.status(200).json({ absentToday: count });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching today\'s absent count', error: error.message });
  }
};


//getunmarked attandance count
import UserAuth from "../models/Authmodels.js";


export const getUnmarkedAttendanceCount = async (req, res) => {
  try {
    // 1. Get today's date range
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // 2. Get all user IDs (role: 'user')
    const allUsers = await UserAuth.find({ role: 'user' }).select('_id Name Email');
    const allUserIds = allUsers.map(user => user._id.toString());

    // 3. Get user IDs who have marked attendance today
    const markedToday = await attendanceModel.find({
      date: { $gte: today, $lt: tomorrow }
    }).select('user');
    const markedUserIds = markedToday.map(a => a.user.toString());

    // 4. Find users who didn't mark attendance
    const notMarkedUserIds = allUserIds.filter(id => !markedUserIds.includes(id));

    // 5. Filter their details (optional)
    const notMarkedUsers = allUsers.filter(user => notMarkedUserIds.includes(user._id.toString()));

    res.status(200).json({
      unmarkedCount: notMarkedUserIds.length,
      users: notMarkedUsers
    });

  } catch (error) {
    res.status(500).json({ message: 'Error getting unmarked attendance users', error: error.message });
  }
};

// upper ke api last unne ke routes add kerna h 

