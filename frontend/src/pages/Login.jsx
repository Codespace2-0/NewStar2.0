import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

const Login = () => {
    const [currentState, setCurrentState] = useState('LOGIN');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const navigate = useNavigate();

    const onSubmitLoginHandler = async (e) => {
        e.preventDefault();

        const userData = {
            email: e.target.loginEmail.value,
            password: e.target.loginPassword.value
        }

        console.log(userData, "USER");

        try {
            console.log("HER RES");
            setLoading(true);
            const response = await fetch('http://localhost:5000/api/users/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess(data.message);
                if(data.user){
                    localStorage.setItem("userId", data.user._id);
                    localStorage.setItem("userName", data.user.name);
                    localStorage.setItem("token", data.token);
                    navigate('/');
                }
                else if(data.user2){
                    localStorage.setItem('adminId',data.user2._id);
                    localStorage.setItem('adminName',data.user2.name);
                    localStorage.setItem("adminToken", data.token2);
                    window.location.href = 'http://localhost:5174';
                }
                
                toast.info("Logged In Successfully");
                setError(null);
                e.target.reset();
            } else {
                console.log(data.message, "Error");
                toast.error(data.message);
                setSuccess(null);
                console.log(error, "ERROR FROM UD");
            }
        } catch (error) {
            setError('An error occurred. Please try again later.');
            setSuccess(null);
            toast.error(error);
        } finally {
            setLoading(false); // Set loading state to false when request completes
        }


    }

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        // Collect form data
        const userData = {
            name: e.target.name.value,
            email: e.target.email.value,
            password: e.target.password.value,
            address: e.target.address.value,
            phone: e.target.phone.value,
        };

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/;

        if (!emailRegex.test(userData.email)) {
        toast.error('Please enter a valid email address.');
        return;
        }

        if (!phoneRegex.test(userData.phone)) {
        toast.error('Please enter a valid phone number (10 digits).');
        return;
        }

        try {
            setLoading(true); // Set loading state to true while awaiting response
            const response = await fetch('http://localhost:5000/api/users/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess(data.message); // If registration is successful
                setError(null); // Clear any previous error
                e.target.reset(); // Reset the form fields after successful registration
                toast.info("Registered Successfully");
                setCurrentState('LOGIN')
            } else {
                setError(data.message); // If error occurs, display it
                setSuccess(null); // Clear any previous success message
            }
        } catch (error) {
            setError('An error occurred. Please try again later.');
            setSuccess(null);
        } finally {
            setLoading(false); // Set loading state to false when request completes
        }
    };

    return (
        <div className='lg:py-[2%] lg:pt-[5%] md:py-[2%] md:pt-[7%] sm:py-[2%] sm:pt-[10%] py-[2%] pt-[13%]'>
            {currentState === 'LOGIN' ? (
                // Login Form
                <form onSubmit={(e) => { e.preventDefault(); onSubmitLoginHandler(e); }} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto gap-4 text-gray-800 bg-white shadow-lg shadow-[#85D375] dark:shadow-none lg:px-16 lg:pb-14 lg:pt-10 lg:my-20 md:px-16 md:pb-14 md:pt-10 md:my-20 sm:px-16 sm:pb-14 sm:pt-10 sm:my-20 px-16 pb-14 pt-10 my-20 rounded-3xl'>
                    <div className='inline-flex items-center gap-2 mb-2'>
                        <p className='poppins-semibold text-3xl'>{currentState}</p>
                    </div>
                    <div className='w-full'>
                        <p>Email</p>
                        <input className='w-full px-3 py-2 border border-gray-500 rounded-lg' type="email" required name='loginEmail' />
                    </div>

                    <div className='w-full'>
                        <p>Password</p>
                        <input className='w-full px-3 py-2 border border-gray-500 rounded-lg' type="password" required name='loginPassword' />
                    </div>

                    <div className='w-full flex justify-between text-xs mt-[-8px]'>
                        {currentState === 'LOGIN' ? <p className='cursor-pointer'>Forgot password?</p> : null}
                        {currentState === 'LOGIN' ? (
                            <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer text-[#30c593]'>
                                Create account
                            </p>
                        ) : (
                            <p onClick={() => setCurrentState('LOGIN')} className='cursor-pointer text-[#30c593]'>
                                <span className='text-gray-500'>Already Have an Account?</span>
                                <br />
                                Login here
                            </p>
                        )}
                    </div>
                    <button type='submit' className='bg-black text-white font-light px-8 py-2 mt-4 self-start rounded-3xl'>
                        {loading ? 'Logging in' : 'Log In'}
                    </button>
                </form>
            ) : (
                // Registration Form
                <form onSubmit={onSubmitHandler} className='items-center lg:w-[60%] w-[80%] md:w-[50%] m-auto gap-4 text-gray-800 bg-white shadow-lg shadow-[#85D375] dark:shadow-none lg:px-16 lg:pb-14 lg:pt-10 lg:my-20 md:px-16 md:pb-14 md:pt-10 md:my-20 sm:px-16 sm:pb-14 sm:pt-10 sm:my-20 px-16 pb-14 pt-10 my-20 rounded-3xl'>
                    <div className='inline-flex gap-2 mb-2'>
                        <p className='poppins-semibold text-3xl'>{currentState}</p>
                    </div>

                    {/* Error or Success Message */}
                    {error && <div className="text-red-500">{error}</div>}
                    {success && <div className="text-green-500">{success}</div>}

                    <div className='flex lg:flex-row flex-col justify-center py-3 gap-6 w-full'>
                        <div className='flex-1 w-full '>
                            <div className='w-full py-3'>
                                <p>Name</p>
                                <input className='w-full px-3 py-2 border border-gray-500 rounded-lg' type="text" name="name" required />
                            </div>

                            <div className='w-full py-3'>
                                <p>Password</p>
                                <input className='w-full px-3 py-2 border border-gray-500 rounded-lg' type="password" name="password" required />
                            </div>

                            <div className='w-full py-3'>
                                <p>Email</p>
                                <input className='w-full px-3 py-2 border border-gray-500 rounded-lg' type="email" name="email" required />
                            </div>
                        </div>

                        <div className='flex-1'>
                            <div className='w-full py-3'>
                                <p>Address</p>
                                <input className='w-full px-3 py-2 border border-gray-500 rounded-lg' type="text" name="address" required />
                            </div>

                            <div className='w-full py-3'>
                                <p>Phone Number</p>
                                <input className='w-full px-3 py-2 border border-gray-500 rounded-lg' type="text" name="phone" required />
                            </div>
                        </div>
                    </div>

                    <div className='w-full flex justify-between text-xs mt-[-8px]'>
                        {currentState === 'LOGIN' ? <p className='cursor-pointer'>Forgot password?</p> : null}
                        {currentState === 'LOGIN' ? (
                            <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer text-[#30c593]'>
                                Create account
                            </p>
                        ) : (
                            <p onClick={() => setCurrentState('LOGIN')} className='cursor-pointer text-[#30c593]'>
                                <span className='text-gray-500'>Already Have an Account?</span>
                                <br />
                                Login here
                            </p>
                        )}
                    </div>
                    <button type='submit' className='bg-black text-white font-light px-8 py-2 mt-4 self-start rounded-3xl' disabled={loading}>
                        {loading ? 'Loading...' : 'Sign up'}
                    </button>
                </form>
            )}
        </div>
    );
};

export default Login;
