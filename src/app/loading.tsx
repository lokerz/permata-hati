export default function Loading() {
  return (
    <div className="flex flex-1 items-center justify-center py-32">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-brand-mid border-t-brand rounded-full animate-spin" />
        <p className="text-sm text-zinc-400">Memuat...</p>
      </div>
    </div>
  );
}
