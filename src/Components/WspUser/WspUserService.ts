import { useState, useCallback } from "react";
import api from "../../api";
import type { AxiosResponse, AxiosRequestConfig } from "axios";
import type { WspUserType } from "../../types/entities";

interface UseWspUserServiceReturn {
  loading: boolean;
  getAllWspUsers: () => Promise<AxiosResponse<WspUserType[]>>;
  getWspUserByPhoneNumber: (phoneNumber: string) => Promise<AxiosResponse<WspUserType>>;
  deleteWspUser: (phoneNumber: string) => Promise<AxiosResponse<void>>;
  createWspUser: (data: { phoneNumber: string; name: string; lastName: string; hasGlobalAccess: boolean}) => Promise<AxiosResponse<WspUserType>>;
  updateWspUser: (  data: { phoneNumber: string; name: string; lastName: string; hasGlobalAccess: boolean }) => Promise<AxiosResponse<WspUserType>>;
}

export const useWspUserService = (): UseWspUserServiceReturn => {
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

  const getAllWspUsers = (): Promise<AxiosResponse<WspUserType[]>> =>
    request<WspUserType[]>({ method: "get", url: "/api/WspUser/by-enterprise" });

  const getWspUserByPhoneNumber = (phoneNumber: string): Promise<AxiosResponse<WspUserType>> =>
    request<WspUserType>({ method: "get", url: `/api/WspUser/${encodeURIComponent(phoneNumber)}`});

  const deleteWspUser = (phoneNumber: string): Promise<AxiosResponse<void>> =>
    request<void>({ method: "delete", url: "/api/WspUser",  headers: { "Content-Type": "application/json" }, data: JSON.stringify(phoneNumber)});

  const createWspUser = (data: { phoneNumber: string; name: string; lastName: string; hasGlobalAccess: boolean}): Promise<AxiosResponse<WspUserType>> =>
    request<WspUserType>({ method: "post", url: "/api/WspUser", data: { phoneNumber: data.phoneNumber, name: data.name, lastname: data.lastName, hasGlobalAccess: data.hasGlobalAccess} });

  const updateWspUser = ( data: {phoneNumber: string; name: string; lastName: string; hasGlobalAccess: boolean; }): Promise<AxiosResponse<WspUserType>> =>
    request<WspUserType>({ method: "put", url: '/api/WspUser', data: { phoneNumber: data.phoneNumber, name: data.name, lastname: data.lastName, hasGlobalAccess: data.hasGlobalAccess } });

  return { loading, getAllWspUsers, getWspUserByPhoneNumber, deleteWspUser, createWspUser, updateWspUser };
};
