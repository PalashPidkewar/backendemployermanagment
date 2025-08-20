import bcrypt from "bcrypt";
import UserAuth from "../models/Authmodels.js";
import NewEmployer from "../models/NewEmployer.js";

// Add new employer by admin panel
export const addNewEmployer = async (req, res) => {
  try {
    const {
      Name,
      Email,
      Password,
      role, // should be 'user'
      EmployerID,
      DOB,
      Gender,
      MarriedStatus,
      Designation,
      Department,
      Salary,
    } = req.body;

    // Check for duplicate email in AuthUser
    const existing = await UserAuth.findOne({ Email });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Email already exists in auth system" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(Password, 10);

    // Save auth info
    const newAuth = new UserAuth({
      Name,
      Email,
      password: hashedPassword,
      role: role || "user", // default to 'user' if not passed
    });

    await newAuth.save();
    console.log(newAuth)
    // Save detailed employer info
    const newEmployer = new NewEmployer({
      Name,
      Email,
      EmployerID,
      DOB,
      Gender,
      MarriedStatus,
      Designation,
      Department,
      Salary,
    });

    await newEmployer.save();

    res.status(201).json({ message: "Employer added successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating employer", error: error.message });
  }
};




// Get all employers
export const getAllEmployers = async (req, res) => {
  try {
    const employers = await NewEmployer.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json({ count: employers.length, data: employers });
  } catch (error) {
    res.status(500).json({ message: "Error fetching employers", error: error.message });
  }
};


export const searchEmp = async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({ message: "Please provide a name to search" });
    }

    // Case-insensitive, partial match using regex
    const searchResults = await NewEmployer.find({
      Name: { $regex: name, $options: "i" }
    });

    res.status(200).json({ count: searchResults.length, data: searchResults });
  } catch (error) {
    res.status(500).json({ message: "Error searching employer", error: error.message });
  }
};


export const updateEmployer = async (req, res) => {
  try {
    const { id } = req.params; // id from URL
    const {
      Name,
      Email,
      EmployerID,
      DOB,
      Gender,
      MarriedStatus,
      Designation,
      Department,
      Salary,
    } = req.body;

 
    const existingEmployer = await NewEmployer.findById(id);
    if (!existingEmployer) {
      return res.status(404).json({ message: "Employer not found" });
    }

   
    existingEmployer.Name = Name || existingEmployer.Name;
    existingEmployer.Email = Email || existingEmployer.Email;
    existingEmployer.EmployerID = EmployerID || existingEmployer.EmployerID;
    existingEmployer.DOB = DOB || existingEmployer.DOB;
    existingEmployer.Gender = Gender || existingEmployer.Gender;
    existingEmployer.MarriedStatus = MarriedStatus || existingEmployer.MarriedStatus;
    existingEmployer.Designation = Designation || existingEmployer.Designation;
    existingEmployer.Department = Department || existingEmployer.Department;
    existingEmployer.Salary = Salary || existingEmployer.Salary;

    // Save updated employer
    await existingEmployer.save();

    res.status(200).json({ message: "Employer updated successfully", data: existingEmployer });
  } catch (error) {
    res.status(500).json({ message: "Error updating employer", error: error.message });
  }
};


export const getSingleEmployerViewData = async (req, res) => {
  try {
    const { id } = req.params;

    const employer = await NewEmployer.findById(id);

    if (!employer) {
      return res.status(404).json({ message: "Employer not found" });
    }

    res.status(200).json({ data: employer });
  } catch (error) {
    res.status(500).json({ message: "Error fetching employer", error: error.message });
  }
};






