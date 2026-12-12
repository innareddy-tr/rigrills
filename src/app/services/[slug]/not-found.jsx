import Link from 'next/link';

export default function ServiceNotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-4">
      <h1 className="text-6xl font-bold text-violet-700 mb-4">404</h1>
      <p className="text-xl text-zinc-700 mb-6">
        Oops! The service you’re looking for doesn’t exist.
      </p>
      <Link
        href="/services"
        className="px-6 py-3 bg-violet-500 text-white rounded-lg hover:bg-violet-600 transition"
      >
        Back to Services
      </Link>
    </div>
  );
}
