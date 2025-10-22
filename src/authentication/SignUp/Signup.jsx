import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../../firebase"; // Adjust import based on your Firebase setup
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

const Signup = () => {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Username validation: Ensure it doesn't start with a special character
        const usernameRegex = /^[^\W+!@#$%^&*()_+=\-\[\]\{\};:'"<>,.?\\/|\\]([a-zA-Z0-9_]+)/; // Adjust special characters if needed
        if (!usernameRegex.test(username)) {
            setError("Username cannot start with a special character or operators");
            return; // Stop the form submission
        }

        try {
            // Create user with email and password
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Create user document in Firestore (optional, based on your setup)
            await setDoc(doc(db, "users", user.uid), {
                username,
                email: user.email,
                // Add more fields as needed
            });

            // Redirect to dashboard or another page after signup
            navigate("/");

        } catch (err) {
            setError(err.message); // Handle any errors (e.g., email already in use)
        }
    };

    return (
        <div class="container-fluid login-background">
            <div class="row align-items-center formcontrol justify-content-between">
                <div class="col-lg-5 col-md-6">
                    <div class="loginForm bg-white rounded-4 py-lg-5 py-3 px-lg-5 px-md-4 px-2 mx-0 mx-xl-5 w-100"
                        style={{ borderRadius: "15px" }}>
                        <form action="" class="formLogin px-3" onSubmit={handleSubmit}>
                            <div class="text-center Welcome-back pb-3 mb-3">
                                <h2 class=" bold">Create a Free Account</h2>
                                <p>Please Signup for an account.</p>
                            </div>
                            <div class="mb-2">
                                <label for="" class="form-label regular small">Username</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Please Enter"
                                />
                            </div>
                            <div class="mb-2">
                                <label for="" class="form-label regular small">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Please Enter"
                                />
                            </div>
                            <div class="mb-2">
                                <label for="" class="form-label regular small">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Please Enter"
                                />
                            </div>
                            {/* Error message display */}
                            {error && <div className="text-danger">{error}</div>}

                            <div className="d-flex justify-content-evenly align-items-center pt-3 mt-3">
                                <button type="submit" className="btn btn-primary px-5 w-75 text-white">
                                    Sign Up
                                </button>
                            </div>

                            <div className="text-center mt-4">
                                <p>Already have an account? <span><Link to="/login" className="text-primary">Login</Link></span></p>
                            </div>
                        </form>
                    </div>
                </div>
                <div class="col-lg-7 col-md-6 pe-0 d-md-block d-none">
                    <div class="bg-img1"></div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
