import { useState } from "react";
import { useAuthStore } from "../../auth/store/auth.store";
import type { UserEditForm } from "../../../types";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { updateUserAction } from "../../../network/users/update-user.action";
import CustomSpinnerButton from "../../../components/CustomSpinnerButton";
import ErrorMessage from "../../../components/ErrorMessage";

export default function UserProfileEmail() {
    const { user, checkAuthStatus } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);

    const initialValues: UserEditForm = {
        email: user?.email || '',
    }

    const { register, handleSubmit, formState: { errors }, reset } = useForm<UserEditForm>({ defaultValues: initialValues });

    const { mutate, isPending } = useMutation({
        mutationFn: ({ formData, id }: { formData: UserEditForm; id: number }) => updateUserAction(formData, id),
        onSuccess: () => {
            toast.success("Datos actualizados con éxito");
            checkAuthStatus();
            setIsEditing(false);
        },
        onError: (error) => {
            toast.error(error.message);
            reset({
                email: user?.email || "",
            });
        },
    });

    const handleSubmitEmail = (formData: UserEditForm) => {
        const id = user?.id;
        if (id) {
            mutate({ formData, id })
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-8 bg-gray-200 rounded mb-3">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-semibold mb-6">Email</h1>
                <button
                    type="button"
                    onClick={() => setIsEditing(!isEditing)}
                    className="px-4 py-2 text-white bg-gray-700 hover:bg-gray-800 rounded-lg transition"
                >
                    {isEditing ? "Cancelar" : "Editar"}
                </button>
            </div>
            <form onSubmit={handleSubmit(handleSubmitEmail)} className="space-y-6" noValidate>

                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        disabled={!isEditing}
                        className={`mt-1 p-2 border border-gray-300 rounded-lg w-full ${!isEditing ? "cursor-not-allowed" : "bg-gray-100"
                            }`}
                        {...register("email", {
                            required: "El Nombre de usuario es obligatorio",
                        })}

                    />
                    {errors.email && (
                        <ErrorMessage>{errors.email.message}</ErrorMessage>
                    )}
                </div>
                {isEditing && (
                    <div className="flex justify-end">
                        <CustomSpinnerButton
                            show={isPending}
                            width="w-full md:w-auto"
                            text="Guardar Cambios"
                            loadingText="Actualizando..."
                        />
                    </div>
                )}
            </form>
        </div>
    )
}
