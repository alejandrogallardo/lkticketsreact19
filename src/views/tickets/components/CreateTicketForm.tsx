import { useForm } from "react-hook-form";
import type { CreateTicket } from "../../../types";
import ErrorMessage from "../../../components/ErrorMessage";
import { useMutation } from "@tanstack/react-query";
import { createTicketAction } from "../../../network/tickets/create-ticket.action";
import { toast } from "react-toastify";
import CustomSpinnerButton from "../../../components/CustomSpinnerButton";

export default function CreateTicketForm() {
    const initialValues: CreateTicket = {
        title: '',
        description: '',
        email: '',
    } 
    const { register, handleSubmit, reset, formState: { errors } } = useForm<CreateTicket>({ defaultValues: initialValues });
    
    const { mutate, isPending } = useMutation({
        mutationFn: createTicketAction,
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: () => {
            toast.success('Ticket creado con éxito.');
            reset();
        }
    })

    const handleCreate = (formData: CreateTicket) => {
        mutate(formData);
    }

    return (
        <form 
            onSubmit={handleSubmit(handleCreate)} 
            className="space-y-8 p-10 mt-10 bg-white rounded-lg"
            noValidate
        >

            <div className="flex flex-col gap-2">
                <label htmlFor="title" className="font-normal text-2xl">
                    Título
                </label>
                <input
                    type="text"
                    id="title"
                    className="w-full p-3 rounded-lg border-gray-300 border focus:border-pink-600"
                    placeholder="Ej: Problema con el inicio de sesión"
                    {...register("title", {
                        required: "Título es obligatorio",
                    })}
                />
                {errors.title && (
                    <ErrorMessage>{errors.title.message}</ErrorMessage>
                )}
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="description" className="font-normal text-2xl">
                    Descripción
                </label>
                <textarea
                    id="description"
                    className="mt-1 w-full rounded-lg p-3 border border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    placeholder="Describe el problema..."
                    {...register("description", {
                        required: "Descripción es obligatorio",
                    })}
                />
                {errors.description && (
                    <ErrorMessage>{errors.description.message}</ErrorMessage>
                )}
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-normal text-2xl">
                    Correo electrónico
                </label>
                <p className="text-sm">Ingresa tu correo electrónico registrado en el sistema.</p>
                <input
                    type="email"
                    id="email"
                    className="mt-1 w-full rounded-lg p-3 border border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                    placeholder="usuario@ejemplo.com"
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
            <CustomSpinnerButton text='Crear Ticket' show={isPending} />
        </form>
    )
}
