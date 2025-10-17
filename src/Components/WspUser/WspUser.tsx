import React, { useEffect, useState } from 'react'
import type { AxiosError } from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import UserSearch from '../Shared/UserSearch/UserSearch';
import { Link } from 'react-router-dom';
import { Button, Spinner } from 'react-bootstrap';
import ReusableTable from "../Shared/Table/Table";
import commonStyles from "../Shared/Common.module.css";
import { faPenToSquare, faTrashCan } from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { WspUserType } from '../../types/entities';
import { useWspUserService } from './WspUserService';

const WspUser: React.FC  = () => {
  const [users, setUsers] = useState<WspUserType[]>([]);
  const { loading, getAllWspUsers, deleteWspUser } = useWspUserService();
  const [searchTerm, setSearchTerm] = useState("");
  const [changes, setChanges] = useState(false);
  useEffect(() => {
    const fetchUsers = async (): Promise<void> => {
      try {
        const response = await getAllWspUsers();
        setUsers(response.data);
      } catch (err: any) {
        const error = err as AxiosError<string>;
        toast.error(error.response?.data || "Error al traer los Usuarios ");
      }
    };
    fetchUsers();
  }, [changes]);

  const filteredUsers = users.filter((user) =>
    user.phoneNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleDelete = async (phoneNumber: string): Promise<void> => {
    try {
      console.log(phoneNumber)
      await deleteWspUser(phoneNumber);
      setChanges(!changes);
      toast.success("Usuario eliminado correctamente");
    } catch (err: any) {
      const error = err as AxiosError<string>;
      console.log(error)
      toast.error(error.response?.data || "Error al eliminar al Usuario ");
    }
  };

  const columns = ["Nombre", "Apellido", "Contacto", "Tipo de acceso", "Acciones"];

  return (
    <section className={commonStyles.entitySection}>
      <div className={commonStyles.entityToolbar}>
        <div>
        <h2 className={commonStyles.title}>Usuarios</h2>
        <UserSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} searchText='Buscar por numero de telefono...' />
        </div>
        <Link to="/wsp-user/create-wsp-user">
          <Button
            variant="light"
            className={commonStyles.buttonEntityLight}
          >
            + Nuevo Usuario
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
          data={filteredUsers}
          renderRow={(user) => (
            <tr key={user.phoneNumber}>
              <td>{user.name}</td>
              <td>{user.lastName}</td>
              <td>{user.phoneNumber}</td>
              <td>{user.hasGlobalAccess?"Global":"Empleado"}</td>
              <td className={commonStyles.buttonGroup}>
                 <Link to={`/wsp-user/edit-wsp-user/${user.phoneNumber}`}>
                  <Button variant="light" className={commonStyles.buttonUpdate}>
                    <FontAwesomeIcon icon={faPenToSquare} />
                  </Button>
                </Link>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(user.phoneNumber)}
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

export default WspUser