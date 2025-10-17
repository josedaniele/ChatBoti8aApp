import type { AxiosRequestConfig, AxiosResponse } from "axios";

export interface TableProps<T> {
  columns: string[];
  data: T[];
  renderRow: (item: T) => React.ReactNode;
}
export interface ToastModal {
  message: string | null;
  display: boolean;
  error: boolean;
}
export type SendRequestFn = <T = any>(config: { method: string; url: string; data?: any }) => Promise<AxiosResponse<T>>;
export interface UseAxiosLoaderReturn {
  loading: boolean;
  sendRequest: <T = any>(config: AxiosRequestConfig) => Promise<AxiosResponse<T>>;
}
export interface UserSearchProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  searchText: string
}