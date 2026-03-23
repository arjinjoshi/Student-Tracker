import mongoose from "mongoose";
import {
  genderCategory,
  StudentDataRequest,
} from "../interfaces/studentTracker";

// interface IStudentData extends Document {
//     gender: genderCategory;
//     name: string;
//     address: string;
//     phoneNumber: string;
// }

export interface IStudentData extends StudentDataRequest, Document {}

const Genders: genderCategory[] = ["Male", "Female", "Non-Binary"];

const StudentDataSchema = new mongoose.Schema<IStudentData>(
  {
    name: { type: String, required: [true, "Name is required"] },
    address: { type: String, required: [true, "Address is required"] },
    phoneNumber: { type: String, required: [true, "Phone Number is requierd"] },
    gender: {
      type: String,
      enum: Genders,
      required: [true, "Gender is required"],
    },
    image_url: { type: String, required: [true, "Imgae URL is required"] },
  },
  {
    timestamps: true,
  }
);

const StudentDataModel = mongoose.model("student", StudentDataSchema);

export default StudentDataModel;
