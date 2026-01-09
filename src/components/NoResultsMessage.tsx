type NoResultsMessageProps = {
  textMessage?: string;
}

export default function NoResultsMessage({textMessage = 'Sin resultados por el momento.'}: NoResultsMessageProps) {
    return (
        <div className="text-center my-4 bg-gray-800 rounded-lg text-white font-bold py-4 uppercase text-sm">
            {textMessage}
        </div>
    )
}
