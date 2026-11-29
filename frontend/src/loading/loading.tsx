function Loading() {
  return (
    <div className="flex flex-col items-center justify-center p-6 gap-2">
      <div className="w-8 h-8 border-4 border-border-subtle border-t-primary rounded-full animate-spin"></div>
      <span className="text-sm font-medium text-on-surface">
        Cargando...
      </span>
    </div>
  );
}

export default Loading;