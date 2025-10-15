// formSchemas.ts
import * as yup from "yup";

const baseUserSchema = yup.object({
  name: yup.string().required("El nombre es requerido").matches(/^[a-zA-Z]+$/, "Solo letras"),
  lastName: yup.string().required("El apellido es requerido").matches(/^[a-zA-Z]+$/, "Solo letras"),
  email: yup.string().required("El email es requerido").email("Formato de email es inválido"),
  password: yup
    .string()
    .required("La contraseña es requerida")
    .matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/, "La contraseña debe tener por lo menos una mayúscula,una minúscula y  un número"),
});

export const schemas = {
  superAdmin: baseUserSchema,
  admin: baseUserSchema.shape({
    enterpriseId: yup.string().required("La empresa es requerida").uuid("Formato UUID inválido"),
  }),
  wspUser: yup.object({
    phoneNumber: yup
      .string()
      .required("El teléfono es requerido")
      .max(15, "Máximo 15 caracteres"),
    name: yup.string().nullable(),
    lastName: yup.string().nullable(),
    hasGlobalAccess: yup.boolean(),
  }),
  editAdmin:yup.object({
    name: yup.string().required("El nombre es requerido").matches(/^[a-zA-Z]+$/, "Solo letras"),
    lastName: yup.string().required("El apellido es requerido").matches(/^[a-zA-Z]+$/, "Solo letras"),
  }), 
  editSuperAdmin:yup.object({
    name: yup.string().required("El nombre es requerido").matches(/^[a-zA-Z]+$/, "Solo letras"),
    lastName: yup.string().required("El apellido es requerido").matches(/^[a-zA-Z]+$/, "Solo letras"),
  }), 
};
