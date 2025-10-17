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
