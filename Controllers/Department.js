import DepartmentModel from "../models/Department.js";

export const createDepartment = async (req, res) => {
  try {
    const { Category } = req.body; // ✅ Fix this line

    if (!Category) {
      return res.status(400).json({ msg: "Please provide a category" });
    }

    const newDepartment = await DepartmentModel.create({
      Category,
    });

    return res.status(201).json({
      msg: "Department created successfully",
      data: newDepartment,
    });
  } catch (error) {
    console.error("Error creating department:", error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};





export const DeleteCategoryDepartment = async (req, res) => {
  try {
    const { CategoryID } = req.params

    if (!CategoryID) {
      return res.status(400).json({ msg: "CategoryID is required" });
    }

    const deletedCategory = await DepartmentModel.findByIdAndDelete(CategoryID);

    if (!deletedCategory) {
      return res.status(404).json({ msg: "Category not found or already deleted" });
    }

    return res.status(200).json({
      msg: "Category deleted successfully",
      data: deletedCategory,
    });
  } catch (error) {
    console.error("Error deleting department category:", error);
    return res.status(500).json({ msg: "Internal server error" });
  }
};

export const UpdateCateoryDepartment = async (req, res) => {
  try {
    const { CateoryID } = req.params;
    const UpdateDep = req.body;

    const UpdateCategory = await DepartmentModel.findByIdAndUpdate(
      CateoryID,
      UpdateDep,
      { new: true } // returns the updated document
    )
    if (!UpdateCategory) {
      return res.status(400).json({ msg: "Cateory is not found" });
    }

    return res.status(200).json({
      msg: "suceessfull updated Category",
      UpdateCategory,
    })

  } catch (error) {
    console.error("Error Updating department category:", error);
    return res.status(500).json({ msg: "Internal server error" });
  }
};

export const TotalDepartment = async (req, res) => {
  try {
    const TotalDepartments = await DepartmentModel.find()

    const count = TotalDepartments.length;

    res.status(200).json({
      msg: "Departments fetched",
      total: count,
      data: TotalDepartments,
    });
  } catch (error) {
    console.error("Error Totaldepartment department category:", error);
    return res.status(500).json({ msg: "Internal server error" });
  }
}

