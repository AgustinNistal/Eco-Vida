import React from "react";
import RegisterForm from "../componenets/registerForm/registerForm";



const Register = () => {
    return (
        <div className="flex flex-col items-center justify-center ">
            
           <RegisterForm />
            <p className="font-chilanka">Ya tienes una cuenta? <a href="/logIn" className="text-xs text-green-800 font-boldonse">Inicia sesión</a></p>
        </div>
    );
};

export default Register;
