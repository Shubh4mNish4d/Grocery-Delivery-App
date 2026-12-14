import { EyeIcon, EyeOffIcon, Loader2Icon, Lock, LucideBike, Mail, User } from "lucide-react";
import LoginLeft from "../components/LoginLeft";
import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, registerUser } from "../store/userSlice";
import type { AppDispatch, RootState } from "../store/store";


const Login = ({isSignin}:{isSignin:boolean}) => {

  const [email, setemail] = useState<string>("");
  const [name, setname] = useState<string>("");
  const [password, setpassword] = useState<string>("");
  const [showPassword, setshowPassword] = useState(false);
  const Navigate = useNavigate()
  const dispach = useDispatch<AppDispatch>()
  const {loading} = useSelector((state:RootState)=>state.auth)

  async function submitHandler(e:React.SubmitEvent<HTMLFormElement>){
    e.preventDefault()
     try{
          if(isSignin){ 
              await dispach(registerUser({email,password,name})).unwrap();
          }else{
              await dispach(loginUser({email,password})).unwrap();
          }
           Navigate("/")
        } catch {
          return;
        }
  } 

  return (
    <div className="h-dvh w-full flex">
    
        <div className="flex-1 h-full">
          <LoginLeft></LoginLeft>
        </div>
        <div className="flex-1 bg-app-cream grid place-items-center amber-50/30 h-full">
            <div className="flex items-center flex-col text-app-green w-lg px-2">
                <h2 className="text-center flex mb-6 items-center text-3xl gap-2 ite font-semibold"><LucideBike size={38}></LucideBike> InstantMart</h2>
                <h3 className="text-center mb-2 text-2xl font-semibold">{isSignin ? "Sign up for your account" : "Sign in to your account"}</h3>
                <p className="text-app-text-light text-[15px]">{isSignin ? "Already have an account?" : "Don't have an account?" }<Link to={isSignin ? '/login' : '/signin'} className="text-app-orange-dark font-semibold"> {isSignin ?  "Sign in" : "Create one"}</Link></p>

                <form onSubmit={submitHandler} className="w-full mt-10 space-y-5 ">
                  
                  {isSignin && <div className="w-full">
                    <label htmlFor="Name" >Name</label>
                      <div className="relative w-full mt-1">
                          <User size={18} className="absolute top-4 left-4 text-app-text-light"></User>
                          <input autoComplete="on" required type="text" name="name" id="Name" placeholder="Your name" className=" w-full pl-11 pr-4 py-3 text-base bg-white rounded-xl border not-focus:border-app-border transition-all" onChange={(e)=>{setname(e.target.value)}} value={name}/>
                      </div>
                  </div>}
                  <div className="w-full">
                    <label htmlFor="Email" >Email Address</label>
                      <div className="relative w-full mt-1">
                          <Mail size={18} className="absolute top-4 left-4 text-app-text-light"></Mail>
                          <input autoComplete="off" required type="email" name="email" id="Email" placeholder="you@example.com" className=" w-full pl-11 pr-4 py-3 text-base bg-white rounded-xl border not-focus:border-app-border transition-all" onChange={(e)=>{setemail(e.target.value)}} value={email}/>
                      </div>
                  </div>

                   <div className="w-full">
                    <label htmlFor="Email">Password</label>
                      <div className="relative w-full mt-1">
                          <Lock size={18} className="absolute top-4 left-4 text-app-text-light"></Lock>
                          <input autoComplete="off" required type={showPassword ? "text" : "password"} name="email" id="Email" placeholder="••••••••"  className="w-full pl-11 pr-4 py-3 text-base bg-white rounded-xl border not-focus:border-app-border transition-all" onChange={(e)=>{setpassword(e.target.value)}} value={password} />

                          { showPassword ? <EyeIcon onClick={()=>setshowPassword(false)}  size={20} className="absolute top-4 right-4 cursor-pointer  text-app-text-light"></EyeIcon> :
                          <EyeOffIcon onClick={()=>setshowPassword(true)} size={20} className="absolute top-4 right-4  cursor-pointer text-app-text-light"></EyeOffIcon>}
                      </div>
                  </div>

                    <div className="w-full">
                      <div className=" w-full">
                          <button disabled={loading} type="submit" className="text-lg flex-center w-full py-3 bg-green-950 text-white font-semibold rounded-xl hover:bg-green-900 transition-colors disabled:opacity-50 cursor-pointer" >
                              {loading ? <Loader2Icon className="animate animate-spin"></Loader2Icon>  : isSignin ? "Sign Up" :  "Sign In"}
                          </button>
                      </div>
                  </div>
                </form>
            </div>
            
        </div>
        
    </div>
  )

}

export default Login;