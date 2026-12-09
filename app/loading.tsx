export default function Loading() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <div className="space-y-4 animate-pulse">
        <div className="h-8 w-48 rounded bg-muted" />
        <div className="h-4 w-full max-w-md rounded bg-muted" />
        <div className="h-4 w-full max-w-sm rounded bg-muted" />
      </div>
    </div>
  );
}
