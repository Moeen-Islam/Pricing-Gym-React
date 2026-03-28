import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { X } from 'lucide-react';



const Navbar = () => {
    const [open, setOpen] = useState(false)
    

    return (
        <nav className='flex justify-between my-5 mx-4'>
            <span className='flex gap-3 cursor-pointer' onClick={() => setOpen(!open)}>
                {open? <X className='md:hidden'></X> : <Menu className='md:hidden' />}
                <ul className={`md:hidden absolute px-4 mr-10 z-1 ${open? 'top-12': '-top-122'}`}>
                    <li className='mb-2 border-b-2 p-2'><a href="">Home</a></li>
                    <li className='mb-2 border-b-2 p-2'><a href="">About</a></li>
                    <li className='mb-2 border-b-2 p-2'><a href="">Contact Us</a></li>
                    <li className='mb-2 border-b-2 p-2'><a href="">Services</a></li>
                    <li className='mb-2 border-b-2 p-2'><a href="">Blog</a></li>
                </ul>
                <h3 className='ml-10'>My Navbar</h3>
            </span>
            
            <ul className='md:flex hidden'>
                <li className='mr-10'><a href="">Home</a></li>
                <li className='mr-10'><a href="">About</a></li>
                <li className='mr-10'><a href="">Contact Us</a></li>
                <li className='mr-10'><a href="">Services</a></li>
                <li className='mr-10'><a href="">Blog</a></li>
            </ul>
            <button>Sign In</button>
        </nav>
    );
};

export default Navbar;