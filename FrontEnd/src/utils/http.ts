import axios from "axios";

const http = axios.create({
    baseURL: "http://localhost:3000/api",
    headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-cache" // if there's is updated data then only refresh the webpage instead of not modified 304 status 
    }
})

// interceptors for axios acts as a middleware just like in backend
http.interceptors.response.use( response => response.data,
     error => {
    const message = error.response.message || "Something went wrong";

    return Promise.reject(new Error(message));
    }
)

export default http;