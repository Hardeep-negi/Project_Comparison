const LoaderScreen = () => (
  <div className="shell flex min-h-[60vh] items-center justify-center">
    <div className="panel flex items-center gap-4 px-6 py-5">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-aurora/20 border-t-aurora" />
      <div>
        <p className="font-semibold text-slate-900">Loading CompareHub</p>
        <p className="text-sm text-slate-500">Pulling products, prices, and specs.</p>
      </div>
    </div>
  </div>
);

export default LoaderScreen;
