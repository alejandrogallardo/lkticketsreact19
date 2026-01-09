import { useForm } from "react-hook-form";
import type { UserEditForm } from "../../../types"
import ErrorMessage from "../../../components/ErrorMessage";
import { useAuthStore } from "../../auth/store/auth.store";
import CustomSpinnerButton from "../../../components/CustomSpinnerButton";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { updateUserAction } from "../../../network/users/update-user.action";

export default function UserProfileFullname() {
    const { user, checkAuthStatus } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);

    const initialValues: UserEditForm = {
        name: user?.name || '',
        surname: user?.surname || ''
    }

    const { mutate, isPending } = useMutation({
            mutationFn: ({ formData, id }: { formData: UserEditForm; id: number }) => updateUserAction(formData, id),
            onSuccess: () => {
                toast.success("Datos actualizados con éxito");
                checkAuthStatus();
                setIsEditing(false);
            },
            onError: (error) => {
                toast.error(error.message);
            },
        });

    const { register, handleSubmit, formState: { errors } } = useForm<UserEditForm>({ defaultValues: initialValues });

    const handleSubmitFullname = (formData: UserEditForm) => {
        const id = user?.id;
        if(id) {
            mutate({formData, id})
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-8 bg-gray-200 rounded mb-3">
            <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-semibold mb-6">Nombre Completo</h1>
            <button
                type="button"
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-2 text-white bg-gray-700 hover:bg-gray-800 rounded-lg transition"
            >
                {isEditing ? "Cancelar" : "Editar"}
            </button>
            </div>
            <form onSubmit={handleSubmit(handleSubmitFullname)} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                            Nombre
                        </label>
                        <input
                            id="name"
                            type="text"
                            disabled={!isEditing}
                            className={`mt-1 p-2 border border-gray-300 rounded-lg w-full ${!isEditing ? "cursor-not-allowed" : "bg-gray-100"
                                }`}
                            {...register("name", {
                                required: "El Nombre de usuario es obligatorio",
                            })}

                        />
                        {errors.name && (
                            <ErrorMessage>{errors.name.message}</ErrorMessage>
                        )}
                    </div>
                    <div>
                        <label htmlFor="surname" className="block text-sm font-medium text-gray-700">
                            Apellido
                        </label>
                        <input
                            id="surname"
                            type="text"
                            disabled={!isEditing}
                            className={`mt-1 p-2 border border-gray-300 rounded-lg w-full ${!isEditing ? "cursor-not-allowed" : "bg-gray-100"
                                }`}
                            {...register("surname", {
                                required: "El Apellido de usuario es obligatorio",
                            })}
                        />
                        {errors.surname && (
                            <ErrorMessage>{errors.surname.message}</ErrorMessage>
                        )}
                    </div>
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
