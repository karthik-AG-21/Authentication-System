import axios from "axios";




const API = axios.create({
    baseURL : "http://localhost:3000/",
}) 


export const registerUser = (userData)=>{
    return API.post("/users", userData)
}


export const findUser = (Email)=>{
    return API.get(`/users?Email=${Email}`)
}

export const getUser = (id)=>{
    return API.get(`/users/${id}`)
}

export const updateUser = (id, data) => {
  return API.patch(`/users/${id}`, data);
};