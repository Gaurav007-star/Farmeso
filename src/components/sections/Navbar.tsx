import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > window.innerHeight - 100) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Service", path: "/service" },
    { name: "Products", path: "/products" },
  ];

  return (
    <motion.nav
      initial={{
        width: "95%",
        maxWidth: "80rem",
        borderRadius: "0px",
        top: "1.5rem",
        paddingTop: "0.75rem",
        paddingBottom: "0.75rem",
        backgroundColor: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
      }}
      animate={
        isScrolled
          ? {
              width: "100%",
              maxWidth: "100%",
              borderRadius: "0px",
              top: "0px",
              paddingTop: "1rem",
              paddingBottom: "1rem",
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              backdropFilter: "blur(12px)",
              border: "1px solid transparent",
              borderBottom: "1px solid #e5e5e5",
            }
          : {
              width: "95%",
              maxWidth: "80rem",
              borderRadius: "50px",
              top: "1.5rem",
              paddingTop: "0.75rem",
              paddingBottom: "0.75rem",
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }
      }
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-1/2 -translate-x-1/2 z-50 flex items-center justify-between shadow-sm px-[30px]"
    >
      {/* Logo */}
      <NavLink to="/" className="flex items-center gap-2">
        <img src="/logo.png" alt="Farmeso" className="h-10 w-auto" />
      </NavLink>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
        <NavigationMenu>
          <NavigationMenuList>
            {navItems.map((item) => (
              <NavigationMenuItem key={item.name}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `relative text-sm transition-colors px-4 py-1.5 font-medium ${
                        isActive
                          ? "text-black/70 after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-3 after:h-0.5 after:rounded-full after:bg-neutral-700"
                          : "text-neutral-500 hover:text-black/70"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      {/* Right Actions */}
      <div className="hidden md:flex items-center gap-4">
        <Link to="/contact">
          <Button className="bg-black text-white hover:bg-neutral-800 rounded-full px-6 h-10 cursor-pointer">
            Contact us{" "}
            <div className="ml-2 bg-white text-black rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-medium">
              ↗
            </div>
          </Button>
        </Link>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="top" className="rounded-b-[2rem]">
            <div className="flex flex-col gap-6 mt-8 items-center">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-lg font-medium transition-colors px-6 py-2.5 ${isActive ? "text-black/70 bg-black/5 rounded-full" : "text-neutral-500"}`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </NavLink>
              ))}
              <Link to="/contact" className="w-full max-w-xs" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-black text-white hover:bg-neutral-800 rounded-full h-12 mb-5 cursor-pointer">
                  Contact us{" "}
                  <div className="ml-2 bg-white text-black rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-medium">
                    ↗
                  </div>
                </Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.nav>
  );
};

export default Navbar;
