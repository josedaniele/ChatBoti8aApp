import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast, ToastContainer } from "react-toastify";
import { useFileService } from "../../File/FileService"
import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { Button, Form, FormControl } from "react-bootstrap";
import { schema } from "./schema";
import commonStyles from "../../Shared/Common.module.css";
import styles from "./FormFile.module.css";
import { useEffect, useState } from "react";

type FormData = {
  files: File[];
};

const FormFile: React.FC = () => {
  const navigate = useNavigate();
  const { uploadFiles, loading } = useFileService();
  const { handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });
  const watchedFiles = watch("files");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  useEffect(() => {
    if (watchedFiles && watchedFiles.length > 0) {
      setSelectedFiles(Array.from(watchedFiles));
    }
  }, [watchedFiles]);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (!e.target.files) return;

    const newFiles = Array.from(e.target.files);
    const updatedFiles = [...selectedFiles, ...newFiles];

    setSelectedFiles(updatedFiles);
    setValue("files", updatedFiles);
  };

  const handleRemoveFile = (index: number): void => {
    const updatedFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(updatedFiles);
  };

  const onSubmit = async (): Promise<void> => {
    try {
      const dataTransfer = new DataTransfer();
      selectedFiles.forEach((file) => dataTransfer.items.add(file));
      const fileList = dataTransfer.files;

      const response = await uploadFiles(fileList);
      let hasError = false;

      response.data.forEach((fileResult) => {
        if (fileResult.success) {
          toast.success(`Archivo "${fileResult.fileName}" procesado correctamente`);
        } else {
          console.log(fileResult)
          toast.error(`Error con "${fileResult.fileName}": ${fileResult.message}`);
          hasError = true;
        }
      });
      if (!hasError) navigate("/files");
    } catch (err) {
      const error = err as AxiosError<string>;
      toast.error(error.response?.data || "Error al subir el archivo");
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
        <ul className={styles.fileList}>
          {selectedFiles.map((file, index) => (
            <li key={index} className={styles.fileItem}>
              {file.name}
              <Button
                variant="danger"
                size="sm"
                className="rounded-circle  p-0"
                style={{ width: "24px", height: "24px", fontSize: "14px" }}
                onClick={() => handleRemoveFile(index)}
                disabled={loading}
              >
              ✕
              </Button>
            </li>
          ))}
        </ul>
      )}
      <Button
        variant="light"
        type="submit"
        className={commonStyles.buttonSubmit}
        disabled={loading}
      >
        {loading ? "Procesando..." : "Enviar"}
      </Button>
    </Form>
    <ToastContainer position="top-right"  hideProgressBar />
    </>
  );
};

export default FormFile;
