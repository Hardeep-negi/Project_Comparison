const SkeletonCard = () => (
  <div className="panel animate-pulse overflow-hidden">
    <div className="h-52 bg-slate-200" />
    <div className="space-y-3 p-5">
      <div className="h-4 w-20 rounded-full bg-slate-200" />
      <div className="h-5 w-full rounded-full bg-slate-200" />
      <div className="h-5 w-3/4 rounded-full bg-slate-200" />
      <div className="h-10 w-full rounded-2xl bg-slate-200" />
    </div>
  </div>
);

export default SkeletonCard;
