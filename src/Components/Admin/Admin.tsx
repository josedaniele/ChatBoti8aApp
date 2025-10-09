import React, { useEffect, useState} from "react";
import { Button, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import UserSearch from "../Shared/UserSearch/UserSearch";
import ReusableTable from "../Shared/Table/Table";
import type { AdminType } from "../../types/entities";
import type { ToastModal } from "../../types/utilities";
import { useAdminService } from "./adminServices";
import styles from "./Admin.module.css";

const Admin: React.FC = () => {
  const [admins, setAdmins] = useState<AdminType[]>([]);
  const { loading, getAllAdmins, deleteAdmin } = useAdminService();
  const [searchTerm, setSearchTerm] = useState("");
  const [changes, setChanges] = useState(false);
  const [toastModal] = useState<ToastModal>({
    message: null,
    display: false,
    error: false,
  });
useEffect(() => {
  const fetchAdmins = async (): Promise<void> => {
    try {
      const response = await getAllAdmins();
      setAdmins(response.data);
    } catch (err: any) {
      toast.error(err.message);
    }
  };
  fetchAdmins();
}, [changes]);

  useEffect(() => {
    if (toastModal.display) {
      toast[toastModal.error ? "error" : "success"](toastModal.message || "");
    }
  }, [toastModal]);

  const filteredAdmins = admins.filter((admin) =>
    admin.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
const handleDelete = async (email: string): Promise<void> => {
  try {
    await deleteAdmin(email);
    setChanges(!changes);
    toast.success("Administrador eliminado correctamente");
  } catch (err: any) {
    toast.error(err.message);
  }
};

  const columns = ["Email", "Nombre", "Apellido", "Empresa", "Acciones"];

  return (
    <section className={styles.adminSection}>
      <div className={styles.adminToolbar}>
        <div>
        <h2 className={styles.title}>Admins</h2>
        <UserSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <Link to="/admin/create-admin">
          <Button
            variant="light"
            className={styles.buttonAdminLight}
          >
            + Nuevo administrador
          </Button>
        </Link>
      </div>
      {loading ? (
        <div className="spinner-container">
          <Spinner animation="border" />
        </div>
      ) : (
        <ReusableTable
          columns={columns}
          data={filteredAdmins}
          renderRow={(admin) => (
            <tr key={admin.id}>
              <td>{admin.email}</td>
              <td>{admin.name}</td>
              <td>{admin.lastName}</td>
              <td>{admin.enterpriseName}</td>
              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(admin.email)}
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          )}
        />
      )}

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </section>
  );
};

export default Admin;
