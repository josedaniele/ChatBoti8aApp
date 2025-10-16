

export interface AdminType {
  email: string;
  name: string;
  lastName: string;
  password: string;
  enterpriseId: string
}
export interface SuperAdminType{
  email: string;
  name: string;
  lastName: string;
  password: string;
}
export interface WspUserType{
  id: string;
  phoneNumber: string;
  name: string;
  lastName: string;
  enterpriseId: string;
  hasGlobalAccess: boolean;
}
export interface EnterpriseType{
  id: string;
  name: string;
  taxIdentifier: string;
  taxIdentifierType: string;
  countryCode: string
  address: string;
  industry: string;

}