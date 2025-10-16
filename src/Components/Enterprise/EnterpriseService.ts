import { useState, useCallback } from "react";
import api from "../../api";
import type { AxiosResponse, AxiosRequestConfig } from "axios";
import type { EnterpriseType } from "../../types/entities";


interface UseEnterpriseServiceReturn {
  loading: boolean;
  getAllEnterprises: () => Promise<AxiosResponse<EnterpriseType[]>>;
  getEnterpriseByTaxID: (taxId: string) => Promise<AxiosResponse<EnterpriseType>>;
  createEnterprise: (data: { name: string; taxIdentifier: string; taxIdentifierType: string; countryCode: string; address: string, industry: string}) => Promise<AxiosResponse<EnterpriseType>>;
  deleteEnterprise: (id: string) => Promise<AxiosResponse<void>>;
  updateEnterprise: (  data: {name: string; taxIdentifier: string; taxIdentifierType: string; countryCode: string; address: string, industry: string }) => Promise<AxiosResponse<EnterpriseType>>;
}

export const useEnterpriseService = (): UseEnterpriseServiceReturn => {
  const [loading, setLoading] = useState<boolean>(false);

  const request = useCallback(
    async <T = any>(config: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
      setLoading(true);
      try {
        const response = await api<T>(config);
        await new Promise((resolve) => setTimeout(resolve, 300));
        setLoading(false);
        return response;
      } catch (error) {
        setLoading(false);
        throw error;
      }
    },
    []
  );

  const getAllEnterprises = (): Promise<AxiosResponse<EnterpriseType[]>> =>
    request<EnterpriseType[]>({ method: "get", url: "/api/Enterprise" });
  const getEnterpriseByTaxID = (taxId: string): Promise<AxiosResponse<EnterpriseType>> =>
    request<EnterpriseType>({ method: "get", url: `/api/Enterprise/${encodeURIComponent(taxId)}`});
  
  const deleteEnterprise = (id: string): Promise<AxiosResponse<void>> =>
    request<void>({ method: "delete", url: "/api/Enterprise", data:`${id}`});
  
  const createEnterprise = (data: { name: string; taxIdentifier: string; taxIdentifierType: string; countryCode: string; address: string, industry: string}): Promise<AxiosResponse<EnterpriseType>> =>
    request<EnterpriseType>({ method: "post", url: "/api/Enterprise", data: { name: data.name, taxIdentifier: data.taxIdentifier, taxIdentifierType: data.taxIdentifierType, countryCode: data.countryCode, address: data.address, industry: data.industry} });
  
  const updateEnterprise = (data: { name: string; taxIdentifier: string; taxIdentifierType: string; countryCode: string; address: string, industry: string}): Promise<AxiosResponse<EnterpriseType>> =>
    request<EnterpriseType>({ method: "put", url: "/api/Enterprise", data: { name: data.name, taxIdentifier: data.taxIdentifier, taxIdentifierType: data.taxIdentifierType, countryCode: data.countryCode, address: data.address, industry: data.industry} });


  return { loading, getAllEnterprises, getEnterpriseByTaxID, deleteEnterprise,createEnterprise, updateEnterprise };
};
