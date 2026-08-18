import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

    const[name,setname]=useState("")

    const[email,setemail]=useState("")

    const[password,setpassword]=useState("")

    const navigate =useNavigate()

    const login =(e)=>{
        e.preventDefault()

        if(!name){
            alert("Please Enter Your Name")
            return
        }

        if(!email || !email.includes("@")){
            alert("Please Enter Email With @")
            return
        }
        
        if(!password){
            alert("Please Enter Your Password")
            return
        }
            
        const user = {
            name:name,
            email: email,
            password:password
    };

    localStorage.setItem(
      "netflix_user",
      JSON.stringify(user)
    );


       
        navigate("/")
    }


    return (
        <>
        <div className="form">
            <div className="overlay">
            <div className="box">
        <form onSubmit={login}>

            <div className="name">
                <h4>Name:</h4>
            <input className="inputname" type="name" placeholder="Enter Your Name" value={name} 
                        onChange={(e)=>setname(e.target.value)}/>
            </div>            

            <div className="mail">
                <h4>Email ID:</h4>
            <input className="inputmail" type="email" placeholder="Enter Your Email ID" value={email} 
                        onChange={(e)=>setemail(e.target.value)}/>
            </div>
            <br />
            <div className="password">
                <h4>Password:</h4>

            <input className="inputpassword" type="password" placeholder="Enter Your Password" value={password}
                        onChange={(e)=>setpassword(e.target.value)} />
            </div>
            <br />
            
            <button className="loginbutton" >Login</button>

        </form>
        </div>
        </div>
        </div>
       </>
    );
}

export default Login;