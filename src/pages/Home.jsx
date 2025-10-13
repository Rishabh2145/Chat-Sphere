import React, { use } from "react";
import Lottie from 'lottie-react'
import logo from '../animations/Logo.json'
import sphere from '../animations/Sphere.json'
import { useRouter } from "next/router";

const Home = () => {
    const router = useRouter()
    return (
        <div className="home">
            <div className="navbar">
                <div className="logo">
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
                    <button className="login" onClick={() => router.push('/Login')}>
                        Login
                    </button>
                    <button onClick={() => router.push('/SignUp')}>
                        Sign Up
                    </button>
                </div>
            </div>

            <div className="main-home">
                <div className="content">
                    <p className="c1">Welcome to ChatSphere!</p>
                    <p className="c2">Join your friends and enjoy seamless conversations in a secure space.</p>
                    <button onClick={() => router.push('/Login')}>Get Started</button>
                </div>
                <Lottie animationData={sphere} loop = {true} className="sphere"/>
                
            </div>
        </div>
    )
}

export default Home