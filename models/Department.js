import mongoose from "mongoose";

const DepartmentSchema = new mongoose.Schema({
  Category: {
    type: String,
    required: true, // optional but recommended
    trim: true,
  },
});

// Create model: model name should be singular; MongoDB auto-pluralizes it
const DepartmentModel = mongoose.model('Department', DepartmentSchema);

export default DepartmentModel;
