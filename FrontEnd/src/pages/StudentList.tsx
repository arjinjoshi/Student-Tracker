import { useEffect } from "react";
import StudentCard from "../Components/StudentCard";
import { useAppDispatch, useAppSelector } from "../hooks/useStudent";
import { deleteStudent, fetchAllStudents } from "../stores/slices/studentSlice";



const StudentList = () => {

  const dispatch = useAppDispatch();
  const { students, loading, error } = useAppSelector( store => store.students);

  useEffect(() => {
    dispatch(fetchAllStudents())
  }, [dispatch])

  const deleteHandler = (id: string) => {
    dispatch(deleteStudent(id));
  }

  if(loading){
    return <div>Loading...</div>
 }

 if(error){
    return <div>Error in Student Detail View...</div>
 }



  return (
    <div className="flex flex-row flex-wrap ">
      {students.map((item) => (
        <StudentCard
          deleteHandler={deleteHandler}
          key={item._id}
          eachStudent={item}
        />
      ))}
    </div>
  );
};

export default StudentList;
