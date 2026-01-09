import { useMutation, useQueryClient } from "@tanstack/react-query";
import { User } from "../../../types/models/user.model";
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { toast } from "react-toastify";
import { changeUserStatus } from "../../../network/users/change-user-status.action";
import EditUserModal from "./EditUserModal";
import { useState } from "react";

type UserCardProps = {
  user: User;
}

const UserCard = ({ user }: UserCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const getInitials = (nombre: string, apellido: string) => {
    return `${nombre[0]}${apellido[0]}`.toUpperCase();
  };

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: ({ id, status }: { id: number; status: boolean }) => changeUserStatus(id, status),
    onSuccess: () => {
      toast.success("Estado de usuario actualizado.");
      queryClient.invalidateQueries({ queryKey: ['listFindUsers'] });
    },
    onError: (error) => {
      toast.error(error?.message || "Ocurrió un error al actualizar el estado.");
    },
  })

  const updateStatus = (id: number, status: boolean) => {
    mutate({ id, status });
  }

  const handleModal = (show: boolean) => {
    setIsModalOpen(show);
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow p-4 mb-2 flex items-center justify-between hover:shadow-md transition duration-300">


        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-700 flex items-center justify-center rounded-full font-bold uppercase">
            {getInitials(user.name, user.surname)}
          </div>
          <div>
            <p className="text-gray-800 font-semibold">{user.name} {user.surname}</p>
            <p className="text-gray-500 text-sm">{user.email}</p>

            <span className="inline-block mt-1 mr-2 text-xs px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full">
              {user.role.name}
            </span>
            <span className={`inline-block mt-1 text-xs px-2 py-1 ${user.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} rounded-full`}>
              {user.is_active ? 'Activo' : 'In Activo'}
            </span>
          </div>
        </div>

        <Menu>
          <MenuButton className="bg-gray-50 hover:bg-gray-100 p-2 rounded transition-colors focus:outline-none cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
            </svg>
          </MenuButton>

          <MenuItems
            transition
            anchor="bottom end"
            className="w-52 origin-top-right rounded-xl border bg-gray-800 text-white transition duration-100 ease-out [--anchor-gap:--spacing(1)] focus:outline-none data-closed:scale-95 data-closed:opacity-0"
          >
            <MenuItem>
              <button
                className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                onClick={() => handleModal(true)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                </svg>
                Editar
              </button>
            </MenuItem>
            <div className="my-1 h-px bg-white/5" />

            <MenuItem>
              <button
                className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                onClick={() => updateStatus(user.id, !user.is_active)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  {user.is_active ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  )}
                </svg>
                {user.is_active ? "Desactivar" : "Activar"}
              </button>
            </MenuItem>
          </MenuItems>
        </Menu>
      </div>
      <EditUserModal
        id={user.id}
        name={user.name}
        surname={user.surname}
        role_id={user.role.id}
        isOpen={isModalOpen}
        handleModal={handleModal}
      />
    </>
  );
};
export default UserCard;