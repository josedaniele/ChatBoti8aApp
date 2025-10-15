import { useState, useCallback } from "react";
import api from "../../api";
import type { AxiosResponse, AxiosRequestConfig } from "axios";
import type { AdminType } from "../../types/entities";

interface UseAdminServiceReturn {
  loading: boolean;
  getAllAdmins: () => Promise<AxiosResponse<AdminType[]>>;
  getAdminByEmail: (email: string) => Promise<AxiosResponse<AdminType>>;
  deleteAdmin: (email: string) => Promise<AxiosResponse<void>>;
  createAdmin: (data: { email: string; name: string; lastName: string; password: string; enterpriseId: string }) => Promise<AxiosResponse<AdminType>>;
  updateAdmin: (  data: { email: string, name: string; lastName: string }) => Promise<AxiosResponse<AdminType>>;
}

export const useAdminService = (): UseAdminServiceReturn => {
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

  const getAllAdmins = (): Promise<AxiosResponse<AdminType[]>> =>
    request<AdminType[]>({ method: "get", url: "/api/Admin" });

  const getAdminByEmail = (email: string): Promise<AxiosResponse<AdminType>> =>
    request<AdminType>({ method: "get", url: `/api/Admin/${encodeURIComponent(email)}`});

  const deleteAdmin = (email: string): Promise<AxiosResponse<void>> =>
    request<void>({ method: "delete", url: "/api/Admin", data:`${email}`});

  const createAdmin = (data: { email: string; name: string; lastName: string; password: string; enterpriseId: string }): Promise<AxiosResponse<AdminType>> =>
    request<AdminType>({ method: "post", url: "/api/Admin", data: { email: data.email, name: data.name, lastname: data.lastName, password: data.password, enterpriseId: data.enterpriseId } });

  const updateAdmin = ( data: {email: string, name: string; lastName: string }): Promise<AxiosResponse<AdminType>> =>
    request<AdminType>({ method: "put", url: '/api/Admin', data: { email: data.email ,name: data.name, lastname: data.lastName } });

  return { loading, getAllAdmins, getAdminByEmail, deleteAdmin, createAdmin, updateAdmin };
};
