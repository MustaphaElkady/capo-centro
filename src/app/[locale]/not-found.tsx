import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-serif text-6xl font-semibold text-brand-200">404</p>
      <h1 className="mt-4 font-serif text-2xl font-semibold text-brand-900">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        The page you are looking for has moved or never existed.
      </p>
      <Link href="/" className="mt-6 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700">
        Back to home
      </Link>
    </div>
  );
}
