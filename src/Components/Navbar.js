import Logo from '../Assets/logo/logo.png';
import menu from '../Assets/Images/menu.png';

function Navbar() {
    return (


        <nav className='bg-#001A1A flex justify-between px-5 md:px-10 py-2 md:py-4 overflow-hidden'>
            <div className=' flex items-center md:ml-5'>
                <div className='flex items-center justify-between gap-x-271px md:gap-x-32 '>
                    <div><img className='w-67px h-26.99px md:w-155.55px md:h-62.66px' src={Logo} alt="" /></div>
                    <div><img className='w-auto block lg:hidden' src={menu} alt="" /></div>
               </div>
               <div className='hidden lg:flex '>
                   <ul className='flex items-center font-lato text-3 '>
                     <li className=' font-bold'>
                        <a href="#">
                        <span>Home</span>
                        </a>
                     </li>
                     <li className='mx-5 font-normal'>
                        <a href="#" >
                        <span>About Us</span>
                        </a>
                      </li>
                     <li>
                    <a href="#" className='font-normal' >
                        <span>Terms Of Service</span>
                    </a>
                </li>
            </ul>
            </div>
        </div>


        <div className='hidden lg:inline-flex btn flex items-center md:mr-10 text-2 font-bold font-roboto overflow-hidden '>
            <p >
            <a href="#">
                     <button className=' py-1.5 px-5 border border-solid border-current btnPlain '  > <span>Sign in</span></button>
                    </a> </p>
                    <p >  <a href="#"className=' ml-3'>
                    <button className='btnFilled p-2'><span >Request a Demo</span></button>
                    </a>
            </p>
          
        </div>
    </nav>
    
    )
}

export default Navbar

