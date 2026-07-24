export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center" role="status">
      <p className="display animate-pulse text-xl tracking-[0.3em] text-stone">AURELIA</p>
      <span className="sr-only">Loading</span>
    </div>
  );
}
