import { React, useState } from "react";
import Lottie from 'lottie-react'
import logo from '../animations/Logo.json'
import login from '../animations/login.json'
import { useRouter } from "next/router";
import { useFirebase } from "../../context/Firebase";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { signInWithEmail, signInWithGoogle } = useFirebase();

    const handleEmailLogin = async () => {
        try {
            const user = await signInWithEmail(email, password);
            alert(`Welcome ${user.email}`);
            router.push("/");
            setEmail('');
            setPassword('');
        } catch (err) {
            alert("Email login failed: Please check your credentials and try again.");
        }
    }

    const handleGoogleLogin = async () => {
        try {
            const user = await signInWithGoogle();
            alert(`Welcome ${user.email}`);
            router.push("/");
        } catch (err) {
            alert("Google login failed");
        }
    }

    const router = useRouter()
    return (
        <div className="logPage">
            <div className="navbar">
                <div className="logo" onClick={() => router.push('/')}>
                    <Lottie animationData={logo} loop={true} className="animeLogo" />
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
                    <button onClick={() => router.push('/SignUp')}>
                        Sign Up
                    </button>
                </div>
            </div>
            <div className="login-main">
                <Lottie animationData={login} loop={true} className="cover" />
                <div className="logs">
                    <div>Login</div>
                    <div className="cred">
                        <input type="text" placeholder="Enter Username" value={email} onChange={(e) => setEmail(e.target.value)} />
                        <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button onClick={handleEmailLogin}>Login</button>
                    <button onClick={handleGoogleLogin} style={{display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 20px', width: 'fit-content'}}> <img src="https://www.gstatic.com/marketing-cms/assets/images/d5/dc/cfe9ce8b4425b410b49b7f2dd3f3/g.webp=s96-fcrop64=1,00000000ffffffff-rw" alt="Google Logo" height="25" />Sign-In with Google</button>
                </div>
            </div>
        </div>
    );
}

