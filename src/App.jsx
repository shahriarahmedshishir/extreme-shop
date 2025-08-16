import { Outlet } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import AuthProvider from "./components/Context/AuthProvider";

function App() {
  return (
    <AuthProvider>
      <div className="max-w-7xl mx-auto h-screen">
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
