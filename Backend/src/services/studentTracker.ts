import { after } from "node:test";
import {
  StudentDataRequest,
  StudentDataUpdate,
} from "../interfaces/studentTracker";
import StudentDataModel from "../models/student";
import { NotFoundError } from "../constants/error";


export const fetchAll = async (req: any) => {
  const students = await StudentDataModel.find();

  const { gender } = req;

  if (gender) {
    return students.filter((s) => s.gender === gender);
  }
  return students;
};

export const createStudent = async (newStudent: StudentDataRequest) => {
  const student = StudentDataModel.create(newStudent);

  return student;
};

export const updateStudent = async (  id: string,
  updatedStudentInfo: StudentDataUpdate

) => {
  
    const updatedStudent = await StudentDataModel.findByIdAndUpdate(id, {
        $set: updatedStudentInfo
    }, {
      returnDocument: "after",
      runValidators: true
    });
  if(!updateStudent){
    throw NotFoundError();
  }

  return updatedStudent;

};

export const deleteStudent = async (id: string) => {

    const deletedStudent = await StudentDataModel.findByIdAndDelete(id);
    
    if(!deletedStudent){
        throw NotFoundError();
    }

};

export const fetchById = async (id: string) => {
  const student = await StudentDataModel.findById(id);
   
  if(!student){
    throw NotFoundError();
  }

  return student;
};
