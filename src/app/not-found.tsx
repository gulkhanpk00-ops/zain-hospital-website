export default function NotFound() {
  return (
    <div className="site-shell flex min-h-screen items-center justify-center px-6">
      <div className="surface-card max-w-lg rounded-lg p-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-tight text-teal-700">
          404
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-slate-900">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-8 text-slate-600">
          The page you requested could not be found. Please return to the home
          page and continue from there.
        </p>
      </div>
    </div>
  );
}
