
import mongoose from "mongoose";

const Schema = mongoose.Schema;

const Leaves = new Schema(
  {


    LeavesType: {
      type: String,
      enum: ["Sick Leaves", "Annual Leaves", "Casual Leaves"],
      required: true,
    },
    fromDate: { type: Date, required: true },
    toDate: { type: Date, required: true },
    description: { type: String, trim: true },
    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected"],
      default: "Pending",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserAuth",
      required: true,
    },

    name: { type: String },
    email: { type: String },
  },
  { timestamps: true }
);

const LeaveModel = mongoose.model("Leaves", Leaves);
export default LeaveModel;



// import mongoose from "mongoose";

// const Schema = mongoose.Schema;

// const Leaves = new Schema(
//   {
//     LeavesType: {
//       type: String,
//       enum: ["Sick Leaves", "Annual Leaves", "Casual Leaves"],
//       required: true,
//     },
//     fromDate: {
//       type: Date,
//       required: true,
//     },
//     toDate: {
//       type: Date,
//       required: true,
//     },
//     description: {
//       type: String,
//       trim: true,
//     },
//     status: {
//       type: String,
//       enum: ["Pending", "Accepted", "Rejected"],
//       default: "Pending",
//     },
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "UserAuth",
//       required: true,
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// const LeaveModel = mongoose.model("Leaves", Leaves);
// export default LeaveModel;
