import { useState, useRef } from "react"
import { Settings, ChevronDown, LogOut, Gem  } from "lucide-react"
import { useNavigate } from 'react-router-dom'



const Navbar = ({ user = {}, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const menuRef = useRef(null)

  const handleMenuToggle = () => setMenuOpen((prev) => !prev)
  const handleLogout = () => {
    setMenuOpen(false)
    onLogout()
  }

    return (

        <header className='sticky top z-50 bg-[#fdfdfd]/90 backdeop-blur-md shadow-sm
         border-b border-grey-200 font-sans '>
            <div className='flex items-center justify-between px-4 py-3 md:px-6 max-w-7xl mx-auto">'>
                {/* LGOG */}
                <div className='flex items-center gap-2 cursor-pointer grou' onClick={() => navigate("/")}>
                    {/* LOGO */}
                   <div className='relative w-10 h-10 flex items-center justify-center rounded-xl bg-linear-to-br from-[#28e1eb] via-[#00FFF5] to-[#1061dc] shadow-lg group-hover:shadow-purple-300/50 group-hover:scale-105 transition-all duration-300'>
                      <Gem className=' w-6 h-6 text-[#fdfdfd]'/>
                      <div className="absolute -bottom-1 -middle-1 w-3 h-3 bg-[#fdfdfd] rounded-full shadow-md animate-ping" />
                    </div>
                        {/* Stylish Brand Name */}
                         <span className="text-2xl font-extrabold bg-linear-to-r from-[#28e1eb] via-[#00FFF5] to-[#1061dc] bg-clip-text text-transparent tracking-wide">
                            TRACKDESK
                          </span>
                    </div>

                    {/* Right - User Controls */}
                      <div className='flex items-center gap-4'>
                      <button
                        className='p-2 text-[#28e1eb] hover:text-[#00FFF5] transition-colors duration-300 hover:bg-[#1061dc] rounded-full'
                         onClick={() => navigate('/profile')}
                           aria-label='Settings'
                      >
                      <Settings className='w-5 h-5' />
                      </button>
                     
             
                      {/* User Dropdown */}
          <div ref={menuRef} className="relative">
            <button
              onClick={handleMenuToggle}
              className="flex items-center gap-2 px-3 py-2 rounded-full cursor-pointer hover:bg-[#28e1eb] transition-colors duration-300 border border-transparent hover:border-[#1061dc] "
            >
              <div className="relative">
                {user.avatar ? (
                  <img
                    src={user.avatar || "/placeholder.svg"}
                    alt="Avatar"
                    className="w-9 h-9 rounded-full bg-linear-to-r shadow-sm"
                  />
                ) : (
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-linear-to-r from-[#28e1eb] to-[#00FFF5] text-[#FFF] font-semibold shadow-md">
                    {user.name?.[0]?.toUpperCase() || "U"}
                  </div>
                )}
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#19e280] rounded-full border-2 border-[#FFF]  animate-pulse" />
              </div>

               <div className="text-left hidden md:block">
                <p className="text-sm font-medium text-[#585b5b]">{user.name || ""}</p>
                <p className="text-xs text-[#414444] font-normal">{user.email || ""}</p>
              </div>

              <ChevronDown
                className={`w-4 h-4 text-[#393c3c] transition-transform duration-300 ${menuOpen ? "rotate-180" : ""}`}
              />
            </button> 
             
             {menuOpen && (
              <ul className="absolute top-14 right-0 w-56 bg-[#FFF] rounded-2xl shadow-xl border border-[#28e1eb] z-50 overflow-hidden animate-fadeIn">
                <li className="p-2">
                  <button
                    onClick={() => {
                      setMenuOpen(false)
                      navigate("/profile")
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-[#28a4eb] text-sm text-[#236b6e] transition-colors flex items-center gap-2 group"
                    role="menuitem"
                  >
                    <Settings className="w-4 h-4 text-[#444849]" />
                    Profile Settings
                  </button>
                </li>
                <li className="p-2">
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#334344] text-[#df1d1d]"
                    role="menuitem"
                  >
                    <LogOut className="w-4 h-4" />
                    Log Out
                  </button>
                </li>
              </ul>
            )}
            </div>
              
              </div>         
         </div>
                    
        </header>
    )
}
   
export default Navbar