import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiGithub, FiLinkedin} from "react-icons/fi"
import { FaXTwitter } from "react-icons/fa6";
import { useState } from "react";
import {Link } from 'react-router-dom';




const Home = () => {

    const navItems = [
  { name: "Home", to: "/" },
  { name: "About", to: "/About" },
  { name: "Skills", to: "/Galleries" },
  { name: "Project", to: "/Works" },
  { name: "Contact", to: "/Contact" },
  
];
  

// Toggle the menu open/close
const [isOpen, setIsOpen ] = useState(false);
const toggleMenu = () => setIsOpen(! isOpen);

// State to track if the Booking form is open 



  return (
    <>
    <header className ="absolute w-full z-50 flex 
    transition-all duration-300">

        {/* logo */}
        <motion.div 
        initial={{ opacity: 0, x:-100}}
        animate={{ opacity:1, x: 0}}
        transition={{
            type: "spring",
            delay: 0.9,
            duration: 1.2,
        }}
        className="container flex items-center lg:px-6 sm:px-3 mt-6 
         ml-2 ">


        {/* icon text */}
        <span className="text-xl font-bold bg-gradient-to-r
         from-gray-700 to-gray-400 bg-clip-text text-transparent ml-2">
            Akshy49
        </span>

        </motion.div>

        {/* Desktop Navigation */}
        <nav className ="lg:flex hidden items-center
         justify-center gap-15 mt-6 mr-15">

            {navItems.map((item, index) => (
                <motion.div
                 key={item.name}
                 initial={{ y: -30, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{
                 type: "spring",
                 stiffness: 150,
                 damping: 25,
                 delay: 0.9 + index * 0.2,
              }}

               >
            <Link 
            className="relative text-white text-xl
             hover:gray-600 dark:hover:text-gray-700 font-medium
             transition-colors duration-300 group"
            to={item.to}
            >
                <span className="absolute bottom-0 left-0 w-0 h-0.5
                bg-gray-600 group-hover:w-full transition-all duration-300">
                </span>
              {item.name}
            </Link>
        </motion.div>

            ))}      
        </nav>   



          

     {/* Mobile Menu Button*/}
          <div className="md:hidden mt-5 flex items-center mr-4">
            <motion.button
            initial={{opacity:0, scale:0}}
            animate={{opacity:1, scale:1}}
            transition={{delay:1}}
             whileTap={{scale: 0.7}}
             onClick={toggleMenu}>
                {isOpen ? <FiX className="h-7 w-7"/> : <FiMenu className="h-7 w-7"/>}
            </motion.button>

        </div> 
    </header>

    {/* Mobile Menu */}
     <motion.div 
     initial={{ opacity:0, height:0}}  
     animate={{
               opacity: isOpen ? 1 : 0,
               height: isOpen ? "auto" : 0
     }} 
     transition={{ duration: 0.5}} 

      className="md:hidden overflow-hidden">
      <nav className="flex flex-col bg-gradient-to-r
      from-gray-black to-gray-900 rounded-xl mt-20 gap-8 pl-5 py-8">

        {navItems.map((item) => (
        <Link className="relative text-white text-xl
             hover:gray-600 dark:hover:text-gray-700 font-medium
             transition-colors duration-300 group"
        onClick={toggleMenu}
        key={item.to}
        to={item.to}>
            {item.name}
        </Link>
        )
        )} 

        
        <div className="border-t mr-4">
          <div className="mb-5">
        <div className="flex space-x-5 pt-5">
            <a className="hover:text-gray-800"
            href="">
               <FiGithub className="h-6 w-6 "/>
            </a>

            <a className="hover:text-gray-800"
            href="">
                <FiLinkedin className="h-6 w-6 "/>
           </a>

            <a className="hover:text-gray-800"
            href="">
                <FaXTwitter className="h-6 w-6 "/>
           </a>
        </div>
      </div>

        
        </div>
      </nav>   
    </motion.div> 
     
    
        
    </>
    
  )
}

export default Home

