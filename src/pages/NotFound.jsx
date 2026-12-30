
import { Link } from "react-router-dom";
import { ArrowLeft, AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center px-5">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600">
          <AlertCircle size={38} />
        </div>

        <h1 className="mt-6 text-6xl font-black text-slate-900">
          404
        </h1>

        <h2 className="mt-3 text-xl font-bold text-slate-800">
          Page not found
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
        >
          <ArrowLeft size={17} />
          Back to Convertly
        </Link>
      </div>
    </div>
  );
}
