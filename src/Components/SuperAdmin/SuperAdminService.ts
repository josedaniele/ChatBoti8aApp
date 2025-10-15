import { useState, useCallback } from "react";
import api from "../../api";
import type { AxiosResponse, AxiosRequestConfig } from "axios";
import type { SuperAdminType } from "../../types/entities";

interface UseSuperAdminServiceReturn {
  loading: boolean;
  getAllSuperAdmins: () => Promise<AxiosResponse<SuperAdminType[]>>;
  getSuperAdminByEmail: (email: string) => Promise<AxiosResponse<SuperAdminType>>;
  deleteSuperAdmin: (email: string) => Promise<AxiosResponse<void>>;
  createSuperAdmin: (data: { email: string; name: string; lastName: string; password: string;}) => Promise<AxiosResponse<SuperAdminType>>;
  updateSuperAdmin: (  data: { email: string, name: string; lastName: string }) => Promise<AxiosResponse<SuperAdminType>>;
}

export const useSuperAdminService = (): UseSuperAdminServiceReturn => {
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

  const getAllSuperAdmins = (): Promise<AxiosResponse<SuperAdminType[]>> =>
    request<SuperAdminType[]>({ method: "get", url: "/api/SuperAdmin" });

  const getSuperAdminByEmail = (email: string): Promise<AxiosResponse<SuperAdminType>> =>
    request<SuperAdminType>({ method: "get", url: `/api/SuperAdmin/${encodeURIComponent(email)}`});

  const deleteSuperAdmin = (email: string): Promise<AxiosResponse<void>> =>
    request<void>({ method: "delete", url: "/api/SuperAdmin", data:`${email}`});

  const createSuperAdmin = (data: { email: string; name: string; lastName: string; password: string;}): Promise<AxiosResponse<SuperAdminType>> =>
    request<SuperAdminType>({ method: "post", url: "/api/SuperAdmin", data: { email: data.email, name: data.name, lastname: data.lastName, password: data.password} });

  const updateSuperAdmin = ( data: {email: string, name: string; lastName: string }): Promise<AxiosResponse<SuperAdminType>> =>
    request<SuperAdminType>({ method: "put", url: '/api/SuperAdmin', data: { email: data.email ,name: data.name, lastname: data.lastName } });

  return { loading, getAllSuperAdmins, getSuperAdminByEmail, deleteSuperAdmin, createSuperAdmin, updateSuperAdmin };
};
