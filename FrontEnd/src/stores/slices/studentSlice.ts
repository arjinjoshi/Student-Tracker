
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { genderCategory, StudentData } from "../../interfaces/studentTrackerInterface";
import { create, deleteById, fetchAll, fetchById, fetchByGender, update } from "../../api/studentTracker";

interface StudentDataState {
    students: StudentData[];
    loading: boolean;
    error: boolean;
}

const initialState: StudentDataState = {
    students: [],
    loading: true,
    error: false
}

export const fetchAllStudents = createAsyncThunk("students/fetchAllStudents", async () => {
    const { data } = await fetchAll();

    return data;
})

export const createStudent = createAsyncThunk("students/createStudent", async (data: Omit<StudentData, "_id">) => {
    const { data: createStudent} = await create(data);
    
    return createStudent;
})

export const updateStudent = createAsyncThunk("student/updateStudent", async ( student: StudentData) => {
    const {_id, ...data } = student;
    const { data: updateStudent } = await update(_id, data);

    return updateStudent;
})

export const deleteStudent = createAsyncThunk("students/deleteStudent", async (id: string) => {
    const response = await deleteById(id);

    return response;
})

export const fetchStudentById = createAsyncThunk("students/fetchStudentById", async ( id: string) => {
    const { data: student } = await fetchById(id);

    return student;
})

export const fetchStudentByGender = createAsyncThunk("students/fetchStudentByGender", async ( gender: genderCategory) => {
    const { data: students } = await fetchByGender(gender);

    return students;
})

const studentSlice = createSlice({
    name: "student",
    initialState,
    reducers: {},
    extraReducers: ( builder ) => {
        builder.addCase(fetchAllStudents.pending, (state) => {
            state.loading = true;
            state.error = false;
        })
        builder.addCase(fetchAllStudents.fulfilled, (state, action) => {
            state.loading = false;
            state.error = false;
            state.students = action.payload;
        })
        builder.addCase(fetchAllStudents.rejected, (state) => {
            state.loading = false;
            state.error = true;
        })
        builder.addCase(fetchStudentByGender.pending, (state) => {
            state.loading = true;
            state.error = false;
        })
        builder.addCase(fetchStudentByGender.fulfilled, (state, action) => {
            state.loading = false;
            state.error = false;
            state.students = action.payload;
        })
        builder.addCase(fetchStudentByGender.rejected, (state) => {
            state.loading = false;
            state.error = true;
        })
        builder.addCase(fetchStudentById.pending, (state) => {
            state.loading = true;
            state.error = false;
        })
        builder.addCase(fetchStudentById.fulfilled, (state, action) => {
            const index = state.students.findIndex(student => student._id === action.payload._id )
            if(index !== -1){
                state.students[index] = action.payload;
            }else{
                state.students.push(action.payload);
            }
            state.error = false;
        })
        builder.addCase(fetchStudentById.rejected, (state) => {
            state.loading = false;
            state.error = true;
        })
        builder.addCase(createStudent.fulfilled, (state, action) => {
            state.loading = false;
            state.error = false;
            state.students.push(action.payload);
        })
        builder.addCase(createStudent.rejected, (state) => {
            state.loading = false;
            state.error = true;
        })
        builder.addCase(updateStudent.fulfilled, (state, action) => {
            state.loading = false ;
            const index = state.students.findIndex( s => s._id === action.payload._id);
            if(index !== -1){
                state.students[index] = action.payload;
            }{
                state.error = true; 
            }
        })
        builder.addCase(updateStudent.rejected, (state) => {
            state.loading = false;
            state.error = true;   
        })
        builder.addCase(deleteStudent.fulfilled, (state, action) => {
            state.students = state.students.filter( s => s._id !== action.meta.arg );
        })
        builder.addCase(deleteStudent.rejected, (state) => {
           state.loading = false;
           state.error = true;
        })
    }
})

export default studentSlice.reducer;