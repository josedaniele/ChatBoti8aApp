import { useState, useCallback } from "react";
import api from "../../api";
import type { AxiosResponse, AxiosRequestConfig } from "axios";

export interface EnterpriseType {
  id: string;
  name: string;
}

interface UseEnterpriseServiceReturn {
  loading: boolean;
  getAllEnterprises: () => Promise<AxiosResponse<EnterpriseType[]>>;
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

  return { loading, getAllEnterprises };
};
