export const formFields = {
  superAdmin: ["name", "lastName", "email", "password"],
  editSuperAdmin: ["name", "lastName"],
  admin: ["name", "lastName", "email", "password", "enterpriseId"],
  editAdmin: ["name", "lastName"],
  wspUser: ["phoneNumber", "name", "lastName", "hasGlobalAccess"],
  editWspUser: ["name", "lastName", "hasGlobalAccess"],
  enterprise:["name", "taxIdentifier", "taxIdentifierType", "countryCode", "address", "industry"],
  editEnterprise:["name", "taxIdentifier", "taxIdentifierType", "countryCode", "address", "industry"]
};
export const fieldLabels: Record<string, string> = {
  name: "Nombre",
  lastName: "Apellido",
  email: "Correo electrónico",
  password: "Contraseña",
  enterpriseId: "Empresa",
  phoneNumber: "Teléfono",
  hasGlobalAccess: "Acceso global",
  taxIdentifier: "CUIT/CUIL",
  taxIdentifierType: "Tipo de identificador",
  countryCode: "Código de país",
  address: "Dirección",
  industry: "Industria",
};