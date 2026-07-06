import { useEffect, useState } from "react";
import { validationLogin } from "../utils/Validation.js";
import { findUser } from "../services/authApi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


function Login() {
    const [loginData, setLoginData] = useState({Email: "", Password: ""})
    const [errors, setErrors] = useState({})

    const navigate = useNavigate()

    function handleChange(e) {
        let { name, value } = e.target;

        setLoginData((prev) => ({ ...prev, [name]: value }))

    }


    useEffect(()=>{
        console.log(errors)
    },[errors])




    async function handleSubmit(e) {
        e.preventDefault();

        let result = validationLogin(loginData)




        if (!result.success) {
            setErrors(result.error)
            console.log("validation error", result.error)
            toast.error("enter your login details properly")
            return
        } 
        setErrors({});

        const { Email, Password } = result.data



        try {

            let res = await findUser(Email)

            if (res.data.length === 0) {
                toast.error("User not found please register");
                // navigate("/");
                return;
            }

            // if (res) {
            //     // navigate("/Dashboard")

            // } else {
            //     console.log("user not existed")
            //     navigate("/")
            // }

            const user = res.data[0];

            if (res.data[0].Password !== Password) {
                toast.error("enter the correct password")
                return
            }
                localStorage.setItem("userId", user.id)
                toast.success("login completed")
                navigate("/Dashboard")
            


        } catch (error) {
            console.log("error while checking user", error)
            toast.error("somthing is wrong")
        }


    }




    return (
        <>
            <div className="flex flex-col items-center  m-3 gap-3">
                <div className="flex flex-col">
                    <h2 className="text-2xl font-bold">LOGIN NOW</h2>
                </div>
                <div>
                    <form className="flex flex-col gap-3 items-center shadow-lg p-6 bg-sky-300" onSubmit={handleSubmit}>

                        <div className="flex flex-col gap-3">

                            <label htmlFor="Email">Email</label>
                            <input type="email" className="border rounded-sm" value={loginData.Email} name="Email"
                                id="Email" placeholder="Enter Your Email" onChange={handleChange} />
                                <p>{errors?.Email}</p>

                        </div>
                        <div className="flex flex-col gap-3">

                            <label htmlFor="Password">Password</label>
                            <input type="Password" className="border rounded-sm" value={loginData.Password} name="Password"
                                id="Password" placeholder="Enter Your Password" onChange={handleChange} />
                                <p className="text-red-700">{errors?.Password}</p>

                        </div>
                        <div className="flex flex-col gap-">
                            <button className="bg-blue-500 p-2 text-white rounded-lg" type="submit">LOGIN</button>
                            <p className="text-pink-500" onClick={()=>navigate("/")} >if ur a new user please register</p>
                        </div>

                    </form>
                </div>
            </div>
        </>

    )

}


export default Login;