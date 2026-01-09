import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { UserInvitationForm } from '../../../types';
import { useForm } from 'react-hook-form';
import ErrorMessage from '../../../components/ErrorMessage';
import { useMutation, useQuery } from '@tanstack/react-query';
import { listRolesAction } from '../../../network/auth/list-roles.action';
import { sendInvitationAction } from '../../../network/auth/send-invitation.action';
import { toast } from 'react-toastify';
import CustomSpinnerButton from '../../../components/CustomSpinnerButton';

type InviteUserModalProps = {
    isOpen: boolean;
    handleModal: (show: boolean) => void;
}

export default function InviteUserModal({ isOpen, handleModal }: InviteUserModalProps) {

    const initialValues: UserInvitationForm = {
        email: '',
        role_id: 12
    }

    const { data } = useQuery({
        queryKey: ['listRoles'],
        queryFn: listRolesAction,
        staleTime: 1000 * 60 * 5,
    });

    const { mutate, isPending } = useMutation({
        mutationFn: sendInvitationAction,
        onSuccess: () => {
            toast.success("Invitación enviada con éxito");
            handleModal(false);
            reset();
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const { register, handleSubmit, reset, formState: { errors } } = useForm<UserInvitationForm>({ defaultValues: initialValues });

    const handleInvitation = (formData: UserInvitationForm) => mutate(formData)

    if (!data) return;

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
                            <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all p-10">
                                <Dialog.Title
                                    as="h3"
                                    className="font-black text-gray-900 text-4xl  my-2"
                                >
                                    Nuevo Usuario
                                </Dialog.Title>

                                <p className="text-xl font-bold">Enviar invitacion por email</p>

                                <form
                                    className="mt-5 space-y-3"
                                    onSubmit={handleSubmit(handleInvitation)}
                                    noValidate
                                >
                                    <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0">

                                        <div className="w-full md:w-1/2">
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                                Correo Electrónico
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                required
                                                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                                placeholder="correo@ejemplo.com"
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

                                        <div className="w-full md:w-1/2">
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
                                            {errors.role_id && (
                                                <ErrorMessage>{errors.role_id.message}</ErrorMessage>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 pt-4">
                                        <CustomSpinnerButton show={isPending} width='w-full md:w-auto' text='Enviar Solicitud' loadingText='Enviando...'/>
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
