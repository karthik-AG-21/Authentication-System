import { useState } from "react";


function Login() {
    const [loginData , setLoginData] = useState({})
    const [errors, setErrors] = useState({userName:"", Password:""})

    function handleChange(e){
        let  {name , value} = e.target;
        
        setLoginData((prev)=> ({...prev , [name]: value}))
        
    }

    


   function handleSubmit(e){
       e.preventDefault();


   }

    return (
        <>
            <div className="flex flex-col items-center  m-3 gap-3">
                <div className="flex flex-col">
                    <h2>LOGIN NOW</h2>
                </div>
                <div>
                    <form className="flex flex-col gap-3 items-center shadow-lg p-6 bg-sky-300" onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-3">
                            <label htmlFor="userName">UserName</label>
                            <input className="border rounded-sm" name="userName"  id="userName" placeholder="Enter Your userName" onChange={handleChange}/>
                        </div>
                        <div className="flex flex-col gap-3">
                            <label htmlFor="Password">Password</label>
                            <input className="border rounded-sm" name="Password"  id="Password" placeholder="Enter Your Password" onChange={handleChange}/>
                        </div>
                        <div>
                            <button className="bg-blue-600 p-2 text-white rounded-lg" type="submit">LOGIN</button>
                        </div>
                      
                    </form>
                </div>
            </div>
        </>

    )

}


export default Login;