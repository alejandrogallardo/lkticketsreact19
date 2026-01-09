import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { Ticket } from "../../../types/models/ticket";

type TicketCardProps = {
    ticket: Ticket;
}

export default function TicketCard({ ticket }: TicketCardProps) {
    const createdAt = new Date(ticket.created_at);
    
    const now = new Date();
    const diffMs = now.getTime() - createdAt.getTime();
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
    const timeOpen = `${days} días, ${hours} horas`;

    const dateFormatterOptions: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: '2-digit', // Mes con dos dígitos
        day: '2-digit',   // Día con dos dígitos
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23', // Usa formato 24 horas (opcional, si no lo pones, usa el estándar local)
        // **Clave:** Muestra el desplazamiento de la zona horaria (ej: GMT-6, -06:00, etc.)
        timeZoneName: 'shortOffset',
    };

    const formattedCreationDate = createdAt.toLocaleString('es-GT', dateFormatterOptions);
    return (
        <div className="bg-white rounded-lg shadow p-4 mb-2 flex items-center justify-between hover:shadow-md transition duration-300">

            {/* IZQUIERDA */}
            <div className="ml-3">
                {/* Información del ticket */}
                <div>
                    <p className="text-gray-800 font-semibold text-lg">{ticket.title}</p>

                    <p className="text-gray-500 text-sm">Código: <span className="font-medium">{ticket.code}</span></p>

                    <div className="mt-2 flex flex-wrap gap-2">

                        {/* Estado */}
                        <span className={`text-xs px-2 py-1 rounded-full 
          ${"Abierto" === "Abierto" ? "bg-green-100 text-green-700" :
                                "bg-red-100 text-red-700"}`}
                        >
                            Abierto
                        </span>

                        {/* Prioridad */}
                        <span className={`text-xs px-2 py-1 rounded-full 
          ${"Alta" === "Alta" ? "bg-red-100 text-red-700" :
                                "bg-blue-100 text-blue-700"}`}
                        >
                            Prioridad: Alta
                        </span>

                        {/* Días transcurridos */}
                        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
                            {timeOpen}
                        </span>

                        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
                            Sin Asignar
                        </span>

                    </div>

                    {/* Usuarios */}
                    <div className="mt-3 text-sm">
                        <p className="text-gray-700">
                            <span className="font-medium">Asignado a:</span> {''}
                        </p>
                        <p className="text-gray-700">
                            <span className="font-medium">Creado por:</span> Madiso Gallardo
                        </p>
                        <p className="text-gray-700">
                            <span className="font-medium">Cerrador por:</span> {''}
                        </p>
                        <p className="text-gray-500 text-xs">
                            Fecha creación: {formattedCreationDate}
                        </p>
                    </div>

                </div>
            </div>

            {/* MENÚ DERECHA */}
            <Menu>
                <MenuButton className="bg-gray-50 hover:bg-gray-100 p-2 rounded transition-colors cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                        strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round"
                            d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                    </svg>
                </MenuButton>

                <MenuItems
                    transition
                    anchor="bottom end"
                    className="w-52 origin-top-right rounded-xl border bg-gray-800 p-4 text-white transition duration-100 ease-out focus:outline-none data-closed:scale-95 data-closed:opacity-0"
                >

                    {/* Editar */}
                    <MenuItem>
                        <button
                            className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                            onClick={() => { }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z" />
                            </svg>
                            Editar
                        </button>
                    </MenuItem>

                    {/* <div className="my-1 h-px bg-white/5" /> */}

                    {/* Cambiar estado */}
                    <MenuItem>
                        <button
                            className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                            onClick={() => { }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                strokeWidth={1.5} stroke="currentColor" className="size-6">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                            Cambiar estado
                        </button>
                    </MenuItem>

                </MenuItems>
            </Menu>

        </div>
    )
}
