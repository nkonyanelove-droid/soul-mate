import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import LandingPage from "./pages/LandingPage";
import Auth from "./pages/Auth";
import Discover from "./pages/Discover";
import Messages from "./pages/Messages";
import Subscription from "./pages/Subscription";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";
import { useState, useEffect } from "react";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Mock authentication check
  useEffect(() => {
    const auth = localStorage.getItem("is_auth");
    if (auth === "true") setIsAuthenticated(true);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-neutral-50">
        <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
        <main className="container mx-auto px-4 py-8 max-w-7xl">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route 
              path="/auth" 
              element={<Auth setIsAuthenticated={setIsAuthenticated} />} 
            />
            <Route 
              path="/discover" 
              element={isAuthenticated ? <Discover /> : <Navigate to="/auth" />} 
            />
            <Route 
              path="/messages" 
              element={isAuthenticated ? <Messages /> : <Navigate to="/auth" />} 
            />
            <Route 
              path="/subscription" 
              element={isAuthenticated ? <Subscription /> : <Navigate to="/auth" />} 
            />
            <Route 
              path="/profile" 
              element={isAuthenticated ? <Profile /> : <Navigate to="/auth" />} 
            />
          </Routes>
        </main>
        <Toaster position="top-center" richColors />
      </div>
    </Router>
  );
}

export default App;