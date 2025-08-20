import mongoose from "mongoose";

const Schema = mongoose.Schema;

const TermsAndConditionSchema = new Schema({
  Information: {
    type: String,
    required: true,
  },
  TC: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  ComapanyEmail: {
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserAuth",
    required: true,
  },
});

const termandcond = mongoose.model("TermsCond", TermsAndConditionSchema);
export default termandcond;
