import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold text-navy mb-4">404</div>
        <h1 className="text-2xl font-bold text-navy mb-4">Page Not Found</h1>
        <p className="text-grey-dark mb-8 leading-relaxed">
          The page you are looking for does not exist or may have been moved. Try searching for what you need or browse our categories.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-navy text-white font-semibold rounded-lg hover:bg-navy-light transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/articles"
            className="px-6 py-3 border-2 border-navy text-navy font-semibold rounded-lg hover:bg-navy hover:text-white transition-colors"
          >
            Browse Articles
          </Link>
        </div>
      </div>
    </div>
  );
}
