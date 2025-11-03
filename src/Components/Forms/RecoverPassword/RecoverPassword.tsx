import { Button, Form } from "react-bootstrap";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "../../../api";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import styles from "./RecoverPassword.module.css"
import commonStyles from "../../Shared/Common.module.css"

interface RecoverPasswordForm {
  email: string;
}

const emailSchema = yup.object({
  email: yup
    .string()
    .required("El email es requerido")
    .email("Formato de mail inválido"),
});

const RecoverPassword: React.FC = () => {
  const navigate = useNavigate();

  const {
    register,
    formState: { errors },
    handleSubmit,
    clearErrors,
  } = useForm<RecoverPasswordForm>({
    mode: "onBlur",
    resolver: yupResolver(emailSchema),
  });

  const onSubmit: SubmitHandler<RecoverPasswordForm> = async (data) => {
    try {
      const response = await api.post(`api/User/createToken?email=${data.email}`);

      if (response.status === 200) {
        toast.success("Token enviado con éxito");
        setTimeout(() => {
          navigate("/forget-password/validate-token", { replace: true });
        }, 2000);
      }
    } catch (error) {
      toast.error("Error al enviar el token");
      console.error(error);
    }
  };

  return (
    <>
      <Form className={styles.formGroup} onSubmit={handleSubmit(onSubmit)}>
        <p>Ingresá tu email</p>
        <Form.Group className="mb-3" controlId="formGroupEmail">
          <Form.Control
            onFocus={() => clearErrors("email")}
            type="email"
            placeholder="example@gmail.com"
            {...register("email")}
          />
          {errors.email && (
            <span className={`${commonStyles.alert}`} role="alert">
              {errors.email.message}
            </span>
          )}
        </Form.Group>
        <Button variant="light" className={commonStyles.buttonSubmit} type="submit">
          Enviar
        </Button>
      </Form>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </>
  );
};

export default RecoverPassword;
