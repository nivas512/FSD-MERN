import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/formschema/api";
import { jwtDecode } from "jwt-decode";


function Login(){
      //const[email, setEmail] = useState("");
  //const[password, setPassword] = useState("");
      const location=useLocation();
  const navigate=useNavigate();
  const [logindata,setLogindata]=useState({
    email:"",
    password:""
  })
  function handleChange (e) {

    e.preventDefault();
    setLogindata({...logindata,
      [e.target.name]:e.target.value})
  }

  const handleSubmit=async(Event)=>{
    Event.preventDefault();
   try{
    const response= await API.post("/api/users/login",logindata)
    if (response.data.success===true){
      localStorage.setItem("token",response.data.token)
 const decode=jwtDecode(response.data.token)
 console.log(decode)

 if(decode.role=="admin"){
               
  alert("Login Success");
                navigate("/adminlayout/admindashboard",{state:response.data.user})
                }else{
                alert("login success")
                navigate("/dashboard", {
                    state: response.data.user
                });
            }

    }

   }catch(error){
    console.log(error.response.data)
   }


  }
    return(
      /* <div className="text-blue-500">HI </div>

   <input type="email" required placeholder="Enter your email" value={email} onChange={(param) => setEmail(param.target.value)} />
   <br></br>
   <input type="password" required placeholder="Enter your password" value={password} onChange={(param) => setPassword(param.target.value)} />
   <br></br>
   <button type="sumbit" onClick={()=>print()}>sumbit</button>} */

      <div className="min-h-screen flex justify-center items-center bg-slate-200">

      <form onSubmit={handleSubmit} className="w-96 bg-white p-8 rounded-2xl shadow-lg flex flex-col gap-4">

   <h1 className="text-3xl font-bold text-center">Login</h1>

   <input type="text" required placeholder="Enter your username" name="username" onChange={handleChange}
   className="border-2 border-blue-300 p-3 rounded-full outline-none"/>

   <br></br>
    <input type="email" required placeholder="Enter your email" name="email" onChange={handleChange}
   className="border-2 border-blue-300 p-3 rounded-full outline-none"/>

<br></br>

   <input type="password" required placeholder="Enter your password" name="password" onChange={handleChange}
   className="border-2 border-blue-300 p-3 rounded-full outline-none"/>

   <br></br>
   <button type="submit" className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-700">submit</button>

      </form>
      </div>)
}
export default Login;
