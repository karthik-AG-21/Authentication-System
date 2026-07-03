import { useState } from "react";
import ValidationRegister from "../utils/Validation";
import axios from "axios";
import { registerUser } from "../services/authApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


function Register() {
    const [registerData, setRegisterData] = useState({ FullName: "", UserName: "", Email: "", Password: "", confirmPassword: "" })
    const [error, setError] = useState([])

    const navigate = useNavigate()

    const handleChange = (e) => {
        e.preventDefault();
        const { name, value } = e.target;
        setRegisterData((prev) => ({ ...prev, [name]: value }))
    }

    async function handleSubmit(e) {
        e.preventDefault()


        // console.log(registerData.FullName)


        const validation = ValidationRegister(registerData);


        if (!validation.success) {
            console.log("validation is failed", validation.error)
            setError(validation.error)
        } else {
            console.log("validation completed sucessfully", validation.success)

            const { confirmPassword, ...otherData } = validation.data

            let userData = {
                ...otherData,
                createdAt: new Date().toISOString()
            }

            // const res = axios.post("http://localhost:5000/users",validation.data )


            try {
                const res = await registerUser(userData)
                if (res) {
                    console.log("completed", res)
                    toast.success("completed")
                    navigate("/login")
                } else {
                    console.log("failed", res)
                    toast.error("failed")
                }
            } catch (error) {
                console.log(error)
            }







        }
    }




    return (
        <>
            <div className="   mt-8 min-h-screen flex flex-col items-center  ">

                <div className="">
                    <h2 className="mb-6 text-4xl">REGISTER FORM</h2>
                </div>

                <form className="flex  flex-col gap-6 shadow-md max-w-md p-10" onSubmit={handleSubmit}>

                    <div className="flex flex-col gap-3">
                        <label htmlFor="FullName">fullName</label>

                        <input className="py-1" type="text" name="FullName" id="fullName"
                            value={registerData.FullName} placeholder="Enter your fullName" onChange={handleChange} />

                        <p className="text-red-800"></p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <label htmlFor="UserName">UserName</label>

                        <input className="py-1" type="text" name="UserName" id="name"
                            value={registerData.UserName} placeholder="Enter your Name" onChange={handleChange} />

                        <p className="text-red-800"></p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <label htmlFor="Email">Email</label>

                        <input className="py-1" type="email" name="Email" id="Email"
                            value={registerData.Email} placeholder="Enter your Email" onChange={handleChange} />

                        <p className="text-red-800"></p> 
                    </div>

                    <div className="flex flex-col gap-3">
                        <label htmlFor="Password">Password</label>

                        <input className="py-1" type="password" name="Password" id="Password"
                            value={registerData.Password} placeholder="Enter your Password" onChange={handleChange} />

                        <p className="text-red-800"></p> 
                    </div>

                    <div className="flex flex-col w-full gap-3">
                        <label className="block" htmlFor="confirmPassword">Confirm Password</label>

                        <input className="py-1 " type="password" name="confirmPassword" id="confirm-password"
                            value={registerData.confirmPassword} placeholder="Enter your Confirm-password" onChange={handleChange} />

                        <p className="text-red-800"></p>     
                    </div>

                    <div className="flex flex-col justify-center border rounded-md bg-blue-500 py-2 text-xl text-white">
                        <button type="submit">Submit</button>
                    </div>

                </form>
            </div>
        </>
    )


}

export default Register;