import { useState, useCallback } from "react";
import api from "../../api";
import type { AxiosResponse, AxiosRequestConfig } from "axios";
import type { FileType } from "../../types/entities";

export interface FileUploadResult {
    fileName: string;
    success: string;
    message: string;
}

interface UseFileServiceReturn {
    loading: boolean;
    getFiles: () => Promise<AxiosResponse<FileType[]>>;
    uploadFiles: (files: { file: File; layoutMode: boolean; phoneNumber: string }[]) => Promise<AxiosResponse<FileUploadResult[]>>;
    deleteFile: (fileName: string) => Promise<AxiosResponse<void>>;
}

export const useFileService = (): UseFileServiceReturn => {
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

    const getFiles = (): Promise<AxiosResponse<FileType[]>> =>
        request<FileType[]>({
            method: "get",
            url: "/api/File",
        });

    const uploadFiles = (files: { file: File; layoutMode: boolean; phoneNumber: string }[]): Promise<AxiosResponse<FileUploadResult[]>> => {
        const formData = new FormData();

        files.forEach((item) => {
            formData.append("Files", item.file);
            formData.append("UseLayoutModes", String(item.layoutMode));
            formData.append("PhoneNumbers", String(item.phoneNumber));
        });

        return request<FileUploadResult[]>({
            method: "post",
            url: "/api/File",
            data: formData,
            headers: { "Content-Type": "multipart/form-data" },
        });
    };

    const deleteFile = (fileName: string): Promise<AxiosResponse<void>> => {
        const formData = new FormData();
        formData.append("fileName", fileName);

        return request<void>({
            method: "delete",
            url: "/api/File",
            data: formData,
            headers: { "Content-Type": "multipart/form-data" },
        });
    };

    return { loading, getFiles, uploadFiles, deleteFile };
};
