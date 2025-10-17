import React, { useEffect, useState } from 'react'
import type { AxiosError } from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import UserSearch from '../Shared/UserSearch/UserSearch';
import { Link } from 'react-router-dom';
import { Button, Spinner } from 'react-bootstrap';
import ReusableTable from "../Shared/Table/Table"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare, faTrashCan } from '@fortawesome/free-regular-svg-icons';
import commonStyles from "../Shared/Common.module.css";
import type { EnterpriseType } from '../../types/entities';
import { useEnterpriseService } from './EnterpriseService';

const Enterprise: React.FC  = () => {
  const [enterprises, setEnterprises] = useState<EnterpriseType[]>([]);
  const { loading, getAllEnterprises, deleteEnterprise } = useEnterpriseService();
  const [searchTerm, setSearchTerm] = useState("");
  const [changes, setChanges] = useState(false);
  useEffect(() => {
    const fetchEnterprises = async (): Promise<void> => {
      try {
        const response = await getAllEnterprises();
        setEnterprises(response.data);
      } catch (err: any) {
        const error = err as AxiosError<string>;
        toast.error(error.response?.data || "Error al traer los enterprises ");
      }
    };
    fetchEnterprises();
  }, [changes]);

  const filteredEnterprises = enterprises.filter((enterprise) =>
    enterprise.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleDelete = async (id: string): Promise<void> => {
    try {
      await deleteEnterprise(id);
      setChanges(!changes);
      toast.success("Empresa eliminada correctamente");
    } catch (err: any) {
      const error = err as AxiosError<string>;
      toast.error(error.response?.data || "Error al eliminar a la empresa ");
    }
  };

  const columns = ["Nombre", "Identificador Fiscal", "N° de ID Fiscal", "Industria", "Direccion", "Acciones"];

  return (
    <section className={commonStyles.entitySection}>
      <div className={commonStyles.entityToolbar}>
        <div>
        <h2 className={commonStyles.title}>Empresas</h2>
        <UserSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} searchText='Buscar empresa por nombre...' />
        </div>
        <Link to="/enterprise/create-enterprise">
          <Button
            variant="light"
            className={commonStyles.buttonEntityLight}
          >
            + Nueva empresa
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
          data={filteredEnterprises}
          renderRow={(enterprise) => (
            <tr key={enterprise.id}>
              <td>{enterprise.name}</td>
              <td>{enterprise.taxIdentifierType}</td>
              <td>{enterprise.taxIdentifier}</td>
              <td>{enterprise.industry}</td>
              <td>{enterprise.address}</td>
              <td className={commonStyles.buttonGroup}>
                 <Link to={`/enterprise/edit-enterprise/${enterprise.taxIdentifier}`}>
                  <Button variant="light" className={commonStyles.buttonUpdate}>
                    <FontAwesomeIcon icon={faPenToSquare} />
                  </Button>
                </Link>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(enterprise.id)}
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
export default Enterprise