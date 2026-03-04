import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // Signup State
    const [regName, setRegName] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [regPassword, setRegPassword] = useState('');
    const [regError, setRegError] = useState('');
    const [loginSuccess, setLoginSuccess] = useState('');

    const handleLogin = async (roleAttempt) => {
        setError(''); // reset error
        setLoginSuccess(''); // reset success message

        if (!email.trim() || !password) {
            setError('Please enter both your email and password.');
            return;
        }

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Fetch user profile from Firestore to check role
            const userDoc = await getDoc(doc(db, 'users', user.uid));
            if (userDoc.exists()) {
                const userProfile = userDoc.data();
                if (userProfile.role !== roleAttempt) {
                    setError(`Error: This email belongs to a ${userProfile.role}. You cannot login as a ${roleAttempt}!`);
                    auth.signOut();
                    return;
                }

                // Save active user session
                localStorage.setItem('eduai_active_user', JSON.stringify(userProfile));
                navigate(`/${roleAttempt}`);
            } else {
                setError('User profile data not found in database.');
            }
        } catch (err) {
            setError('Invalid login credentials: ' + err.message);
        }
    };

    const handleSignup = async (roleAttempt) => {
        setRegError('');

        if (!regName.trim() || !regEmail.trim() || !regPassword) {
            setRegError('Please fill out all fields to sign up.');
            return;
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, regEmail, regPassword);
            const user = userCredential.user;

            // Save to Firestore
            const userProfile = {
                name: regName,
                email: regEmail,
                role: roleAttempt,
                interest: '',
                education: ''
            };
            await setDoc(doc(db, 'users', user.uid), userProfile);

            // Do not auto-login; sign them out of the Firebase auth state
            await auth.signOut();

            // Clear form
            setRegName('');
            setRegEmail('');
            setRegPassword('');

            // Show success message and flip the card back to Login
            setLoginSuccess('Account created successfully! Please log in.');
            const checkbox = document.getElementById('reg-log');
            if (checkbox) {
                checkbox.checked = false;
            }
        } catch (err) {
            setRegError(err.message);
        }
    };

    return (
        <div className="login-wrap">
            <div className="section">
                <div className="container">
                    <div className="row full-height justify-content-center">
                        <div className="col-12 text-center align-self-center py-5">
                            <div className="section pb-5 pt-5 pt-sm-2 text-center">
                                <h6 className="mb-0 pb-3"><span>Log In </span><span>Sign Up</span></h6>
                                <input className="checkbox" type="checkbox" id="reg-log" name="reg-log" />
                                <label htmlFor="reg-log"></label>
                                <div className="card-3d-wrap mx-auto">
                                    <div className="card-3d-wrapper">

                                        {/* LOGIN FRONT */}
                                        <div className="card-front">
                                            <div className="center-wrap">
                                                <div className="section text-center">
                                                    <h4 className="mb-4 pb-3">Log In</h4>

                                                    {error && (
                                                        <div style={{ color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '13px' }}>
                                                            {error}
                                                        </div>
                                                    )}

                                                    {loginSuccess && (
                                                        <div style={{ color: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '13px' }}>
                                                            {loginSuccess}
                                                        </div>
                                                    )}

                                                    <div className="form-group">
                                                        <input
                                                            type="email"
                                                            className="form-style"
                                                            placeholder="Your Email (try student@eduai.com)"
                                                            value={email}
                                                            onChange={(e) => setEmail(e.target.value)}
                                                            autoComplete="off"
                                                        />
                                                        <i className="input-icon uil uil-at"></i>
                                                    </div>
                                                    <div className="form-group mt-2">
                                                        <input
                                                            type="password"
                                                            className="form-style"
                                                            placeholder="Your Password"
                                                            value={password}
                                                            onChange={(e) => setPassword(e.target.value)}
                                                            autoComplete="off"
                                                        />
                                                        <i className="input-icon uil uil-lock-alt"></i>
                                                    </div>
                                                    <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                                                        <button onClick={() => handleLogin('student')} className="btn">Login Student</button>
                                                        <button onClick={() => handleLogin('tutor')} className="btn">Login Tutor</button>
                                                    </div>
                                                    <p className="mb-0 mt-4 text-center"><a href="#0" className="link">Forgot your password?</a></p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* SIGN UP BACK */}
                                        <div className="card-back">
                                            <div className="center-wrap">
                                                <div className="section text-center">
                                                    <h4 className="mb-4 pb-3">Sign Up</h4>

                                                    {regError && (
                                                        <div style={{ color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '13px' }}>
                                                            {regError}
                                                        </div>
                                                    )}

                                                    <div className="form-group">
                                                        <input type="text" name="logname" className="form-style"
                                                            placeholder="Your Full Name" autoComplete="off"
                                                            value={regName} onChange={(e) => setRegName(e.target.value)} />
                                                        <i className="input-icon uil uil-user"></i>
                                                    </div>
                                                    <div className="form-group mt-2">
                                                        <input type="email" name="logemail" className="form-style"
                                                            placeholder="Your Email" autoComplete="off"
                                                            value={regEmail} onChange={(e) => setRegEmail(e.target.value)} />
                                                        <i className="input-icon uil uil-at"></i>
                                                    </div>
                                                    <div className="form-group mt-2">
                                                        <input type="password" name="logpass" className="form-style"
                                                            placeholder="Your Password" autoComplete="off"
                                                            value={regPassword} onChange={(e) => setRegPassword(e.target.value)} />
                                                        <i className="input-icon uil uil-lock-alt"></i>
                                                    </div>
                                                    <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                                                        <button onClick={() => handleSignup('student')} className="btn">Sign Up Student</button>
                                                        <button onClick={() => handleSignup('tutor')} className="btn">Sign Up Tutor</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
