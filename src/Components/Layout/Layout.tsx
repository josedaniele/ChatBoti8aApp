import { Routes, Route } from "react-router-dom";
import NavBar from "./NavBar/NavBar";
import Footer from "./Footer/Footer";
import Admin from "../Admin/Admin";
import SuperAdmin from "../SuperAdmin/SuperAdmin";
import User from "../WspUser/User";
import Enterprise from "../Enterprise/Enterprise";
import File from "../File/File";
import styles from "./Layout.module.css"



const Layout: React.FC = () => {
  return (
    <>
        <NavBar/>
        <div className={styles.bodyLayout}>
        <Routes>
            <Route path="/" element={<h1>Bienvenido</h1>}/>
            <Route path="/admins" element={<Admin/>}/>
            <Route path="/superadmins" element={<SuperAdmin/>}/>
            <Route path="/users" element={<User/>}/>
            <Route path="/enterprises" element={<Enterprise/>}/>
            <Route path="/files" element={<File/>}/>
        </Routes>
        </div>
        <Footer />
    </>
  );
};

export default Layout;
