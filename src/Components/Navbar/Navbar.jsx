import React, { useContext } from 'react'
import {
    Navbar as NextUiNavbar,
    NavbarBrand,
    NavbarContent,
    NavbarItem,
    NavbarMenuToggle,
    NavbarMenu,
    NavbarMenuItem,
    Button,
  } from "@heroui/react";  
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { counterContext } from '../../Contexts/CounterContext';
import { authContext } from '../../Contexts/AuthContext';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const {isLoggedin,setIsLoggedIn}=useContext(authContext);
    const menuItems = [
        "Home",
        "Categories",
        "Brands",
        "Cart",
        "allorders",
      ];

      function logout(){
        localStorage.removeItem("token");
        setIsLoggedIn(false);
        navigate("/login")
      }
      return (
        <NextUiNavbar 
          shouldHideOnScroll 
          onMenuOpenChange={setIsMenuOpen}
          isBordered
          className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 shadow-sm"
        >
          <NavbarContent>
            <NavbarMenuToggle
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="sm:hidden"
            />
            <Link to={"/"} className="flex items-center gap-2 transition-transform hover:scale-105">
              <NavbarBrand>
                <div className="bg-brand-500 text-white p-2 rounded-xl shadow-lg mr-2">
                  <i className="fa-solid fa-cart-shopping text-xl"></i>
                </div>
                <p className="font-bold text-2xl tracking-tight text-slate-800 dark:text-slate-100">
                  Fresh<span className="text-brand-500">Cart</span>
                </p>
              </NavbarBrand>
            </Link>
          </NavbarContent>
    
          {isLoggedin  && <NavbarContent className="hidden sm:flex gap-6" justify="center">
          {menuItems.map((item, index) => {
            const path = item === "Home" ? "/" : "/" + item;
            const isActive = location.pathname === path || (path !== "/" && location.pathname.startsWith(path));
            return (
              <NavbarItem key={index} isActive={isActive}>
                <Link 
                  className={`relative text-base font-medium transition-colors duration-300 ${isActive ? 'text-brand-600 dark:text-brand-400 font-semibold' : 'text-slate-600 dark:text-slate-300 hover:text-brand-500 dark:hover:text-brand-400'}`} 
                  to={path}
                >
                  {item === 'allorders' ? 'Orders' : item}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-500 rounded-full"></span>
                  )}
                </Link>
              </NavbarItem>
            );
          })}
          </NavbarContent>}
          
          {isLoggedin ?
          <NavbarContent justify="end">
          <NavbarItem>
            <Button onClick={logout} color='danger' variant='flat' className="font-medium hover:bg-danger-100 dark:hover:bg-danger-900/30 transition-colors">
              <i className="fa-solid fa-right-from-bracket mr-1"></i> Logout
            </Button>
          </NavbarItem>
        </NavbarContent>
        :  
          <NavbarContent justify="end">
            <NavbarItem>
              <Link to="/login" className="text-slate-600 dark:text-slate-300 font-medium hover:text-brand-500 transition-colors">Login</Link>
            </NavbarItem>
            <NavbarItem>
            <Button as={Link} to="/register" color="primary" variant="shadow" className="bg-brand-500 shadow-brand-500/30 font-medium">
              Register
            </Button>
            </NavbarItem>
          </NavbarContent>}

          {isLoggedin  && <NavbarMenu className="pt-6 glass">
            {menuItems.map((item, index) => {
              const path = item === "Home" ? "/" : "/" + item;
              return (
                <NavbarMenuItem key={`${item}-${index}`}>
                  <Link
                    className="w-full text-lg font-medium text-slate-700 dark:text-slate-200 hover:text-brand-500 transition-colors py-2 block border-b border-slate-100 dark:border-slate-800"
                    to={path}
                  >
                    {item === 'allorders' ? 'Orders' : item}
                  </Link>
                </NavbarMenuItem>
              );
            })}
          </NavbarMenu>}
        </NextUiNavbar>
      );
}
