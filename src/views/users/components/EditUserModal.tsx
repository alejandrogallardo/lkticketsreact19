import { Dialog, Transition } from "@headlessui/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Fragment } from "react/jsx-runtime";
import { listRolesAction } from "../../../network/auth/list-roles.action";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { EditRoleForm } from "../../../types";
import { changeRoleAction } from "../../../network/users/change-role.action";
import CustomSpinnerButton from "../../../components/CustomSpinnerButton";

type EditUserModalProps = {
    id: number;
    role_id: number;
    name: string;
    surname: string;
    isOpen: boolean;
    handleModal: (show: boolean) => void;
}

export default function EditUserModal({ isOpen, handleModal, id, role_id, name, surname }: EditUserModalProps) {
    const initialValues: EditRoleForm = {
        role_id
    }
    const queryClient = useQueryClient();
    const { register, handleSubmit} = useForm<EditRoleForm>({ defaultValues: initialValues });

    const { data } = useQuery({
        queryKey: ['listRoles'],
        queryFn: listRolesAction,
        staleTime: 1000 * 60 * 5,
    });
    
    const { mutate, isPending } = useMutation({
        mutationFn: ({ id, role }: { id: number; role: number }) => changeRoleAction(id, role),
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: () => {
            toast.success('Role de usuario actualizado con éxito.');
            queryClient.invalidateQueries({ queryKey: ['listFindUsers'] });
            handleModal(false);
        }
    })
    const handleChangeRole = (formData: EditRoleForm) => {
        const role: number = Number(formData.role_id);
        mutate({ id, role });
    }
  
    if (data) return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-10" onClose={() => { handleModal(false) }}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/60" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all p-10">
                                <Dialog.Title
                                    as="h3"
                                    className="font-black text-gray-900 text-4xl  my-2"
                                >
                                    Modificar Role
                                </Dialog.Title>

                                <p className="text-xl font-bold">{name} {surname}</p>
                                <form
                                    onSubmit={handleSubmit(handleChangeRole)}
                                    className="bg-white"
                                    noValidate
                                >
                                    <div className="w-full">
                                        <label htmlFor="role_id" className="block text-sm font-medium text-gray-700 mb-1">
                                            Seleccionar Rol
                                        </label>
                                        <select
                                            id="role_id"
                                            required
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            {...register("role_id", {
                                                required: "El Rol es obligatorio",
                                            })}
                                        >
                                            {data.data.map(role => (
                                                <option key={role.id} value={role.id}>
                                                    {role.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 pt-4">
                                        <CustomSpinnerButton show={isPending} width='w-full md:w-auto' text='modificar' loadingText='Actualizando role...' />
                                        <button
                                            type="button"
                                            onClick={() => handleModal(false)}
                                            className="w-full md:w-auto px-6 py-3 border border-gray-400 text-gray-700 font-bold rounded hover:bg-gray-100 transition-colors"
                                        >
                                            Cancelar
                                        </button>
                                    </div>
                                </form>

                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    )
}
