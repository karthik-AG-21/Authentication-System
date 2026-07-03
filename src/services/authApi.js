import axios from "axios";




const API = axios.create({
    baseURL : "http://localhost:5000/",
}) 


export const registerUser = (userData)=>{
    return API.post("/users", userData)
}