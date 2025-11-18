import { useState, useCallback } from "react";
import api from "../../api";
import type { AxiosResponse, AxiosRequestConfig } from "axios";

interface GoogleDriveFolder {
    folderId: string;
    folderName: string;
}

interface UseGoogleDriveServiceReturn {
    loading: boolean;
    getAuthorizationUrl: () => Promise<AxiosResponse<{ url: string }>>;
    checkIfAuthenticated: () => Promise<AxiosResponse<{ authenticated: boolean }>>;
    getToken: () => Promise<AxiosResponse<{ accessToken: string }>>;
    selectFolder: (folderId: string, folderName:string) => Promise<AxiosResponse<string>>;
    getSelectedFolder: () => Promise<AxiosResponse<GoogleDriveFolder>>;
    syncDriveFiles: () => Promise<AxiosResponse<string>>
    disconnect: () => Promise<AxiosResponse<string>>; 
}

export const useGoogleDriveService = (): UseGoogleDriveServiceReturn => {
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

    const getAuthorizationUrl = (): Promise<AxiosResponse<{ url: string }>> =>
        request<{ url: string }>({ method: "get", url: "/api/GoogleDrive/auth-url" });

    const checkIfAuthenticated = (): Promise<AxiosResponse<{ authenticated: boolean }>> =>
        request<{ authenticated: boolean }>({
            method: "get",
            url: "/api/GoogleDrive/is-authenticated",
        });

    const getToken = (): Promise<AxiosResponse<{ accessToken: string }>> =>
        request<{ accessToken: string }>({
            method: "get",
            url: "/api/GoogleDrive/token",
        });

    const selectFolder = (folderId: string, folderName: string): Promise<AxiosResponse<string>> =>
        request<string>({
            method: "post",
            url: "/api/GoogleDrive/select-folder",
            data: {folderId: folderId, folderName: folderName},
        });

    const getSelectedFolder = (): Promise<AxiosResponse<GoogleDriveFolder>> =>
        request<GoogleDriveFolder>({
            method: "get",
            url: "/api/GoogleDrive/selected-folder",
        });
    const syncDriveFiles = () : Promise<AxiosResponse<string>> =>
        request<string>({
            method:"post",
            url: "/api/GoogleDrive/sync",
        })
     const disconnect = (): Promise<AxiosResponse<string>> =>
        request<string>({
            method: "post",
            url: "/api/GoogleDrive/disconnect",
        });    
    

    return {
        loading,
        getAuthorizationUrl,
        checkIfAuthenticated,
        getToken,
        selectFolder,
        getSelectedFolder,
        syncDriveFiles,
        disconnect,
    };
};
