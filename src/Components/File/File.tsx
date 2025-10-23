import React, { useEffect, useState } from 'react'
import { useFileService } from './FileService';
import { useGoogleDriveService } from './GoogleDriveService';
import type { AxiosError } from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashCan } from '@fortawesome/free-regular-svg-icons';
import { Button, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import UserSearch from '../Shared/UserSearch/UserSearch';
import ReusableTable from "../Shared/Table/Table";
import commonStyles from "../Shared/Common.module.css";
import type { FileType } from '../../types/entities';
import GoogleDrivePicker from './GoogleDrivePicker/GoogleDrivePicker';

const File: React.FC = () => {
  const [files, setFiles] = useState<FileType[]>([]);
  const { loading, getFiles, deleteFile } = useFileService();
  const { loading: googleLoading, getAuthorizationUrl, checkIfAuthenticated } = useGoogleDriveService();
  const [searchTerm, setSearchTerm] = useState("");
  const [changes, setChanges] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const fetchFiles = async (): Promise<void> => {
      try {
        const response = await getFiles();
        setFiles(response.data);
      } catch (err: any) {
        const error = err as AxiosError<string>;
        toast.error(error.response?.data || "Error al traer los archivos ");
      }
    };
    fetchFiles();
  }, [changes]);

  useEffect(() => {
    const verifyAuth = async (): Promise<void> => {
      try {
        const response = await checkIfAuthenticated();
        setIsAuthenticated(response.data.authenticated);
      } catch {
        setIsAuthenticated(false);
      }
    };
    verifyAuth();
  }, []);

  const filteredFiles = files.filter((file) =>
    file.fileName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (fileName: string): Promise<void> => {
    try {
      await deleteFile(fileName);
      setChanges(!changes);
      toast.success("Archivo eliminado correctamente");
    } catch (err: any) {
      const error = err as AxiosError<string>;
      toast.error(error.response?.data || "Error al eliminar el archivo ");
    }
  };

  const handleConnectGoogleDrive = async (): Promise<void> => {
    try {
      const response = await getAuthorizationUrl();
      window.location.href = response.data.url;
    } catch (err: any) {
      const error = err as AxiosError<string>;
      toast.error(error.response?.data || "Error al conectar con google");
    }
  };

  const formatDateTime = (dateString: string | Date): string => {
    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${day}/${month}/${year} ${hours}:${minutes}`;
  }

  const columns = ["Nombre del archivo", "Fecha de publicacion", "Opciones"];

  return (
    <section className={commonStyles.entitySection}>
      <div className={commonStyles.entityToolbar}>
        <div>
          <h2 className={commonStyles.title}>Archivos</h2>
          <UserSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} searchText='Buscar archivos por nombre...' />
        </div>
        {isAuthenticated ? (
          <GoogleDrivePicker
            />
        ) : (
          <Button variant="light" className={commonStyles.buttonEntityLight} onClick={handleConnectGoogleDrive}>
            Conectar con Google Drive
          </Button>
        )}
        <Link to="/files/upload-files">
          <Button
            variant="light"
            className={commonStyles.buttonEntityLight}
          >
            + Nuevo Archivo
          </Button>
        </Link>
      </div>
      {loading || googleLoading ? (
        <div className="spinner-container">
          <Spinner animation="border" />
        </div>
      ) : (
        <ReusableTable
          columns={columns}
          data={filteredFiles}
          renderRow={(file) => (
            <tr key={file.id}>
              <td>{file.fileName}</td>
              <td>{formatDateTime(file.uploadedAt)}</td>
              <td className={commonStyles.buttonGroup}>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(file.fileName)}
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

export default File