import { Link, useNavigate, useLocation } from "react-router-dom";
import { Heart, MessageCircle, Compass, User, LogOut, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

interface NavbarProps {
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
}

export default function Navbar({ isAuthenticated, setIsAuthenticated }: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("is_auth");
    setIsAuthenticated(false);
    navigate("/");
  };

  const navItems = [
    { name: "Discover", path: "/discover", icon: Compass },
    { name: "Messages", path: "/messages", icon: MessageCircle },
    { name: "Subscription", path: "/subscription", icon: ShieldCheck },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-7xl">
        <Link to="/" className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart className="h-8 w-8 text-rose-500 fill-rose-500" />
          </motion.div>
          <span className="text-xl font-bold tracking-tight text-neutral-900">SoulLink</span>
        </Link>

        {isAuthenticated ? (
          <div className="flex items-center gap-2 md:gap-6">
            <div className="hidden items-center gap-4 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-rose-600 ${
                    location.pathname === item.path ? "text-rose-600" : "text-neutral-500"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="flex items-center gap-2 text-neutral-500 hover:text-rose-600"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link to="/auth">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/auth">
              <Button className="bg-rose-500 hover:bg-rose-600 text-white">Join Now</Button>
            </Link>
          </div>
        )}
      </div>
      
      {/* Mobile Bottom Nav */}
      {isAuthenticated && (
        <div className="fixed bottom-0 left-0 right-0 border-t bg-white md:hidden">
          <div className="flex h-16 items-center justify-around">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 text-[10px] font-medium transition-colors ${
                  location.pathname === item.path ? "text-rose-600" : "text-neutral-500"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}