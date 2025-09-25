import React from "react";
import Lottie from 'lottie-react'
import logo from '../animations/Logo.json'
import login from '../animations/login.json'
import { useRouter } from "next/router";


export default function Login() {
    const router = useRouter()
    return (
        <div className="logPage">
            <div className="navbar">
                <div className="logo" onClick={() => router.push('/')}>
                    <Lottie animationData = {logo} loop = {true} className="animeLogo"/>
                    <div>ChatSphere</div>
                </div>
                <div className="middle">
                    <div>
                        <button className="btn">
                            About Us
                        </button>
                        <button className="btn">
                            Contact
                        </button>
                    </div>
                </div>
                <div className="user">
                    <button>
                        Sign Up
                    </button>
                </div>
            </div>
            <div className="login-main">
                <Lottie animationData={login} loop = {true} className="cover"/>
                <div className="logs">
                    <div>Login</div>
                    <div className="cred">
                        <input type="text" placeholder="Enter Username" />
                        <input type="password" placeholder="Enter Password"/>
                    </div>
                    <button>Login</button>
                </div>
            </div>
        </div>
    );
}

