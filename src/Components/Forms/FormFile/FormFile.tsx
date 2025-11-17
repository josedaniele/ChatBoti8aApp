import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast, ToastContainer } from "react-toastify";
import { useFileService } from "../../File/FileService"
import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { Button, Form, FormCheck, FormControl } from "react-bootstrap";
import { schema } from "./schema";
import commonStyles from "../../Shared/Common.module.css";
import styles from "./FormFile.module.css";
import { useEffect, useState } from "react";
import { useWspUserService } from "../../WspUser/WspUserService";
import type { WspUserType } from "../../../types/entities";

type FileItem = {
  file: File;
  layoutMode: boolean;
  phoneNumber: string;
};
type FormData = {
  files: File[];
};

const FormFile: React.FC = () => {
  const navigate = useNavigate();
  const { uploadFiles, loading } = useFileService();
  const { getAllWspUsers } = useWspUserService();

  const { handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });
  const watchedFiles = watch("files");
  const [selectedFiles, setSelectedFiles] = useState<FileItem[]>([]);
  const [wspUsers, setWspUsers] = useState<WspUserType[]>([]);

  useEffect(() => {
    if (watchedFiles && watchedFiles.length > 0) {
      const newFiles = Array.from(watchedFiles).filter(
        (wf) => !selectedFiles.some((sf) => sf.file.name === wf.name)
      );

      if (newFiles.length > 0) {
        setSelectedFiles((prev) => [
          ...prev,
          ...newFiles.map((file) => ({
            file,
            layoutMode: false,
            phoneNumber: "",
          })),
        ]);
      }
    }
  }, [watchedFiles]);
  useEffect(() => {
    const fetchUsers = async (): Promise<void> => {
      try {
        const response = await getAllWspUsers();
        setWspUsers(response.data);
      } catch {
        toast.error("Error cargando números disponibles");
      }
    };

    fetchUsers();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files).map((file) => ({
      file,
      layoutMode: false,
      phoneNumber: "",
    }));
    const updatedFiles = [...selectedFiles, ...newFiles];
    setSelectedFiles(updatedFiles);
    setValue("files", updatedFiles.map((f) => f.file));
  };

  const handleRemoveFile = (index: number): void => {
    const updatedFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(updatedFiles);
  };
  const toggleLayoutMode = (index: number): void => {
    const updatedFiles = [...selectedFiles];
    updatedFiles[index].layoutMode = !updatedFiles[index].layoutMode;
    setSelectedFiles(updatedFiles);
  };
  const handlePhoneChange = (index: number, phone: string): void => {
    const updated = [...selectedFiles];
    updated[index].phoneNumber = phone;
    setSelectedFiles(updated);
  };


  const onSubmit = async (): Promise<void> => {
    try {
      const response = await uploadFiles(selectedFiles);
      let hasError = false;

      response.data.forEach((fileResult) => {
        if (fileResult.success) {
          toast.success(`Archivo "${fileResult.fileName}" procesado correctamente`);
        } else {
          toast.error(`Error con "${fileResult.fileName}": ${fileResult.message}`);
          hasError = true;
        }
      });

      if (!hasError) navigate("/files");
    } catch (err) {
      const error = err as AxiosError<string>;
      toast.error(error.response?.data || "Error al subir los archivos");
    }
  };

  return (
    <>
      <Form className={styles.formSection} onSubmit={handleSubmit(onSubmit)}>
        <FormControl
          id="files"
          type="file"
          accept=".pdf,.xlsx,.png,.jpg,.jpeg,.tif,.tiff,.bmp"
          multiple
          onChange={handleFileChange}
          disabled={loading}
        />
        {errors.files && (
          <p className={`${commonStyles.alert} alert`} role="alert">
            {errors.files.message}
          </p>
        )}
        {selectedFiles.length > 0 && (
          <div className={styles.fileList}>
            <div className={styles.fileListHeader}>
              <div className={`${styles.fileCol} ${styles.fileName}`}>Archivo</div>
              <div className={`${styles.fileCol} ${styles.fileLayout}`}>Modo lectura</div>
              <div className={`${styles.fileCol} ${styles.fileLayout}`}>Asignar usuario</div>
              <div className={`${styles.fileCol} ${styles.fileActions}`}></div>
            </div>

            {selectedFiles.map((item, index) => (
              <div key={index} className={styles.fileRow}>
                <div className={`${styles.fileCol} ${styles.fileName}`}>
                  {item.file.name}
                </div>
                {!item.file.name.toLowerCase().endsWith(".xlsx") ? (
                  <>
                    <div className={`${styles.fileCol} ${styles.fileLayout}`}>
                      <FormCheck
                        type="switch"
                        id={`layoutSwitch-${index}`}
                        label="Lectura de facturas"
                        checked={item.layoutMode}
                        onChange={() => toggleLayoutMode(index)}
                        disabled={loading}
                      />
                    </div>
                    <div className={`${styles.fileCol} ${styles.filePhone}`}>
                      <Form.Select
                        value={item.phoneNumber}
                        onChange={(e) => handlePhoneChange(index, e.target.value)}
                        disabled={loading}
                      >
                        <option value="">Seleccionar número...</option>
                        {wspUsers.map((u) => (
                          <option key={u.id} value={u.phoneNumber}>
                            {u.phoneNumber} — {u.name} {u.lastName}
                          </option>
                        ))}
                      </Form.Select>
                    </div>
                  </>
                ) : (
                  <>
                    <div className={`${styles.fileCol} ${styles.filePhone}`}>
                      <span style={{ opacity: 0.6 }}>N/A para Excel</span>
                    </div>
                    <div className={`${styles.fileCol} ${styles.filePhone}`}>
                      <span style={{ opacity: 0.6 }}>N/A para Excel</span>
                    </div>
                  </>
                )}

                <div className={`${styles.fileCol} ${styles.fileActions}`}>
                  <Button
                    variant="danger"
                    size="sm"
                    className={styles.removeBtn}
                    onClick={() => handleRemoveFile(index)}
                    disabled={loading}
                  >
                    ✕
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className={`${commonStyles.warning} alert`} role="alert">
          <ul>
            Importante:
            <li>Para archivos Excel: si querés que los datos sean visibles solo para un usuario, agregá una columna llamada <b>WaId</b> y en cada fila completá el número de teléfono del usuario dueño de esos datos. Esto garantiza una correcta protección de la información.</li>
            <li>Todos los números deben comenzar con el código de país.</li>
            <li>Ejemplo para Argentina: 549</li>
          </ul>
        </div>
        <Button
          variant="light"
          type="submit"
          className={commonStyles.buttonSubmit}
          disabled={loading}
        >
          {loading ? "Procesando..." : "Enviar"}
        </Button>
      </Form>
      <ToastContainer position="top-right" hideProgressBar />
    </>
  );
};

export default FormFile;
