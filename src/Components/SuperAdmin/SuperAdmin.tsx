import type { AxiosError } from 'axios';
import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify';
import { Link } from 'react-router-dom';
import { Button, Spinner } from 'react-bootstrap';
import ReusableTable from "../Shared/Table/Table";
import UserSearch from '../Shared/UserSearch/UserSearch';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare, faTrashCan } from '@fortawesome/free-regular-svg-icons';
import commonStyles from "../Shared/Common.module.css";
import type { SuperAdminType } from '../../types/entities';
import { useSuperAdminService } from './SuperAdminService';

const SuperAdmin: React.FC  = () => {
  const [superAdmins, setSuperAdmins] = useState<SuperAdminType[]>([]);
  const { loading, getAllSuperAdmins, deleteSuperAdmin } = useSuperAdminService();
  const [searchTerm, setSearchTerm] = useState("");
  const [changes, setChanges] = useState(false);
  useEffect(() => {
    const fetchSuperAdmins = async (): Promise<void> => {
      try {
        const response = await getAllSuperAdmins();
        setSuperAdmins(response.data);
      } catch (err: any) {
        const error = err as AxiosError<string>;
        toast.error(error.response?.data || "Error al traer los superAdmins ");
      }
    };
    fetchSuperAdmins();
  }, [changes]);

  const filteredSuperAdmins = superAdmins.filter((superAdmin) =>
    superAdmin.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleDelete = async (email: string): Promise<void> => {
    try {
      await deleteSuperAdmin(email);
      setChanges(!changes);
      toast.success("SuperAdmin eliminado correctamente");
    } catch (err: any) {
      const error = err as AxiosError<string>;
      toast.error(error.response?.data || "Error al eliminar al SuperAdmin ");
    }
  };

  const columns = ["Email", "Nombre", "Apellido", "Acciones"];

  return (
    <section className={commonStyles.entitySection}>
      <div className={commonStyles.entityToolbar}>
        <div>
        <h2 className={commonStyles.title}>SuperAdmins</h2>
        <UserSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} searchText='Buscar SuperAdmin por nombre...' />
        </div>
        <Link to="/superadmin/create-superadmin">
          <Button
            variant="light"
            className={commonStyles.buttonEntityLight}
          >
            + Nuevo SuperAdministrador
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
          data={filteredSuperAdmins}
          renderRow={(superAdmin) => (
            <tr key={superAdmin.email}>
              <td>{superAdmin.email}</td>
              <td>{superAdmin.name}</td>
              <td>{superAdmin.lastName}</td>
              <td className={commonStyles.buttonGroup}>
                 <Link to={`/superadmin/edit-superadmin/${superAdmin.email}`}>
                  <Button variant="light" className={commonStyles.buttonUpdate}>
                    <FontAwesomeIcon icon={faPenToSquare} />
                  </Button>
                </Link>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(superAdmin.email)}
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
}

export default SuperAdmin