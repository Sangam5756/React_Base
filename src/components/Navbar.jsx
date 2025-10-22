import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/slices/userSlice';
const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
    };
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className='bg-white' role='navigation'>
            <div className=' sm:px-6 lg:px-8'>
                <div className='flex justify-between items-center h-16'>
                    {/* Logo/Brand */}
                    <div >
                        <Link to='/' className='text-2xl font-bold text-blue-600'>
                            YourBrand
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <ul className='hidden md:flex gap-8 items-center'>
                        <li>
                            <Link to='/' className='text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium'>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to='/about' className='text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium'>
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to='/contact' className='text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium'>
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link onClick={handleLogout} to='/login' className='text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium'>
                                Logout
                            </Link>
                        </li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMenu}
                        className='md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-600'
                        aria-expanded={isMenuOpen}
                        aria-label="Toggle navigation menu"
                    >
                        <svg
                            className='h-6 w-6'
                            xmlns='http://www.w3.org/2000/svg'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentColor'
                        >
                            {isMenuOpen ? (
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                            ) : (
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isMenuOpen && (
                <div className='md:hidden'>
                    <ul className='px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200'>
                        <li>
                            <Link to='/' className='block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50'>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to='/about' className='block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50'>
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to='/contact' className='block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50'>
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link to='/login' onClick={handleLogout} className='block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50'>
                                logout
                            </Link>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    )
}

export default Navbar;
