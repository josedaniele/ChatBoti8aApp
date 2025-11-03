import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "../../../api";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import styles from "./ChangePasswordForm.module.css"
import commonStyles from "../../Shared/Common.module.css"

const tokenSchema = yup.object({
  token: yup.string().required("Por favor introduzca un token"),
});

const changePasswordSchema = yup.object({
  password: yup
    .string()
    .required("La contraseña es requerida")
    .min(8, "Debe tener al menos 8 caracteres")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)([A-Za-z\d]|[^ ])*$/,
      "Debe contener al menos una minúscula, una mayúscula y un número"
    ),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Las contraseñas deben coincidir")
    .required("La confirmación es requerida"),
});

interface TokenFormValues {
  token: string;
}

interface PasswordFormValues {
  password: string;
  confirmPassword: string;
}

const ChangePasswordForm: React.FC = () => {
  const [tokenValid, setTokenValid] = useState<string | null>(null);
  const navigate = useNavigate();

  const tokenForm = useForm<TokenFormValues>({
    mode: "onBlur",
    resolver: yupResolver(tokenSchema),
  });

  const passwordForm = useForm<PasswordFormValues>({
    mode: "onBlur",
    resolver: yupResolver(changePasswordSchema),
  });

  const onSubmitToken: SubmitHandler<TokenFormValues> = async (data) => {
    try {
      const response = await api.post("/api/User/validateToken", data.token);
      setTokenValid(response.data);
      toast.success("Token válido");
    } catch (error) {
      toast.error("Token inválido");
    }
  };

  const onSubmitPassword: SubmitHandler<PasswordFormValues> = async (data) => {
    try {
      const response = await api.patch("/api/User", {
        tokenRecover: tokenValid,
        newPassword: data.password,
      });
      if (response) {
        toast.success("Contraseña cambiada con éxito");
        setTimeout(() => navigate("/", { replace: true }), 2000);
      }
    } catch (error) {
      toast.error("No se pudo cambiar la contraseña");
    }
  };

  return (
    <>
        {!tokenValid ? (
          <Form className={styles.formGroup} onSubmit={tokenForm.handleSubmit(onSubmitToken)}>
            <p>{tokenValid ? "Cambiar contraseña" : "Introduzca el token"}</p>
            <Form.Group className="mb-3" controlId="formGroupToken">
              <Form.Control
                onFocus={() => tokenForm.clearErrors("token")}
                {...tokenForm.register("token")}
                type="text"
                placeholder="Número de token"
              />
              {tokenForm.formState.errors.token && (
                <span className={commonStyles.alert} role="alert">
                  {tokenForm.formState.errors.token.message}
                </span>
              )}
            </Form.Group>
            <Button variant="light" className={commonStyles.buttonSubmit} type="submit">
              Continuar
            </Button>
          </Form>
        ) : (
          <Form className={styles.formGroup} onSubmit={passwordForm.handleSubmit(onSubmitPassword)}>
            <p>Ingrese su nueva contraseña</p>
            <Form.Group className="mb-3" controlId="formGroupPassword">
              <Form.Control
                onFocus={() => passwordForm.clearErrors("password")}
                {...passwordForm.register("password")}
                type="password"
                placeholder="Nueva contraseña"
              />
              {passwordForm.formState.errors.password && (
                <span className={commonStyles.alert} role="alert">
                  {passwordForm.formState.errors.password.message}
                </span>
              )}
            </Form.Group>

            <Form.Group className="mb-3" controlId="formGroupConfirmPassword">
              <Form.Control
                onFocus={() => passwordForm.clearErrors("confirmPassword")}
                {...passwordForm.register("confirmPassword")}
                type="password"
                placeholder="Confirmar contraseña"
              />
              {passwordForm.formState.errors.confirmPassword && (
                <span className={commonStyles.alert} role="alert">
                  {passwordForm.formState.errors.confirmPassword.message}
                </span>
              )}
            </Form.Group>

          <Button variant="light" className={commonStyles.buttonSubmit} type="submit">
              Cambiar contraseña
            </Button>
          </Form>
        )}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </>
  );
};

export default ChangePasswordForm;
