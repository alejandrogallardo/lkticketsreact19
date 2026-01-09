import { useMutation, useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "react-router-dom";
import { checkNewPasswordTokenAction } from "../../network/auth/check-new-password-token.action";
import ErrorMessage from "../../components/ErrorMessage";
import { useForm } from "react-hook-form";
import type { NewPasswordForm } from "../../types";
import { toast } from "react-toastify";
import CustomSpinnerButton from "../../components/CustomSpinnerButton";
import { resetPasswordAction } from "../../network/auth/reset-password.action";

export default function NewPasswordView() {
    const params = useParams();
    const token = params.token!;
    const navigate = useNavigate();
    
    const initialValues: NewPasswordForm = {
        password: '',
        password_confirmation: '',
    }
    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<NewPasswordForm>({ defaultValues: initialValues });

    const { mutate, isPending } = useMutation({
    mutationFn: ({ id, password }: { id: number; password: string }) => resetPasswordAction(id, password),
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      toast.success('Tu contraseña ha sido restablecida correctamente.');
      reset();
      navigate('/');
    }
  })

  const password = watch('password');

    const { data, isError, error } = useQuery({
        queryKey: ['checkNewPasswordToken', token],
        queryFn: () => checkNewPasswordTokenAction(token),
        retry: false,
    });

    if (isError) {
        return (
            <div className="space-y-8 p-10 mt-10 bg-white rounded-lg">
                <ErrorMessage>{error.message}</ErrorMessage>
                <Link
                    to={'/auth/forgot-password'}
                    className="w-full block px-6 py-3 mt-5 text-white text-center uppercase font-bold rounded-lg transition-colors cursor-pointer bg-indigo-600  hover:bg-indigo-700"
                >
                    Solicitar un nuevo link
                </Link>
            </div>
        )
    }

    const handleResetPassword = (formData: NewPasswordForm) => {
        const { password } = formData;
        const id = data!.id;
        mutate({id, password});
    }

    if (data) return (
        <>
            <h1 className="text-5xl font-black text-white">Crear Cuenta</h1>
            <p className="text-2xl font-light text-white mt-5">
                Llena el formulario para {''}
                <span className=" text-fuchsia-500 font-bold"> crear tu cuenta</span>
            </p>

            <form
                onSubmit={handleSubmit(handleResetPassword)}
                className="space-y-8 p-10  bg-white mt-10 rounded-lg"
                noValidate
            >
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
