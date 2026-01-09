export const CustomSpinnerLoadingPage = () => {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent relative">
          <div className="absolute inset-0 animate-ping rounded-full border-2 border-blue-500 opacity-50" />
        </div>
        <p className="text-lg font-medium">Espere un momento...</p>
      </div>
    </div>
  );
};