import { useNavigate } from "react-router-dom";
import { registerschema } from "../components/formschema/registerschema";
import{ useForm } from "react-hook-form";
import{zodResolver} from "@hookform/resolvers/zod";
import API from "../components/formschema/api";


function Register(){

    const navigate=useNavigate();
    const {register,handleSubmit,formState:{errors}}=useForm({
        resolver: zodResolver(registerschema)
    })
    const onSubmit1=async(data)=>{

        console.log(data)
       try{
              const response= await API.post("api/users/register",data)
              if(response.data.success===true){
                alert("register succes")
                navigate("/")
              }else{
                console.log(response.data)
              }


       }catch(error){
                     console.log(error.response.data)
       }
    }

    return(
        <div className="min-h-screen flex justify-center items-center bg-slate-200">

        <form onSubmit={handleSubmit(onSubmit1)}
        className="w-96 bg-white p-8 rounded-2xl shadow-lg flex flex-col gap-4">
        <h1 className="text-3xl font-bold text-center">Register</h1>
        <input type="text" placeholder="Enter your name" {...register("name")}
        className="border-2 border-blue-300 p-3 rounded-full outline-none"/>

        <p className="text-red-500">{errors.name?.message}</p>
        <input type="email" placeholder="Enter your email" {...register("email")}
        className="border-2 border-blue-300 p-3 rounded-full outline-none"/>

        <p className="text-red-500">{errors.email?.message}</p>
        <input type="password" placeholder="Enter your password" {...register("password")}
        className="border-2 border-blue-300 p-3 rounded-full outline-none"/>
        <p className="text-red-500">{errors.password?.message}</p>

        <input type="number" placeholder="Enter your age" {...register("age")}
        className="border-2 border-blue-300 p-3 rounded-full outline-none"/>
        
        <p className="text-red-500">{errors.age?.message}</p>
        <button type="submit"
        className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-700">
        Submit
        </button>

        </form>
        </div>
    )
}
export default Register
