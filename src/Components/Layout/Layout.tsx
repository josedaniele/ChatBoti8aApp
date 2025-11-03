import { Routes, Route} from "react-router-dom";
import NavBar from "./NavBar/NavBar";
import Footer from "./Footer/Footer";
import Admin from "../Admin/Admin";
import SuperAdmin from "../SuperAdmin/SuperAdmin";
import User from "../WspUser/WspUser";
import Enterprise from "../Enterprise/Enterprise";
import File from "../File/File";
import styles from "./Layout.module.css"
import Login from "../Login/Login";
import { useContext, useEffect, useState } from "react";
import UserContext from "../Context/UserContext";
import FormUser from "../Forms/FormUser/FormUser";
import FormFile from "../Forms/FormFile/FormFile"
import { toast, ToastContainer } from "react-toastify";
import type { ToastModal } from "../../types/utilities";
import Home from "./Home/Home";
import RecoverPassword from "../Forms/RecoverPassword/RecoverPassword";
import ChangePasswordForm from "../Forms/ValidateTokenForm/ChangePasswordForm";



const Layout: React.FC = () => {
  const { user } = useContext(UserContext)!;
  const [toastModal] = useState<ToastModal>({
      message: null,
      display: false,
      error: false,
    });
    useEffect(() => {
      if (toastModal.display) {
        toast[toastModal.error ? "error" : "success"](toastModal.message || "");
      }
    }, [toastModal]);
  return (
    <>
        <NavBar/>
        <div className={styles.bodyLayout}>
        <Routes>
            <Route path="/" element={user?.role ? <Home role={user.role}/>: <Login/>}/>
            <Route path="/forget-password" element={<RecoverPassword />} />
            <Route path="/forget-password/validate-token" element={<ChangePasswordForm />}/>
            {user?.role == "SuperAdmin" && (
              <>
                <Route path="/admins" element={<Admin/>}/>
                <Route path="/admin/create-admin"element={<FormUser entity={"admin"}/>}/>
                <Route path="/admin/edit-admin/:entityID" element={<FormUser entity={"admin"} editMode={true}/>}/>
                <Route path="/superadmins" element={<SuperAdmin/>}/>
                <Route path="/superadmin/create-superadmin" element={<FormUser entity={"superAdmin"}/>}/>
                <Route path="/superadmin/edit-superadmin/:entityID" element={<FormUser entity={"superAdmin"} editMode={true}/>}/>
                <Route path="/enterprises" element={<Enterprise/>}/>
                <Route path="/enterprise/create-enterprise" element={<FormUser entity={"enterprise"}/>}/>
                <Route path="/enterprise/edit-enterprise/:entityID" element={<FormUser entity={"enterprise"} editMode={true}/>}/>
              </>
            )}
            {user?.role == "Admin" && (
              <>
                <Route path="/wsp-users" element={<User/>}/>
                <Route path="/wsp-user/create-wsp-user" element={<FormUser entity={"wspUser"}/>}/>
                <Route path="/wsp-user/edit-wsp-user/:entityID" element={<FormUser entity={"wspUser"} editMode={true}/>}/>
                <Route path="/files" element={<File/>}/>
                <Route path="/files/upload-files" element={<FormFile/>}/>
              </>
            )}
        </Routes>
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
        </div>
        <Footer />
    </>
  );
};

export default Layout;
