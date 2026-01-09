import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import ErrorMessage from "../../components/ErrorMessage";
import type { UserLoginForm } from "../../types";
import { useAuthStore } from "./store/auth.store";
import { toast } from "react-toastify";
import CustomSpinnerButton from "../../components/CustomSpinnerButton";
import { useState } from "react";

export default function LoginView() {
    const navigate = useNavigate();
    const { login } = useAuthStore();
    const [show, setShow] = useState<boolean>(false)
    const [showPassword, setShowPassword] = useState<boolean>(false);


    const initialValues: UserLoginForm = {
        email: '',
        password: '',
    }
    const { register, handleSubmit, formState: { errors } } = useForm<UserLoginForm>({ defaultValues: initialValues })

    const handleLogin = async (formData: UserLoginForm) => {
        setShow(true);
        const { email, password } = formData;
        const isValid = await login(email, password);
        if (isValid) {
            navigate('/dashboard');
            setShow(false);
            return;
        }
        if (!isValid) {
            toast.error('Correo o/y contraseña no validos');
        }
        setShow(false);
    }

    return (
        <>
            <h1 className="text-5xl font-black text-white">Iniciar Sessión</h1>
            <p className="text-2xl font-light text-white mt-5">

            </p>
            <form
                onSubmit={handleSubmit(handleLogin)}
                className="space-y-8 p-10 mt-10 bg-white rounded-lg"
                noValidate
            >
                <div className="flex flex-col gap-2">
                    <label
                        className="font-normal text-2xl"
                        htmlFor="email"
                    >Email</label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Email de Registro"
                        className={`w-full p-3 border rounded-lg ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                        {...register("email", {
                            required: "El Email es obligatorio",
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

                <div className="flex flex-col gap-2">
                    <label
                        className="font-normal text-2xl"
                        htmlFor="password"
                    >Password</label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password de Registro"
                            className={`w-full p-3 border rounded-lg ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
                            {...register("password", {
                                required: "El Password es obligatorio",
                            })}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                        >
                            {showPassword ? <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                            </svg>
                                : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                </svg>
                            }
                        </button>
                    </div>
                    {errors.password && (
                        <ErrorMessage>{errors.password.message}</ErrorMessage>
                    )}
                </div>
                <CustomSpinnerButton show={show} width='w-full' text='Iniciar Sesión' loadingText='Verificando...' />
            </form>

            <nav className="mt-5 flex flex-col space-y-4">
                <Link to={'/auth/forgot-password'} className="text-center text-gray-300 font-normal">
                    Olvidaste tu contaseña, Reestablecer
                </Link>
                <Link to={'/create-ticket'} className="text-center text-gray-300 font-normal bg-amber-500 p-3">
                    Crear Ticket
                </Link>
            </nav>
        </>
    )
}
