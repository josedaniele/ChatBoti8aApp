import * as yup from "yup";

const SUPPORTED_FORMATS = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "image/png",
  "image/jpeg",
  "image/tiff",
  "image/bmp",
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export const schema = yup.object({
  files: yup
    .array()
    .of(yup.mixed<File>().required())
    .required("Debe seleccionar al menos un archivo")
    .min(1, "Debe seleccionar al menos un archivo")
    .test("fileType", function (value) {
      if (!value) return false;
      const invalidFiles = value.filter(
        (file): file is File => !!file && !SUPPORTED_FORMATS.includes(file.type)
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
      const tooLargeFiles = value.filter(
        (file): file is File => !!file && file.size > MAX_FILE_SIZE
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
