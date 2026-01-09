import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import { UserRegistrationForm } from "../../types";
import ErrorMessage from "../../components/ErrorMessage";
import { registerAction } from "../../network/auth/register.action";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { checkTokenAction } from "../../network/auth/check-token.acction";
import CustomSpinnerButton from "../../components/CustomSpinnerButton";
import { useEffect } from "react";

export default function RegisterView() {
  const initialValues: UserRegistrationForm = {
    name: '',
    surname: '',
    email: '',
    password: '',
    role_id: 0,
    password_confirmation: '',
  }
  const params = useParams();
  const token = params.token!;
  const navigate = useNavigate();

  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<UserRegistrationForm>({ defaultValues: initialValues });

  const { mutate, isPending } = useMutation({
    mutationFn: registerAction,
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      toast.success('Usuario registrado, revisa tu email.');
      reset();
      navigate('/');
    }
  })

  const password = watch('password');

  const { data, isError, error } = useQuery({
    queryKey: ['checkToken', token],
    queryFn: () => checkTokenAction(token),
    retry: false,
  });

  /* ESTO ES INCORRECTO, VERIFICAR LUEGO
  if (isError) {
    toast.error(error.message);
    navigate('/');
  }*/

  useEffect(() => {
    if (isError) {
      toast.error(error.message);
      navigate('/');
    }
  }, [isError, error, navigate]);

  const handleRegister = (formData: UserRegistrationForm) => {
    const { password_confirmation, ...dataToSubmit } = formData;
    dataToSubmit.email = data.email;
    dataToSubmit.role_id = data.role_id;
    mutate(dataToSubmit);
  }

  if (data) return (
    <>
      <h1 className="text-5xl font-black text-white">Crear Cuenta</h1>
      <p className="text-2xl font-light text-white mt-5">
        Llena el formulario para {''}
        <span className=" text-fuchsia-500 font-bold"> crear tu cuenta</span>
      </p>

      <form
        onSubmit={handleSubmit(handleRegister)}
        className="space-y-8 p-10  bg-white mt-10 rounded-lg"
        noValidate
      >

        <div className="flex flex-col gap-2">
          <label
            className="font-normal text-2xl"
          >Nombre</label>
          <input
            type="name"
            placeholder="Nombre de Registro"
            className="w-full p-3  border-gray-300 border rounded-lg"
            {...register("name", {
              required: "El Nombre de usuario es obligatorio",
            })}
          />
          {errors.name && (
            <ErrorMessage>{errors.name.message}</ErrorMessage>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            className="font-normal text-2xl"
          >Apellido</label>
          <input
            type="surname"
            placeholder="Apellido de Registro"
            className="w-full p-3  border-gray-300 border rounded-lg"
            {...register("surname", {
              required: "El Apellido de usuario es obligatorio",
            })}
          />
          {errors.surname && (
            <ErrorMessage>{errors.surname.message}</ErrorMessage>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            className="font-normal text-2xl"
          >Password</label>

          <input
            type="password"
            placeholder="Password de Registro"
            className="w-full p-3  border-gray-300 border rounded-lg"
            {...register("password", {
              required: "El Password es obligatorio",
              minLength: {
                value: 6,
                message: 'El Password debe ser mínimo de 8 caracteres'
              }
            })}
          />
          {errors.password && (
            <ErrorMessage>{errors.password.message}</ErrorMessage>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            className="font-normal text-2xl"
          >Repetir Password</label>

          <input
            id="password_confirmation"
            type="password"
            placeholder="Repite Password de Registro"
            className="w-full p-3  border-gray-300 border rounded-lg"
            {...register("password_confirmation", {
              required: "Repetir Password es obligatorio",
              validate: value => value === password || 'Los Passwords no son iguales'
            })}
          />

          {errors.password_confirmation && (
            <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>
          )}
        </div>
        <CustomSpinnerButton show={isPending} />
      </form>

      <nav className="mt-10 flex flex-col space-y-4">
        <Link to={'/auth/login'} className="text-center text-gray-300 font-normal">
          Ya tienes cuenta, Iniciar Sesión
        </Link>
        <Link to={'/auth/forgot-password'} className="text-center text-gray-300 font-normal">
          Olvidaste tu contaseña, Reestablecer
        </Link>
      </nav>
    </>
  )
}