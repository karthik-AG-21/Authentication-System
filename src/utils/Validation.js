import {  success, z } from "zod";





const registerSchema = z.object({
        FullName: z.string().trim().min(2, "fullname is required"),
        UserName: z.string().trim().min(3, "userName must be  3  characters required").max(20, "userName cant be  more than 20 characters"),
        Email: z.string().trim().email("invalid email address"),
        Password: z.string().trim().min(6,"password must be 6 characters").max(20,"password must be no longer than 20 letters"),
        confirmPassword: z.string().trim().min(6,"password must be 6 characters")
    }).refine((data)=> data.Password === data.confirmPassword,{
        message:"passwords do not match",
        path:["confirmPassword"],
    })
   
    // console.log(registerSchema)





export function ValidationRegister(data){
    const result = registerSchema.safeParse(data)

    if(!result.success){
       
        return {  success:false , error: result.error.flatten().fieldErrors}
    }
   
        return {success: true , data :result.data }

}





const loginSchema = z.object({
        Email: z.string().trim().email("invalid email address"),
        Password: z.string().trim().min(6, "password must be 6 characters").max(20, "password must be no longer than 20 characters")
    })



export function validationLogin(data){

    const result = loginSchema.safeParse(data)

    if(!result.success){

        return {  success:false ,  error : result.error.flatten().fieldErrors}

    }

        return {success: true , data : result.data }

    
}



