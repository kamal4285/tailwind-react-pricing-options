import React from 'react';
import Link from './AppLink';
import MenuBar from './Menu';
import { useState } from 'react';
import { X } from 'lucide-react';



const navigationData = [
  {
    "id": 1,
    "name": "Home",
    "path": "/"
  },
  {
    "id": 2,
    "name": "About",
    "path": "/about"
  },
  {
    "id": 3,
    "name": "Services",
    "path": "/services"
  },
  {
    "id": 4,
    "name": "Blog",
    "path": "/blog"
  },
  {
    "id": 5,
    "name": "Contact",
    "path": "/contact"
  }
];

const links = navigationData.map(route => <Link key={route.id} route={route}></Link>)

const NavBar = () => {
  const [open, setOpen] = useState(false);
    return (
        <nav className='flex justify-between mx-10'>
          <span className='flex' onClick={() => setOpen(!open)}>
            {open ? <X className='md:hidden'></X> : <MenuBar></MenuBar>}
            <ul className={`md:hidden absolute duration-1000 left-16 ${open ? 'top-6' : '-top-40'} z-10 bg-blue-500`}>
              {links}
            </ul>
            <h3 className='ml-4'>My Navbar</h3>
          </span>
            <ul className='hidden md:flex'>
                {
                    links
                }
            </ul>
            {/* <ul className='bg-red-400'>
                {
                    navigationData.map(route => <li className='mr-10'>
                        <a href={route.path}>{route.name}</a>
                        </li>)
                }
            </ul> */}
            {/* <ul className='flex'>
                <li className='mr-10'><a href="/">Home</a></li>
                <li className='mr-10'><a href="/about">About</a></li>
                <li className='mr-10'><a href="/blog">Blog</a></li>
            </ul> */}
            <button>Sign in</button>
        </nav>
    );
};

export default NavBar;