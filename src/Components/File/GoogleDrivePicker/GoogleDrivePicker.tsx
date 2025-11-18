import React, { useEffect } from "react";
import { Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { useGoogleDriveService } from "../GoogleDriveService";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle } from '@fortawesome/free-brands-svg-icons';
import styles from "../File.module.css";

interface GoogleDrivePickerProps {
  setSelectedFolder: React.Dispatch<React.SetStateAction<string>>;
  setChanges: React.Dispatch<React.SetStateAction<boolean>>;
  changes: boolean;
}
declare const gapi: any;
declare const google: any;

const GoogleDrivePicker: React.FC<GoogleDrivePickerProps> = ({ setSelectedFolder, setChanges, changes }) => {
    const { getToken, selectFolder } = useGoogleDriveService();

    useEffect(() => {
        const loadScripts = (): void => {
            const gapiScript = document.createElement("script");
            gapiScript.src = "https://apis.google.com/js/api.js";
            gapiScript.async = true;
            document.body.appendChild(gapiScript);

            const pickerScript = document.createElement("script");
            pickerScript.src = "https://accounts.google.com/gsi/client";
            pickerScript.async = true;
            document.body.appendChild(pickerScript);
        };
        loadScripts();
    }, []);

    const handleOpenPicker = async (): Promise<void> => {
        try {
            const response = await getToken();
            const oauthToken = response.data.accessToken;

            await new Promise((resolve) => gapi.load("picker", resolve));

            const view = new google.picker.DocsView()
                .setIncludeFolders(true)
                .setSelectFolderEnabled(true)
                .setParent("root");      
            
            const picker =await new google.picker.PickerBuilder()
                .addView(view)
                .setOAuthToken(oauthToken)
                .setDeveloperKey(`${import.meta.env.VITE_API_KEY_PICKER_GOOGLE}`)
                .setCallback(async(data: any) => {
                    if (data.action === google.picker.Action.PICKED) {
                        const folder = data.docs[0];
                        if (folder.mimeType === "application/vnd.google-apps.folder") {
                            await selectFolder(folder.id, folder.name);
                            setSelectedFolder(folder.name);
                            toast.success(`Carpeta "${folder.name}" seleccionada correctamente`);
                            setChanges(!changes);
                        }else{
                            toast.warning("Solo se pueden seleccionar carpetas");
                        }
                    }
                })
                .build();

            picker.setVisible(true);
        } catch (err) {
            console.error("Error abriendo Google Picker", err);
            toast.error("No se pudo abrir el selector de Google Drive");
        }
    };
    return (
        <Button variant="light" onClick={handleOpenPicker} className={styles.buttonDrive}>
             <FontAwesomeIcon icon={faGoogle} /> Seleccionar carpeta de drive
        </Button>
    );
};

export default GoogleDrivePicker;
