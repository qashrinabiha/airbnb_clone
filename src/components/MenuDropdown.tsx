import { useState } from 'react';
import becomehost_Logo from "../images/becomehost_Logo.png"
import helpcenter_Logo from "../images/helpcenter_Logo.png"
import Signup from './Signup';

interface MenuDropdownProps {
  menuLogo: string;
  becomehostLogo: string;
  helpcenterLogo: string;
}

const MenuDropdown = ({ menuLogo }: MenuDropdownProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  return (
    <>
    <div className='relative'>

      {/* Menu button */}
      <div 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className='flex items-center justify-center rounded-full p-3 bg-gray-200 hover:bg-gray-300 cursor-pointer transition-shadow'> 
        <img src={menuLogo} className='w-5 h-5' alt="menu"/>
      </div>
      
      {/* Dropdown Menu - Conditional Rendering (Only show this IF isMenuOpen is true) */}
      {isMenuOpen && (
        <>
          <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50">

            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm font-medium flex items-center gap-2">
               <img src={helpcenter_Logo} className="w-5 h-5" alt="help"/>
               Help Center
            </div>

            <hr className="my-2 border-gray-200" />
            
            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <div className="text-sm font-semibold">Become a host</div>
                  <div className="text-xs text-gray-600 mt-1">
                    It's easy to start hosting and earn extra income.
                  </div>
                </div>
                <img src={becomehost_Logo} className="w-11 h-14" alt="host icon"/>
              </div>
            </div>

            <hr className="my-2 border-gray-200" />
            
            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm">
              Refer a Host
            </div>

            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm">
              Find a co-host
            </div>

            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm">
              Gift cards
            </div>

            <hr className="my-2 border-gray-200" />
            
            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm font-semibold"
              onClick={() => {
                  setIsSignupOpen(true); 
                  setIsMenuOpen(false);
                }}
            >
               Log in or sign up
            </div>
          </div>

          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsMenuOpen(false)}
          />
        </>
      )}
    </div>

    <Signup 
        isOpen={isSignupOpen} 
        onClose={() => setIsSignupOpen(false)} 
      />
    </>
  );
};

export default MenuDropdown;