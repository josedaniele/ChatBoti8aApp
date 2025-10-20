import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { schemas } from "./schemas";
import { useEntityHandlers } from "./entityHandler";
import { useEnterpriseService } from "../../Enterprise/EnterpriseService";
import { fieldLabels, formFields } from "./formFields";
import { toast, ToastContainer } from "react-toastify";
import { useEffect, useState, type JSX } from "react";
import type { InferType } from "yup";
import type { AxiosError } from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Form } from "react-bootstrap";
import type { AdminType, EnterpriseType, SuperAdminType, WspUserType } from "../../../types/entities";
import commonStyles from "../../Shared/Common.module.css";
import styles from "./FormUser.module.css";

type Entity = "admin" | "superAdmin" | "enterprise" | "wspUser";

interface FormUserProps {
    entity: Entity;
    editMode?: boolean;
}
type EntityMap = {
    admin: AdminType;
    superAdmin: SuperAdminType;
    wspUser: WspUserType;
    enterprise: EnterpriseType;
};

type FormDataMap = {
    admin: InferType<typeof schemas.admin>;
    editAdmin: InferType<typeof schemas.editAdmin>
    superAdmin: InferType<typeof schemas.superAdmin>;
    editSuperAdmin: InferType<typeof schemas.editSuperAdmin>;
    wspUser: InferType<typeof schemas.wspUser>;
    editWspUser: InferType<typeof schemas.editWspUser>;
    enterprise: InferType<typeof schemas.enterprise>;
    editEnterprise: InferType<typeof schemas.editEnterprise>;
};

export const FormUser = ({ entity, editMode = false }: FormUserProps): JSX.Element => {
    const navigate = useNavigate();
    const { entityID } = useParams();
    const handlers = useEntityHandlers();
    const { getAllEnterprises } = useEnterpriseService();
    const [preEntity, setPreEntity] = useState<EntityMap[Entity] | null>(null);
    const [enterprises, setEnterprises] = useState<EnterpriseType[]>([]);

    const schemaKey = editMode ? (`edit${entity.charAt(0).toUpperCase()}${entity.slice(1)}`) : entity;
    const fieldsKey = schemaKey;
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
        if (!editMode || !entity) return;

        const handler = handlers[entity];
        if (!handler) return;

        const fetchEntity = async (): Promise<void> => {
            try {
                const res = await handler.get(entityID as string);
                setPreEntity(res.data as EntityMap[Entity]);
            } catch (err) {
                const error = err as AxiosError<string>;
                const defaultMsg =
                    entity === "enterprise"
                        ? "Error al traer los datos de la empresa"
                        : `Error al traer los datos del ${entity}`;
                toast.error(error.response?.data || defaultMsg);
            }
        };

        fetchEntity();
    }, []);


    useEffect(() => {
        if (!editMode || !preEntity) return;

        switch (entity) {
            case "admin":
            case "superAdmin":
                reset({
                    name: preEntity.name,
                    lastName: (preEntity as AdminType | SuperAdminType).lastName,
                });
                break;
            case "wspUser":
                reset({
                    name: preEntity.name,
                    lastName: (preEntity as WspUserType).lastName,
                    phoneNumber: (preEntity as WspUserType).phoneNumber,
                    hasGlobalAccess: (preEntity as WspUserType).hasGlobalAccess,
                });
                break;
            case "enterprise":
                reset({
                    name: preEntity.name,
                    taxIdentifier: (preEntity as EnterpriseType).taxIdentifier,
                    taxIdentifierType: (preEntity as EnterpriseType).taxIdentifierType,
                    countryCode: (preEntity as EnterpriseType).countryCode,
                    address: (preEntity as EnterpriseType).address,
                    industry: (preEntity as EnterpriseType).industry,
                });
                break;
        }
    }, [preEntity, editMode, entity]);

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
            if (entity === "admin") {
                const handler = handlers.admin;

                if (editMode) {
                    await handler.update({
                        email: entityID as string,
                        name: (data as any).name,
                        lastName: (data as any).lastName,
                    });
                    toast.success("Admin actualizado con éxito");
                } else {
                    await handler.create(data as any);
                    toast.success("Admin creado con éxito");
                }

                navigate("/admins");
            }

            else if (entity === "superAdmin") {
                const handler = handlers.superAdmin;

                if (editMode) {
                    await handler.update({
                        email: entityID as string,
                        name: (data as any).name,
                        lastName: (data as any).lastName,
                    });
                    toast.success("SuperAdmin actualizado con éxito");
                } else {
                    await handler.create(data as any);
                    toast.success("SuperAdmin creado con éxito");
                }

                navigate("/superadmins");
            }

            else if (entity === "wspUser") {
                const handler = handlers.wspUser;

                if (editMode) {
                    await handler.update({
                        phoneNumber: entityID as string,
                        name: (data as any).name,
                        lastName: (data as any).lastName,
                        hasGlobalAccess: (data as any).hasGlobalAccess
                    });
                    toast.success("Usuario actualizado con éxito");
                } else {
                    await handler.create(data as any);
                    toast.success("Usuario creado con éxito");
                }

                navigate("/wsp-users");
            }

            else if (entity === "enterprise") {
                const handler = handlers.enterprise;

                if (editMode) {
                    await handler.update({
                        name: (data as any).name,
                        taxIdentifier: (data as any).taxIdentifier,
                        taxIdentifierType: (data as any).taxIdentifierType,
                        countryCode: (data as any).countryCode,
                        address: (data as any).address,
                        industry: (data as any).industry,
                    });
                    toast.success("Empresa actualizada con éxito");
                } else {
                    await handler.create(data as any);
                    toast.success("Empresa creada con éxito");
                }

                navigate("/enterprises");
            }

        } catch (err) {
            const error = err as AxiosError<string>;
            toast.error(error.response?.data || "Error al crear o actualizar la entidad");
        }
    };

    return (
        <Form className={styles.formSection} onSubmit={handleSubmit(onSubmit)}>
            {fields.map((field) => {
                const fieldName = field as string;
                if (entity === "admin" && fieldName === "enterpriseId" && !editMode) {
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
                if (entity === "wspUser" && fieldName === "hasGlobalAccess") {
                    return (
                        <Form.Group key={fieldName} className="mb-3">
                            <Form.Select {...register("hasGlobalAccess")} onFocus={() => clearErrors(field)}>
                                <option value="">Acceso global</option>
                                <option value="true">Sí</option>
                                <option value="false">No</option>
                            </Form.Select>
                            {errors[field] && (
                                <span className={`${commonStyles.alert} alert`} role="alert">
                                    {errors[field]?.message as string}
                                </span>
                            )}
                        </Form.Group>
                    );
                }

                return (
                    <Form.Group key={String(field)} className="mb-3">
                        <Form.Control
                            {...register(field)}
                            placeholder={fieldLabels[field as string] || field}
                            onFocus={() => clearErrors(field)}
                        />
                        {errors[field] && (
                            <span className={`${commonStyles.alert} alert`} role="alert">{errors[field]?.message}</span>
                        )}
                    </Form.Group>
                );
            })}

            <Button className={commonStyles.buttonSubmit} variant="light" type="submit">
                {editMode ? "Actualizar" : "Crear"}
            </Button>
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
        </Form>
    );
};

export default FormUser;
