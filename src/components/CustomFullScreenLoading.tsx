type CustomFullScreenLoadingProps = {
  text?: string;
}

export const CustomFullScreenLoading = ({text = 'Espere un momento...'}: CustomFullScreenLoadingProps) => {
  return (
    <div className="flex h-screen bg-gray-800 w-screen items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        {/* <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" /> */}
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent relative">
          <div className="absolute inset-0 animate-ping rounded-full border-2 border-blue-500 opacity-50" />
        </div>
        <p className="text-lg font-medium">{text}</p>
      </div>
    </div>
  );
};