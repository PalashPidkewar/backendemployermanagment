import termandcond from "../models/Terms&Condition.js";

// export const Term_condtion = async (req, res) => {
//        try {
//               const { Information, TC, date, ComapanyEmail } = req.body;
//               const Term_Conditioncreate = await termandcond.create(
//                      {
//                             Information: Information,
//                             TC: TC,
//                             date: new Date(date),
//                             ComapanyEmail: ComapanyEmail,
//                             user: req.user._id,

//                      })
//               await Term_Conditioncreate.save();
//               return res.status(200).json({ msg: "Term and Condition Update" }, Term_Conditioncreate)

//        } catch (error) {
//               res
//                      .status(500)
//                      .json({ message: "Error creating term and condition", error: error.message });
//        }
// }


// ✅ Only the creator (admin) can add once; others can't re-add

//yesme joo email daala fir voo he usse kerre db me nhii jaaiga 
export const Term_condtion = async (req, res) => {
       try {
              const { Information, TC, date, ComapanyEmail } = req.body;

              // Step 1: Find if Terms already exists for this company
              const existing = await termandcond.findOne({ ComapanyEmail });

              // Step 2: If exists, check if created by current user
              if (existing) {
                     // If same user trying to recreate => block it
                     if (existing.user.toString() === req.user._id) {
                            return res.status(400).json({
                                   msg: "You already created Terms & Conditions. You can only update or delete it.",
                            });
                     } else {
                            // If different user => also block
                            return res.status(403).json({
                                   msg: "Terms & Conditions already created by another admin. You cannot create it.",
                            });
                     }
              }

              // Step 3: If not exists, allow creation
              const created = await termandcond.create({
                     Information,
                     TC,
                     date: new Date(date),
                     ComapanyEmail,
                     user: req.user._id,
              });

              return res.status(201).json({
                     msg: "Terms & Conditions created successfully",
                     data: created,
              });
       } catch (error) {
              res.status(500).json({
                     message: "Error creating Terms & Conditions",
                     error: error.message,
              });
       }
};


export const Termandconditionupdate = async (req, res) => {
       try {
              const { id } = req.params;
              const { Information, TC, date, ComapanyEmail } = req.body;

              const updated = await termandcond.findByIdAndUpdate(
                     id,
                     {
                            Information,
                            TC,
                            date: new Date(date),
                            ComapanyEmail,
                     },
                     { new: true } // return updated doc
              );

              if (!updated) {
                     return res.status(404).json({ msg: "Term & Condition not found" });
              }

              res.status(200).json({ msg: "Term & Condition updated", data: updated });
       } catch (error) {
              res.status(500).json({
                     message: "Error updating term and condition",
                     error: error.message,
              });
       }
};

export const TermConditiondelete = async (req, res) => {
  try {
    const { id } = req.params; // ✅ Get id from URL params

    const existing = await termandcond.findById(id);

    if (!existing) {
      return res.status(404).json({ msg: "Terms & Condition not found" });
    }

    // ✅ Check: Only creator can delete it
    if (existing.user.toString() !== req.user._id) {
      return res.status(403).json({
        msg: "You are not authorized to delete this Terms & Condition",
      });
    }

    await termandcond.findByIdAndDelete(id); // ✅ Just delete — no need to save

    res.status(200).json({ msg: "Terms & Condition successfully deleted" });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting Terms & Condition",
      error: error.message,
    });
  }
};


export const Viewtermandcondition =async(req,res)=>{
  try {
        const viewTermandcondition = await termandcond.find()
        res.status(200).json({msg:"successfully view Term&condition",viewTermandcondition})
  } catch (error) {
       res.status(500).json({ message: "Error fetching leaves", error });
  }
}
