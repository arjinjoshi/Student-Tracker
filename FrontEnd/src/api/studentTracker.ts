import type { genderCategory, StudentData } from "../interfaces/studentTrackerInterface";
import http from "../utils/http";

export const fetchAll = () => {
    return http.get("/studentTracker");
}

export const fetchByGender = (gender: genderCategory) => {
    return http.get(`/studentTracker`, {
        params: {
            gender: gender
        }
    });
}

export const fetchById = (id: string) => {
    return http.get(`/studentTracker/${id}`);
}

export const deleteById = (id: string) => {
    return http.delete(`/studentTracker/${id}`);
}

export const create = (data: Omit<StudentData, "_id">) => {
    return http.post("/studentTracker", data);
}

export const update = (id: string, data: Omit<StudentData, "_id">) => {
    return http.put(`/studentTracker/${id}`, data);
}