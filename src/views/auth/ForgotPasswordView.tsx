import { useForm } from "react-hook-form";
import type { UserEmailForm } from "../../types";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { forgotPasswordAction } from "../../network/auth/forgot-password.action";
import { Link } from "react-router-dom";
import ErrorMessage from "../../components/ErrorMessage";
import CustomSpinnerButton from "../../components/CustomSpinnerButton";
import { useState } from "react";

export default function ForgotPasswordView() {
  const [show, setShow] = useState<boolean>(false)
  const initialValues: UserEmailForm = {
    email: ''
  }
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues });

  const {mutate} = useMutation({
    mutationFn: forgotPasswordAction,
    onError: (error) => {
        toast.error(error.message);
        setShow(false);
    },
    onSuccess: () => {
        toast.success('Revisa la bandeja de tu email.');
        setShow(false);
        reset();
    }
  });
  
  const handleForgotPassword = (formData: UserEmailForm ) => {
    setShow(true);
    mutate(formData);
  }
  return (
    <>
    <h1 className="text-5xl font-black text-white">Reestablecer password</h1>
      <p className="text-2xl font-light text-white mt-5">
        Olvidaste tu password? coloca tu email {''}
        <span className=" text-indigo-500 font-bold"> para crear uno nuevo</span>
      </p>
      <form
        onSubmit={handleSubmit(handleForgotPassword)}
        className="space-y-8 p-10 mt-10 bg-white rounded-lg"
        noValidate
      >
        <div className="flex flex-col gap-5">
          <label
            className="font-normal text-2xl"
            htmlFor="email"
          >Email</label>
          <input
            id="email"
            type="email"
            placeholder="Email de Registro"
            className="w-full p-3  border-gray-300 border rounded-lg"
            {...register("email", {
              required: "El Email de registro es obligatorio",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "E-mail no válido",
              },
            })}
          />
          {errors.email && (
            <ErrorMessage>{errors.email.message}</ErrorMessage>
          )}
        </div>
        <CustomSpinnerButton show={show} width='w-full' text='Enviar Instrucciones' loadingText='Verificando...' />
      </form>

      <nav className="mt-10 flex flex-col space-y-4">
        <Link
          to='/'
          className="text-center text-gray-300 font-normal"
        >
          ¿Ya tienes cuenta? Iniciar Sesión
        </Link>
      </nav>
    </>
  )
}
