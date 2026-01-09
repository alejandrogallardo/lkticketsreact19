import { useQuery } from "@tanstack/react-query";
import { listTicketsAction } from "../../network/tickets/list-tickets.action";
import TicketCard from "../tickets/components/TicketCard";

export default function DashboardView() {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ['listTicketsAction'],
    queryFn: listTicketsAction,
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 60,
  });

  console.log(data);
  if (data) return (
    // <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-gray-100 min-h-screen">
    <>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 py-3">

        <div className="bg-white rounded-lg shadow p-5 border-l-4 border-blue-500">
          <h2 className="text-gray-700 text-lg font-semibold">En Proceso</h2>
          <p className="text-3xl font-bold text-blue-500 mt-2">12</p>
        </div>


        <div className="bg-white rounded-lg shadow p-5 border-l-4 border-green-500">
          <h2 className="text-gray-700 text-lg font-semibold">Abiertos</h2>
          <p className="text-3xl font-bold text-green-500 mt-2">25</p>
        </div>


        <div className="bg-white rounded-lg shadow p-5 border-l-4 border-gray-500">
          <h2 className="text-gray-700 text-lg font-semibold">Cerrados</h2>
          <p className="text-3xl font-bold text-gray-500 mt-2">78</p>
        </div>


        <div className="bg-white rounded-lg shadow p-5 border-l-4 border-yellow-500">
          <h2 className="text-gray-700 text-lg font-semibold">En Revisión</h2>
          <p className="text-3xl font-bold text-yellow-500 mt-2">6</p>
        </div>


        <div className="bg-white rounded-lg shadow p-5 border-l-4 border-red-500">
          <h2 className="text-gray-700 text-lg font-semibold">Sin Asignar</h2>
          <p className="text-3xl font-bold text-red-500 mt-2">4</p>
        </div>


        <div className="bg-white rounded-lg shadow p-5 border-l-4 border-pink-500">
          <h2 className="text-gray-700 text-lg font-semibold">Vencen Hoy</h2>
          <p className="text-3xl font-bold text-pink-500 mt-2">3</p>
        </div>
      </div>

      {data.data.map(ticket => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
        />
      ))}

    </>
  )
}
