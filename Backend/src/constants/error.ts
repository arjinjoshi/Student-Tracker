import { NotFound } from "../interfaces/error";

export const NotFoundError = (message?: string): NotFound => {
    return{
        message: message || "Student not found",
        status: 404
    }
}