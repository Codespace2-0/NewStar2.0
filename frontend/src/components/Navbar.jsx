import { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { toast } from 'react-toastify';
import { FaShoppingCart } from 'react-icons/fa';
import { FaUser } from 'react-icons/fa'; 
import DarkModeToggle from './DarkModeToggle';

const Navbar = () => {
    const [length, setLength] = useState(0);
    const [visible, setVisible] = useState(false);
    const navigate = useNavigate();
    const { setShowSearch } = useContext(ShopContext);
    

    const adminId = localStorage.getItem('adminId');
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        fetchCart();
    }, );

    const fetchCart = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/cart/getCart", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ userId }),
            });

            const data = await response.json();

            if (data.success && data.cart && Array.isArray(data.cart.products)) {
                setLength(data.cart.products.length);
            } else {
                console.error("Failed to fetch cart:", data.message);
            }
        } catch (err) {
            console.error("Cart fetch error:", err);
        }
    };

    


    const handleLogout = () => {
        

        if (adminId) {
            localStorage.removeItem('adminId');
            navigate('/');
        } else if (userId) {
            localStorage.removeItem('userId');
            localStorage.removeItem("userName");
            localStorage.removeItem("token");
            toast.info("Logged Out Successfully");
            navigate('/login');
        } else {
            console.log('No token found');
        }
    };

    return (
        <div className='fixed top-0 left-0 w-full flex items-center justify-between font-medium px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw] bg-[#F3F9FA] dark:bg-[#0e0e18]  bg-opacity-93 z-20 border-b-2 border-b-gray-200'>

            <Link to='/'><img className='w-36 h-25' src={assets.logo} alt="Logo" /></Link>

            <ul className='hidden lg:flex gap-5 text-sm text-gray-700 dark:text-gray-200 py-5'>
                <NavLink 
                    to="/" 
                    className={({ isActive }) =>`flex flex-col items-center gap-1 ${isActive ? 'border-b-2 pb-1  border-gray-700 dark:border-gray-200' : 'group-hover:text-extrabold'}`}
                ><p>HOME</p></NavLink>
                <NavLink 
                    to='/collection' 
                    className={({ isActive }) =>`flex flex-col items-center gap-1  ${isActive ? 'border-b-2 pb-1 border-gray-700 dark:border-gray-200' : ''}`}
                ><p>COLLECTION</p></NavLink>
                <NavLink 
                    to='/about' 
                    className={({ isActive }) =>`flex flex-col items-center gap-1  ${isActive ? 'border-b-2 pb-1 border-gray-700 dark:border-gray-200' : ''}`}                ><p>ABOUT</p></NavLink>
                <NavLink 
                    to='/contact' 
                    className={({ isActive }) =>`flex flex-col items-center gap-1  ${isActive ? 'border-b-2 pb-1 border-gray-700 dark:border-gray-200' : ''}`}
                ><p>CONTACT</p></NavLink>
            </ul>

            <div className='flex items-center gap-6'>
                
                <div className="relative hidden sm:block">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-60 sm:w-64 px-4 py-2 rounded-full  focus:outline-none focus:ring-2 focus:ring-gray-400"
                    />
                    <img className="absolute right-3 top-2.5 w-4 cursor-pointer" src={assets.search_icon} alt="Search" />
                </div>
                <DarkModeToggle/>

                <img
                    onClick={() => { setShowSearch(true); navigate('/collection') }}
                    className='w-5 cursor-pointer block sm:hidden'
                    src={assets.search_icon}
                    alt="Search"
                />

                <Link to='/cart' className='relative'>
                    <FaShoppingCart className="w-5 h-5 text-gray-700 dark:text-gray-200" />

                    <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-gray-700 dark:bg-gray-200 text-white dark:text-black aspect-square rounded-full text-[8px]'>
                        {length}
                    </p>
                </Link>

                <div className='group relative'>
                <FaUser
                    onClick={() => navigate('/login')}
                    className="w-5 h-5 cursor-pointer text-gray-700 dark:text-gray-200"
                />
                    <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
                        <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                            <p onClick={() => navigate('/userprofile')} className='cursor-pointer hover:text-black'>My Profile</p>
                            <p onClick={() => navigate('/orders')} className='cursor-pointer hover:text-black'>Orders</p>
                            {localStorage.getItem('userId')?(<p onClick={handleLogout} className='cursor-pointer hover:text-black'>Logout</p>):
                                          (<p onClick={() => navigate('/login')} className='cursor-pointer hover:text-black'>Log In</p>)
                            }
                        </div>
                    </div>
                </div>

                <img onClick={() => setVisible(true)} className='w-5 cursor-pointer lg:hidden' src={assets.menu_icon} alt="Menu" />
            </div>

            <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                    <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-3'>
                        <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="Back" />
                        <p>Back</p>
                    </div>
                    <NavLink onClick={() => setVisible(false)} to="/" className='py-2 pl-6 border'>HOME</NavLink>
                    <NavLink onClick={() => setVisible(false)} to='/collection' className='py-2 pl-6 border'>COLLECTION</NavLink>
                    <NavLink onClick={() => setVisible(false)} to='/about' className='py-2 pl-6 border'>ABOUT</NavLink>
                    <NavLink onClick={() => setVisible(false)} to='/contact' className='py-2 pl-6 border'>CONTACT</NavLink>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
