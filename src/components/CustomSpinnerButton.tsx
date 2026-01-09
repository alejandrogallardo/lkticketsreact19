type CustomSpinerButtonProps = {
  show: boolean;
  loadingText?: string;
  text?: string;
  width?: string;
}

export default function CustomSpinnerButton({show, loadingText = 'enviando...', text = 'aceptar', width = 'w-full'}: CustomSpinerButtonProps) {
    return (
        <button
            type="submit"
            disabled={show}
            className={`${width} px-6 py-3 text-white uppercase font-bold rounded-lg transition-colors cursor-pointer ${show ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
        >
            {show ? (
                <span className="flex items-center justify-center gap-2">
                    <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        ></circle>
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4l5-5-5-5v4a10 10 0 00-10 10h4z"
                        ></path>
                    </svg>
                    {loadingText}
                </span>
            ) : (
                text
            )}
        </button>
    )
}
