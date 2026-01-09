import { useSearchParams } from "react-router-dom";

type PaginatorProps = {
    records?: number;
    pageSizeOptions?: number[];
}

export const Paginator = ({records = 0, pageSizeOptions = [10, 25, 50, 100]}: PaginatorProps) => {

    const [searchParams, setSearchParams] = useSearchParams();
    const queryPage = searchParams.get('page') ?? '1'
    const currentPage = isNaN(+queryPage) ? 1 : +queryPage

    const limit = searchParams.get('limit') ?? '10'
    const totalPages = Math.ceil(records / +limit);
    const isFirstPage = currentPage === 1;
    const isLastPage = currentPage === totalPages;
  
    const handleFirst = () => {
        searchParams.set('page', '1')
        setSearchParams(searchParams);
    }
    const handlePrevious = (page: number) => {
        searchParams.set('page', page.toString())
        setSearchParams(searchParams);
    }
    const handleNext = (page: number) => {
        searchParams.set('limit', limit.toString())
        searchParams.set('page', page.toString())
        setSearchParams(searchParams);
    }
    const handleLast = () => {
        searchParams.set('page', totalPages.toString())
        setSearchParams(searchParams);
    }
    const onPageSizeChange = (size: number) => {
        searchParams.set('limit', size.toString())
        searchParams.set('page', '1')
        setSearchParams(searchParams);
    }

    return (
        <div className="bg-gray-100 px-4 py-2 flex justify-center sm:justify-between items-center text-sm rounded">
            <div className="hidden sm:block text-gray-700">
                Página {currentPage} de {totalPages}
            </div>
            <div className="flex gap-4">
                <div className="flex items-center gap-2">
                    <label htmlFor="pageSize" className="text-gray-700 hidden sm:block">
                        Registros por página:
                    </label>
                    <select
                        id="pageSize"
                        className="rounded border-gray-300 py-1 cursor-pointer border text-gray-700"
                        value={limit}
                        onChange={(e) => onPageSizeChange(Number(e.target.value))}

                    >
                        {pageSizeOptions.map((size) => (
                            <option key={size} value={size}>
                                {size}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="flex items-center gap-2 mt-2 sm:mt-0">
                    <button
                        className="px-2 py-1 cursor-pointer border rounded disabled:opacity-50"
                        onClick={handleFirst}
                        disabled={isFirstPage}
                        title="Primera página"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m18.75 4.5-7.5 7.5 7.5 7.5m-6-15L5.25 12l7.5 7.5" />
                        </svg>
                    </button>
                    <button
                        className="px-2 py-1 cursor-pointer border rounded disabled:opacity-50"
                        onClick={() => handlePrevious(currentPage - 1)}
                        disabled={isFirstPage}
                        title="Página anterior"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                        </svg>
                    </button>
                    <span className="text-gray-700 px-2 select-none">
                        {currentPage}
                    </span>
                    <button
                        className="px-2 py-1 cursor-pointer border rounded disabled:opacity-50"
                        onClick={() => handleNext(currentPage + 1)}
                        disabled={isLastPage}
                        title="Página siguiente"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                        </svg>
                    </button>
                    <button
                        className="px-2 py-1 cursor-pointer border rounded disabled:opacity-50"
                        onClick={handleLast}
                        disabled={isLastPage}
                        title="Última página"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m5.25 4.5 7.5 7.5-7.5 7.5m6-15 7.5 7.5-7.5 7.5" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}
