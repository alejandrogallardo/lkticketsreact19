import { Link } from "react-router-dom";
import CreateTicketForm from "./components/CreateTicketForm";

export default function CreateTicketView() {
    return (
        <>
            <h1 className="text-4xl font-black text-white">Crear Ticket de Soporte</h1>
            <CreateTicketForm />
            <nav className="mt-5 flex flex-col space-y-4">
                <Link to={'/'} className="text-center text-gray-300 font-normal">
                    Ir al login
                </Link>
            </nav>
        </>
    )
}
