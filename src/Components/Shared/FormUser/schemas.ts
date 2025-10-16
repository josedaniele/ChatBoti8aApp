// formSchemas.ts
import * as yup from "yup";

const baseUserSchema = yup.object({
  name: yup.string().matches(/^[a-zA-Z]+$/, "Solo letras").required("El nombre es requerido"),
  lastName: yup.string().matches(/^[a-zA-Z]+$/, "Solo letras").required("El apellido es requerido"),
  email: yup.string().email("Formato de email es inválido").required("El email es requerido"),
  password: yup
    .string()
    .matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/, "La contraseña debe tener por lo menos una mayúscula,una minúscula y  un número")
    .required("La contraseña es requerida"),
});

export const schemas = {
  superAdmin: baseUserSchema,
  admin: baseUserSchema.shape({
    enterpriseId: yup.string().uuid("Formato UUID inválido").required("La empresa es requerida"),
  }),
  wspUser: yup.object({
    phoneNumber: yup.string().max(15, "Máximo 15 caracteres").required("El teléfono es requerido"),
    name: yup.string().nullable(),
    lastName: yup.string().nullable(),
    hasGlobalAccess: yup.boolean().transform((value, originalValue) => originalValue === "true").required("El campo es obligatorio"),
  }),
  editWspUser: yup.object({
    name: yup.string().nullable(),
    lastName: yup.string().nullable(),
    hasGlobalAccess: yup.boolean().transform((value, originalValue) => originalValue === "true").required("El campo es obligatorio"),
  }),
  editAdmin: yup.object({
    name: yup.string().required("El nombre es requerido").matches(/^[a-zA-Z]+$/, "Solo letras"),
    lastName: yup.string().required("El apellido es requerido").matches(/^[a-zA-Z]+$/, "Solo letras"),
  }),
  editSuperAdmin: yup.object({
    name: yup.string().required("El nombre es requerido").matches(/^[a-zA-Z]+$/, "Solo letras"),
    lastName: yup.string().required("El apellido es requerido").matches(/^[a-zA-Z]+$/, "Solo letras"),
  }),
  enterprise: yup.object({
    name: yup.string().max(200, "Maximo 200 caracteres").required("El nombre de la empresa es requerido"),
    taxIdentifier: yup.string().max(50, "Maximo 50 caracteres").required("El taxID es requerido"),
    taxIdentifierType: yup.string().max(10, "Maximo 10 caracteres").required("El tipo de identificador fiscal es requerido"),
    countryCode: yup.string().max(3, "Maximo 3 caracteres").nullable(),
    address: yup.string().max(250, "Maximo 250 caracteres").nullable(),
    industry: yup.string().max(100, "Maximo 100 caracteres").nullable()
  }),
  editEnterprise: yup.object({
    name: yup.string().max(200, "Maximo 200 caracteres").required("El nombre de la empresa es requerido"),
    taxIdentifier: yup.string().max(50, "Maximo 50 caracteres").required("El taxID es requerido"),
    taxIdentifierType: yup.string().max(10, "Maximo 10 caracteres").required("El tipo de identificador fiscal es requerido"),
    countryCode: yup.string().max(3, "Maximo 3 caracteres").nullable(),
    address: yup.string().max(250, "Maximo 250 caracteres").nullable(),
    industry: yup.string().max(100, "Maximo 100 caracteres").nullable()
  })
};
