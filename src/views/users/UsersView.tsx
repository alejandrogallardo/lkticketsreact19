import { Paginator } from "../../components/Paginator";
import InviteUserModal from "./components/InviteUserModal";
import UserCard from "./components/UserCard";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { CustomSpinnerLoadingPage } from "../../components/CustomSpinnerLoadingPage";
import NoResultsMessage from "../../components/NoResultsMessage";
import TopbarUsers from "./components/TopbarUsers";
import { useState } from "react";
import { listUsersFindAction } from "../../network/users/find-users.action";
import { toast } from "react-toastify";

export default function UsersView() {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page') ?? '1'
  const limit = searchParams.get('limit') ?? '10'
  const search = searchParams.get('search') ?? ''

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleModal = (show: boolean) => {
    setIsModalOpen(show);
  };

  /*const { data, isLoading } = useQuery({
    queryKey: ['listUsers', { page, limit }],
    queryFn: () => listUsersAction(+limit, +page),
    staleTime: 1000 * 60 * 5,
  });*/
  
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['listFindUsers', { page, limit, search }],
    queryFn: () => listUsersFindAction(+limit, +page, search),
    staleTime: 1000 * 60 * 5,
  });

  if(isError) {
    toast.error(error.message);
  }
  
  return (
    <>
      <TopbarUsers onOpenModal={handleModal} />
      {
        isLoading ? (
          <CustomSpinnerLoadingPage />
        ) : (
          data ? (
            data.data.length === 0 ? (
              <NoResultsMessage />
            ) : (
              data.data.map(user => (
                <UserCard key={user.id} user={user} />
              ))
            )
          ) : <NoResultsMessage textMessage="Hubo un problema para mostrar datos." />
        )
      }
      <Paginator
        records={data?.count ?? 0}
      />
      <InviteUserModal
        isOpen={isModalOpen}
        handleModal={handleModal}
      />
    </>
  )
}
