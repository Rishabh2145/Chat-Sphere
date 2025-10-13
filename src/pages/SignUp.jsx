import { useFirebase } from "../../context/Firebase"
import { auth, db } from '@/../context/Firebase';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import logo from '../animations/Logo.json'
import Lottie from 'lottie-react'
import { useRouter } from "next/router";
import { useState } from "react";

export default function Test() {
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        password: '',
    });

    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [formMessage, setFormMessage] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormMessage({ type: '', text: '' });

        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        setIsLoading(true);

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
            const user = userCredential.user;

            await setDoc(doc(db, "users", user.uid), {
                fullName: formData.fullName,
                phone: formData.phone,
                email: formData.email,
                createdAt: new Date()
            });

            setFormMessage({ type: 'success', text: 'Registration successful! Welcome.' });
            setFormData({ fullName: '', phone: '', email: '', password: '' });

        } catch (error) {
            console.error("Full Registration Error:", error);

            let errorMessage = "Failed to register. Please try again.";

            if (error.code === 'auth/email-already-in-use') {
                errorMessage = "This email address is already registered.";
            } else if (error.code === 'permission-denied') {
                errorMessage = "You do not have permission to do this. Check your security rules.";
            }
            alert(errorMessage);
            setFormMessage({ type: 'error', text: errorMessage });
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const validateForm = () => {
        let newErrors = {};
        if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
        if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = "Phone number must be 10 digits";
        if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
        if (formData.password.length < 8) newErrors.password = "Password must be at least 8 characters";
        return newErrors;
    };

    return (
        <div className="logPage">
            <div className="navbar">
                <div className="logo">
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
                    <button className="login" onClick={() => router.push('/Login')}>
                        Login
                    </button>
                </div>
            </div>

            <form className="register-container" onSubmit={handleSubmit} noValidate>
                <div className="register-info">
                    <h1>Register Page</h1>
                    <p>Join us and be a part of the community!</p>
                </div>
                <div className="cred">
                    <h2>Create Account</h2>
                    <div className="inputBox">
                        <span>Full Name</span>
                        <input type="text" name="fullName" placeholder="Enter Full Name" value={formData.fullName} onChange={handleChange} />
                        {errors.fullName && <p className="error-text">{errors.fullName}</p>}
                    </div>
                    <div className="inputBox">
                        <span>Phone Number</span>
                        <input type="text" name="phone" placeholder="Enter Phone Number" value={formData.phone} onChange={handleChange} required pattern="^\d{10}$" />
                        {errors.phone && <p className="error-text">{errors.phone}</p>}
                    </div>
                    <div className="inputBox">
                        <span>Email</span>
                        <input type="email" name="email" placeholder="Enter Email" value={formData.email} onChange={handleChange} required pattern="^[^@\s]+@[^@\s]+\.[^@\s]+$" />
                        {errors.email && <p className="error-text">{errors.email}</p>}
                    </div>
                    <div className="inputBox">
                        <span>Password</span>
                        <input type="password" name="password" placeholder="Enter Password" value={formData.password} onChange={handleChange} required pattern="^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$" />
                        {errors.password && <p className="error-text">{errors.password}</p>}
                    </div>
                    <input type="submit" value={isLoading ? "Loading..." : "Register"} disabled={isLoading || Object.keys(errors).length > 0} className="regButton" />
                    {formMessage.text && (
                        <p className={`form-message ${formMessage.type}`}>
                            {formMessage.text}
                        </p>
                    )}
                </div>
            </form>
        </div>
    )
}