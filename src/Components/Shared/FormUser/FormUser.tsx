import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { schemas } from "./schemas";
import { useEntityHandlers } from "./entityHandler";
import { useEnterpriseService } from "../../Enterprise/EnterpriseService";
import { formFields } from "./formFields";
import { toast, ToastContainer } from "react-toastify";
import { useEffect, useState, type JSX } from "react";
import type { InferType } from "yup";
import type { AxiosError } from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Form } from "react-bootstrap";
import commonStyles from "../Common.module.css";
import styles from "./FormUser.module.css";
import type { AdminType } from "../../../types/entities";

type Entity = "admin"|"superAdmin";

interface FormUserProps {
    entity: Entity;
    editMode?: boolean;
}

interface Enterprise {
    id: string;
    name: string;
}

type FormDataMap = {
    admin: InferType<typeof schemas.admin>;
    editAdmin: InferType<typeof schemas.editAdmin>
    superAdmin: InferType<typeof schemas.superAdmin>;
    editSuperAdmin: InferType<typeof schemas.editSuperAdmin>;
    wspUser: InferType<typeof schemas.wspUser>;
};

export const FormUser = ({ entity, editMode = false }: FormUserProps): JSX.Element => {
    const navigate = useNavigate();
    const { userEmail } = useParams();
    const handlers = useEntityHandlers();
    const { getAllEnterprises } = useEnterpriseService();
    const [preAdmin, setPreAdmin] = useState<AdminType | null>(null);
    const [enterprises, setEnterprises] = useState<Enterprise[]>([]);

    const schemaKey = editMode ? (`edit${entity.charAt(0).toUpperCase()}${entity.slice(1)}`) : entity;
    const fieldsKey = schemaKey; 
    console.log(schemaKey)
    const schema = (schemas as any)[schemaKey];
    const fields = (formFields as any)[fieldsKey] as (keyof FormDataMap[Entity])[];

    const {
        register,
        handleSubmit,
        formState: { errors },
        clearErrors,
        reset,
    } = useForm<FormDataMap[Entity]>({
        mode: "onBlur",
        resolver: yupResolver(schema as any),
    });
    useEffect(() => {
        if (editMode) {
            const handler = handlers[entity];
            const fetchAdmin = async (): Promise<void> => {
                try {
                    const res = await handler.get(userEmail as string);
                    setPreAdmin(res.data);
                } catch (err) {
                    const error = err as AxiosError<string>;
                    toast.error(error.response?.data || `Error al traer los datos del ${entity}`);
                }
            }
            fetchAdmin();
        }
    }, [])
    useEffect(() => {
        if (preAdmin && editMode) {
            reset({
                name: preAdmin.name,
                lastName: (preAdmin as any).lastName,
            });
        }
    }, [preAdmin, editMode, reset]);
    useEffect(() => {
        if (!editMode && entity === "admin") {
            const fetchEnterprises = async (): Promise<void> => {
                try {
                    const res = await getAllEnterprises();
                    setEnterprises(res.data);
                } catch (err) {
                    const error = err as AxiosError<string>;
                    toast.error(error.response?.data || "Error al traer las empresas");
                }
            };
            fetchEnterprises();
        }
    }, []);

    const onSubmit = async (data: unknown): Promise<void> => {
        try {
            const handler = handlers[entity];
            if (!handler) throw new Error("Entidad desconocida");

            if (editMode) {
                if (entity === "admin" || entity === "superAdmin") {
                    await handler.update({
                        email: userEmail as string,
                        name: (data as any).name,
                        lastName: (data as any).lastName,
                    });
                } else if (entity === "wspUser") {
                    await handler.update((data as any).phoneNumber);
                }
                toast.success("Usuario actualizado con éxito");
                if (entity === "admin") navigate("/admins");
                else if (entity === "superAdmin") navigate("/superadmins");
                else if (entity === "wspUser") navigate("/users");
            } else {
                await handler.create(data as any);
                toast.success("Usuario creado con éxito");

                if (entity === "admin") navigate("/admins");
                else if (entity === "superAdmin") navigate("/superadmins");
                else if (entity === "wspUser") navigate("/users");
            }
        } catch (err) {
            const error = err as AxiosError<string>;
            toast.error(error.response?.data || "Error al crear la entidad");
        }
    };

    return (
        <Form className={styles.formSection} onSubmit={handleSubmit(onSubmit)}>
            {fields.map((field) => {
                const fieldName = field as keyof FormDataMap[Entity] | "enterpriseId";
                if (fieldName === "enterpriseId" && !editMode) {
                    return (
                        <Form.Group key={field} className="mb-3">
                            <Form.Select
                                {...register("enterpriseId")}
                                onFocus={() => clearErrors(field)}
                            >
                                <option value="">Selecciona una empresa</option>
                                {enterprises.map((e) => (
                                    <option key={e.id} value={e.id}>
                                        {e.name}
                                    </option>
                                ))}
                            </Form.Select>
                            {errors[field] && (
                                <span className={`${commonStyles.alert} alert`} role="alert">{errors[field]?.message as string}</span>
                            )}
                        </Form.Group>
                    );
                }

                return (
                    <Form.Group key={String(field)} className="mb-3">
                        <Form.Control
                            {...register(field)}
                            placeholder={
                                String(field).charAt(0).toUpperCase() +
                                String(field).slice(1)
                            }
                            onFocus={() => clearErrors(field)}
                        />
                        {errors[field] && (
                            <span className={`${commonStyles.alert} alert`} role="alert">{errors[field]?.message}</span>
                        )}
                    </Form.Group>
                );
            })}

            <Button className={commonStyles.buttonSubmit} variant="light" type="submit">
                {editMode ? `Actualizar ${entity}` : `Crear ${entity}`}
            </Button>
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
        </Form>
    );
};

export default FormUser;
