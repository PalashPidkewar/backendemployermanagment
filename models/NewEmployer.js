// import mongoose from "mongoose";

// const Schema =  mongoose.Schema;

// const NewEmp = new Schema({

//     Name: {
//         type: String,
//     },
//     Email: {
//         type: String,
//     },
//     EmployerID: {
//         type: String,
//         required: true,
//         validate: {
//             validator: function (v) {
//                 return /^\d{7}$/.test(v); // Only 7 digits
//             },
//             message: props => `${props.value} is not a valid 7-digit EmployerID!`
//         }
//     },
//     DOB: {
//         type: Date,
//         required: true,
//     },
//     Gender: {
//         type: String,
//         enum: ["Male", "Female", "Other"],
//         required: true,
//     },
//     MarriedStatus:{
//         type:String,
//         enum: ["Married" , "Unmarried"]
//     },
//     Designation:{
//         type:String,
//     },
//     Department:{
//         type:String,
//         enum:["IT","HR","Staff","Intern"]
//     },
//     Salary:{
//         type:Number,
//     },
//     Password:{
//         type:String,
//     },
//     Role:{
//         type:String,
//         enum:["user", "admin"]
//     }





// })
// const NewEmployer = mongoose.model('NewEmpl', NewEmp);

// export default NewEmployer


import mongoose from "mongoose";

const Schema = mongoose.Schema;

const NewEmp = new Schema({
  Name: {
    type: String,
  },
  Email: {
    type: String,
  },
  EmployerID: {
    type: String,
    required: true,
    validate: {
      validator: function (v) {
        return /^\d{7}$/.test(v); // Only 7 digits
      },
      message: (props) => `${props.value} is not a valid 7-digit EmployerID!`,
    },
  },
  DOB: {
    type: Date,
    required: true,
  },
  Gender: {
    type: String,
    enum: ["Male", "Female", "Other"],
    required: true,
  },
  MarriedStatus: {
    type: String,
    enum: ["Married", "Unmarried"],
  },
  Designation: {
    type: String,
  },
  Department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department", // ✅ reference to DepartmentModel
    required: true,
  },
  Salary: {
    type: Number,
  },
  Password: {
    type: String,
  },
  Role: {
    type: String,
    enum: ["user", "admin"],
  },
});

const NewEmployer = mongoose.model("NewEmpl", NewEmp);

export default NewEmployer;
