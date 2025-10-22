import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../firebase'; // Adjust import based on your Firebase setup
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { savePasswordResetRequest } from '../../firebase'; // Import the function from firebase.js
import { getPasswordResetRequests } from '../../firebase'; // Import the function

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [resetEmail, setResetEmail] = useState('');
    const [resetError, setResetError] = useState('');
    const [resetSuccess, setResetSuccess] = useState(false);
    const navigate = useNavigate();

    // Handle login
    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/'); // Redirect to dashboard after successful login
        } catch (err) {
            setError('Failed to log in. Please check your credentials.');
        }
    };

    // Handle password reset
    const handlePasswordReset = async (e) => {
        e.preventDefault();

        if (!resetEmail) {
            setResetError('Please enter your email.');
            return;
        }

        try {
            await sendPasswordResetEmail(auth, resetEmail);
            // Save the email to Firestore when the password reset is requested
            await savePasswordResetRequest(resetEmail);
            setResetSuccess(true);
            setResetError('');
        } catch (err) {
            setResetError('Failed to send password reset email. Please check your email.');
        }
    };

    // Fetch password reset requests on component mount
    useEffect(() => {
        getPasswordResetRequests();
    }, []);

    return (
        <div className="container-fluid login-background">
            <div className="row align-items-center formcontrol justify-content-between">
                <div className="col-lg-5 col-md-6">
                    <div
                        className="loginForm bg-white rounded-4 py-lg-5 py-3 px-lg-5 px-md-4 px-2 mx-0 mx-xl-5 w-100"
                        style={{ borderRadius: '15px' }}
                    >
                        <form action="" className="formLogin px-3">
                            <div className="text-center Welcome-back pb-3 mb-3">
                                <h2 className=" bold">WELCOME BACK</h2>
                                <p>Please login to your account.</p>
                            </div>

                            <div className="mb-2">
                                <label for="" className="form-label regular small">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className="form-control"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Please Enter email"
                                />
                            </div>
                            <div className="mb-2">
                                <label for="" className="form-label regular small">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    className="form-control"
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Please Enter"
                                />
                            </div>
                            {error && <div className="alert alert-danger">{error}</div>}
                            <div className="d-flex justify-content-between">
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="" />
                                    <label className="form-check-label regular small" for="">
                                        Remember Me
                                    </label>
                                </div>
                            </div>
                            <div className="d-flex justify-content-evenly align-items-center pt-3 mt-3">
                                <a
                                    className="btn btn-primary px-5 w-75 text-white"
                                    type="button"
                                    onClick={handleLogin}
                                >
                                    Login
                                </a>
                            </div>
                            <div className="text-center mt-4" bis_skin_checked="1">
                                <p>
                                    Don't have an account?{' '}
                                    <span>
                                        <Link to={"/signup"} className="text-primary">
                                            Sign up
                                        </Link>
                                    </span>
                                </p>
                            </div>

                            {/* Forgot Password Section */}
                            <div className="text-center mt-3">
                                <p>
                                    <a
                                        href="#!"
                                        className="text-primary"
                                        data-bs-toggle="modal"
                                        data-bs-target="#resetPasswordModal"
                                    >
                                        Forgot Password?
                                    </a>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
                <div className="col-lg-7 col-md-6 pe-0 d-md-block d-none">
                    <div className="bg-img"></div>
                </div>
            </div>

            {/* Password Reset Modal */}
            <div
                className="modal fade"
                id="resetPasswordModal"
                tabIndex="-1"
                aria-labelledby="resetPasswordModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="resetPasswordModalLabel">
                                Reset Your Password
                            </h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            ></button>
                        </div>
                        <div className="modal-body">
                            {resetSuccess ? (
                                <div className="alert alert-success">
                                    A password reset link has been sent to your email.
                                </div>
                            ) : (
                                <>
                                    {resetError && <div className="alert alert-danger">{resetError}</div>}
                                    <form onSubmit={handlePasswordReset}>
                                        <div className="mb-2">
                                            <label for="" className="form-label regular small">
                                                Enter your email:
                                            </label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                id="resetEmail"
                                                value={resetEmail}
                                                onChange={(e) => setResetEmail(e.target.value)}
                                                placeholder="Enter your email"
                                            />
                                        </div>
                                        <button type="submit" className="btn btn-primary w-100">
                                            Send Reset Link
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
