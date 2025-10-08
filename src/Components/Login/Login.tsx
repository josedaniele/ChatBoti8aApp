import React, { useContext } from "react";
import { Form, Button } from "react-bootstrap";
import { useForm} from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import UserContext from "../Context/UserContext";
import api from "../../api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AxiosError } from "axios";
import type { UserContextType } from "../../types/user";
import styles from "./Login.module.css"
import commonStyles from "../Shared/Common.module.css"

interface LoginFormInputs {
  email: string;
  password: string;
}

const loginSchema = yup.object({
  email: yup.string().required("El email es requerido").email("Formato de mail invalido"),
  password: yup.string().required("La contrasena es requerida"),
}).required();

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useContext(UserContext) as UserContextType;

  const {
    register,
    formState: { errors },
    handleSubmit,
    clearErrors,
  } = useForm<LoginFormInputs>({
    mode: "onBlur",
    resolver: yupResolver(loginSchema),
  });

  const LoginUser: SubmitHandler<LoginFormInputs> = async (data) => {
    try {
      const response = await api.post("/api/Authenticate", {
        Email: data.email,
        Password: data.password,
      });
      login(response.data);
      toast.success("Inicio de sesión exitoso");
      setTimeout(() => {
        navigate("/", { replace: true });
      }, 3000);
    } catch (err: unknown) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message || "Error al iniciar sesión");
    }
  };

  return (
    <section className={styles.loginSectionLight}>
      <h2>BIENVENIDO/A</h2>
      <Form className={styles.loginFormGroup} onSubmit={handleSubmit(LoginUser)}>
        <Form.Group className="mb-3" controlId="formGroupEmail">
          <Form.Control
            className={styles.inputLogin}
            onFocus={() => clearErrors("email")}
            {...register("email")}
            type="email"
            placeholder="Email"
          />
          {errors.email && (
            <span className={`${commonStyles.alert} alert`} role="alert">
              {errors.email.message}
            </span>
          )}
        </Form.Group>
        <Form.Group className="mb-3" controlId="formGroupPassword">
          <Form.Control
            className={styles.inputLogin}
            type="password"
            onFocus={() => clearErrors("password")}
            {...register("password")}
            placeholder="Contraseña"
          />
          {errors.password && (
            <span className={`${commonStyles.alert} alert`} role="alert">
              {errors.password.message}
            </span>
          )}
        </Form.Group>
        <Button variant="light" className={styles.buttonLogin} type="submit">
          Iniciar sesión
        </Button>
      </Form>
      <div>
        <div className={styles.forgetPassword}>
          Olvidaste tu contraseña? <Link to="/">Recuperar</Link>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </section>
  );
};

export default Login;
