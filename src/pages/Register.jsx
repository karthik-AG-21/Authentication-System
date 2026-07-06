import { useEffect, useState } from "react";
import axios from "axios";
import { findUser, registerUser } from "../services/authApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ValidationRegister } from "../utils/Validation.js";


function Register() {
    const [registerData, setRegisterData] = useState({ FullName: "", UserName: "", Email: "", Password: "", confirmPassword: "" })
    const [errors, setErrors] = useState({})

    const navigate = useNavigate()

    const handleChange = (e) => {
        const { name, value } = e.target;
        setRegisterData((prev) => ({ ...prev, [name]: value }))
    }

    useEffect(() => {
        console.log("validation error in state", errors);
    }, [errors]);

    async function handleSubmit(e) {
        e.preventDefault()


        // console.log(registerData.FullName)


        const validation = ValidationRegister(registerData);


        if (!validation.success) {
            console.log("validation is failed", validation.error)
            toast.error("check and enter the feilds properly")
            setErrors(validation.error)
            return
        } else {
            setErrors({});
            const res = await findUser(registerData.Email);

            const existingUser = res.data

            if (existingUser.length > 0) {
                setErrors({
                    Email: ["Email already exists so please login"]
                });
                toast.info("Email already exists so naviagted to login");
                navigate("/login")
                return;
            }


            console.log("validation completed sucessfully", validation.success)

            const { confirmPassword, ...otherData } = validation.data

            let userData = {
                ...otherData,
                createdAt: new Date().toISOString()
            }

            // const res = axios.post("http://localhost:5000/users",validation.data )

            console.log("stored error", errors)

            try {
                const res = await registerUser(userData)
                if (res) {
                    console.log("completed", res)
                    toast.success("your sign up process is completed")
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
                    <h2 className="mb-6 text-4xl font-bold">REGISTER FORM</h2>
                </div>

                <form className="flex  flex-col gap-6 shadow-md max-w-md px-16 py-4 bg-sky-400 rounded-sm" onSubmit={handleSubmit}>

                    <div className="flex flex-col gap-3">
                        <label htmlFor="FullName">fullName</label>

                        <input className="py-1 rounded-sm" type="text" name="FullName" id="fullName"
                            value={registerData.FullName} placeholder="Enter your fullName" onChange={handleChange} required />

                        <p className="text-red-800">{errors.FullName?.[0]}</p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <label htmlFor="UserName">UserName</label>

                        <input className="py-1 rounded-sm" type="text" name="UserName" id="name"
                            value={registerData.UserName} placeholder="Enter your Name" onChange={handleChange} required />

                        <p className="text-red-800">{errors.UserName?.[0]}</p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <label htmlFor="Email">Email</label>

                        <input className="py-1 rounded-sm" type="email" name="Email" id="Email"
                            value={registerData.Email} placeholder="Enter your Email" onChange={handleChange} required />

                        <p className="text-red-800">{errors.Email?.[0]}</p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <label htmlFor="Password">Password</label>

                        <input className="py-1 rounded-sm" type="password" name="Password" id="Password"
                            value={registerData.Password} placeholder="Enter your Password" onChange={handleChange} required />

                        <p className="text-red-800">{errors.Password?.[0]}</p>
                    </div>

                    <div className="flex flex-col w-full gap-3">
                        <label className="block" htmlFor="confirmPassword">Confirm Password</label>

                        <input className="py-1 rounded-sm " type="password" name="confirmPassword" id="confirm-password"
                            value={registerData.confirmPassword} placeholder="Enter your Confirm-password" onChange={handleChange} required />

                        <p className="text-red-800">{errors.confirmPassword?.[0]}</p>
                    </div>

                    <div className="flex flex-col justify-center  rounded-md">
                        <button className=" bg-blue-500 py-2 text-xl text-white" type="submit">Submit</button>
                        <button className="text-pink-500" type="button" onClick={()=>navigate("/login")}> if your already registered ! please login</button>
                    </div>

                </form>
            </div>
        </>
    )


}

export default Register;