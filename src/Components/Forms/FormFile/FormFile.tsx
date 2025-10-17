import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { useFileService } from "../../File/FileService"
import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { Button, Form, FormControl, FormLabel } from "react-bootstrap";
import commonStyles from "../../Shared/Common.module.css";

type FormData = {
    files: FileList;
};

const SUPPORTED_FORMATS = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "image/png",
    "image/jpeg",
    "image/tiff",
    "image/bmp",
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const schema = yup.object({
  files: yup
    .mixed<FileList>()
    .required("Debe seleccionar al menos un archivo")
    .test("fileRequired", "Debe seleccionar al menos un archivo", (value) => value && value.length > 0)
    .test("fileType", function (value) {
      if (!value) return false;
      const invalidFiles = Array.from(value).filter(
        (file) => !SUPPORTED_FORMATS.includes(file.type)
      );
      if (invalidFiles.length > 0) {
        const fileNames = invalidFiles.map((f) => `"${f.name}"`).join(", ");
        return this.createError({
          message: `Formato no soportado en los archivos: ${fileNames}`,
        });
      }
      return true;
    })
    .test("fileSize", function (value) {
      if (!value) return false;
      const tooLargeFiles = Array.from(value).filter(
        (file) => file.size > MAX_FILE_SIZE
      );
      if (tooLargeFiles.length > 0) {
        const fileNames = tooLargeFiles.map((f) => `"${f.name}"`).join(", ");
        return this.createError({
          message: `Los siguientes archivos exceden los 10 MB: ${fileNames}`,
        });
      }
      return true;
    }),
});


const FormFile: React.FC = () => {
    const navigate = useNavigate();
    const { uploadFiles, loading } = useFileService();
    const { register, handleSubmit, watch,formState: { errors } } = useForm<FormData>({
        resolver: yupResolver(schema),
    });
     const files = watch("files");

    const onSubmit = async (data: FormData): Promise<void> => {
        try 
        {
            const response = await uploadFiles(data.files); 

            let hasError = false;
            response.data.forEach((fileResult) => {
            if (fileResult.success) {
                toast.success(`Archivo "${fileResult.fileName}" procesado correctamente`);
            } else {
                toast.error(`Error con "${fileResult.fileName}": ${fileResult.message}`);
                hasError = true;
            }
            });

            if (!hasError) {
                navigate("/files");
            }
        } catch (err) {
            const error = err as AxiosError<string>;
            toast.error(error.response?.data || "Error al subir el archivo");
        }
    };
    
    return (
     <Form onSubmit={handleSubmit(onSubmit)}>
        <FormLabel htmlFor="files">Subir archivos para embedding</FormLabel>
        <FormControl
            id="files"
            type="file"
            accept=".pdf,.xlsx,.png,.jpg,.jpeg,.tif,.tiff,.bmp"
            {...register("files")}
            multiple
            disabled={loading}
        />
        {errors.files && <p className={`${commonStyles.alert} alert`} role="alert">{errors.files.message}</p>}
        {files && files.length > 0 && (
        <ul className="mt-2">
          {Array.from(files).map((file, index) => (
            <li key={index}>{file.name}</li>
          ))}
        </ul>
      )}
        <Button variant="light" type="submit"className={commonStyles.buttonSubmit} disabled={loading}>
            {loading ? "Procesando..." : "Enviar"}
        </Button>
    </Form>
    );
};

export default FormFile;
