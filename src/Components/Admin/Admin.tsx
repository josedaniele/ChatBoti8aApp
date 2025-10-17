import React, { useEffect, useState} from "react";
import { Button, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faTrashCan } from "@fortawesome/free-regular-svg-icons";
import UserSearch from "../Shared/UserSearch/UserSearch";
import ReusableTable from "../Shared/Table/Table";
import type { AdminType } from "../../types/entities";
import { useAdminService } from "./adminServices";
import styles from "./Admin.module.css";
import commonStyles from "../Shared/Common.module.css";
import type { AxiosError } from "axios";

const Admin: React.FC = () => {
  const [admins, setAdmins] = useState<AdminType[]>([]);
  const { loading, getAllAdmins, deleteAdmin } = useAdminService();
  const [searchTerm, setSearchTerm] = useState("");
  const [changes, setChanges] = useState(false);
  useEffect(() => {
    const fetchAdmins = async (): Promise<void> => {
      try {
        const response = await getAllAdmins();
        setAdmins(response.data);
      } catch (err: any) {
        const error = err as AxiosError<string>;
        toast.error(error.response?.data || "Error al traer los admins ");
      }
    };
    fetchAdmins();
  }, [changes]);

  const filteredAdmins = admins.filter((admin) =>
    admin.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleDelete = async (email: string): Promise<void> => {
    try {
      await deleteAdmin(email);
      setChanges(!changes);
      toast.success("Administrador eliminado correctamente");
    } catch (err: any) {
      const error = err as AxiosError<string>;
      toast.error(error.response?.data || "Error al eliminar al admin ");
    }
  };

  const columns = ["Email", "Nombre", "Apellido", "Empresa", "Acciones"];

  return (
    <section className={styles.adminSection}>
      <div className={styles.adminToolbar}>
        <div>
        <h2 className={styles.title}>Admins</h2>
        <UserSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} searchText='Buscar Admins por nombre...' />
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
            <tr key={admin.email}>
              <td>{admin.email}</td>
              <td>{admin.name}</td>
              <td>{admin.lastName}</td>
              <td>{admin.enterpriseName}</td>
              <td className={commonStyles.buttonGroup}>
                 <Link to={`/admin/edit-admin/${admin.email}`}>
                  <Button variant="light" className={commonStyles.buttonUpdate}>
                    <FontAwesomeIcon icon={faPenToSquare} />
                  </Button>
                </Link>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(admin.email)}
                >
                  <FontAwesomeIcon icon={faTrashCan} />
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
