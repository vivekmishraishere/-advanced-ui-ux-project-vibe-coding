export default function HydraCanLoading() {
  return (
    <div className="min-h-screen bg-[#EBEBEB]">
      <div className="mx-auto max-w-[1200px] px-6 py-6">
        <div className="h-14 rounded-full bg-white/80" />
      </div>
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6">
        <div className="h-16 w-3/4 max-w-lg animate-pulse rounded bg-[#DDDDDD]/60" />
        <div className="mt-8 h-48 w-32 animate-pulse rounded-lg bg-[#DDDDDD]/50" />
      </div>
    </div>
  );
}
