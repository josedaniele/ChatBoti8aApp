import { Routes, Route } from "react-router-dom";
import NavBar from "./NavBar/NavBar";
import Footer from "./Footer/Footer";
import Admin from "../Admin/Admin";
import SuperAdmin from "../SuperAdmin/SuperAdmin";
import User from "../WspUser/User";
import Enterprise from "../Enterprise/Enterprise";
import File from "../File/File";
import styles from "./Layout.module.css"
import Login from "../Login/Login";
import { useContext } from "react";
import UserContext from "../Context/UserContext";



const Layout: React.FC = () => {
  const { user } = useContext(UserContext)!;
  return (
    <>
        <NavBar/>
        <div className={styles.bodyLayout}>
        <Routes>
            <Route path="/" element={user?.role ? <h1>Bienvenido</h1>: <Login/>}/>
            {user?.role == "SuperAdmin" && (
              <>
                <Route path="/admins" element={<Admin/>}/>
                <Route path="/superadmins" element={<SuperAdmin/>}/>
                <Route path="/enterprises" element={<Enterprise/>}/>
              </>
            )}
            {user?.role == "Admin" && (
              <>
                <Route path="/users" element={<User/>}/>
                <Route path="/files" element={<File/>}/>
              </>
            )}
        </Routes>
        </div>
        <Footer />
    </>
  );
};

export default Layout;
