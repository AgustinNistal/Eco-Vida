import React from "react";
import LoginForm from "../componenets/loginform/loginForm";

const LogIn = () => {
    return (
        <div className="flex flex-col items-center justify-center ">
            <h2 className="text-2xl text-green-800 font-boldonse">Log In</h2>
            <LoginForm />
            <p className="font-chilanka">No tienes una cuenta? <a href="/register" className="my-2 text-xs text-green-800 font-boldonse">Registrate</a></p>
        </div>
    );
};

export default LogIn;
