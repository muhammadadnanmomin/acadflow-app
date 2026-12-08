import { Metadata } from 'next';
import { getAllResources } from '@/lib/resources';
import { studyProducts, hasProductCoverImage } from '@/lib/products';
import Breadcrumbs from '@/components/Breadcrumbs';
import StudyProductCard from '@/components/StudyProductCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Study Resources & Downloads',
  description: 'Download syllabus PDFs, topic-wise notes, practice questions, and other preparation resources for ASRB–ICAR CCE 2026.',
};

export default function ResourcesPage() {
  const resources = getAllResources();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: 'Study Resources' }]} />

      <div className="mt-8 mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-navy mb-3">Study Resources & Downloads</h1>
        <p className="text-lg text-grey-dark max-w-3xl">
          Access official syllabus documents, examination schemes, topic-wise notes, practice questions, and important reference materials.
        </p>
      </div>

      {/* Digital Study Notes */}
      {studyProducts.length > 0 && (
        <section className="mb-12" aria-labelledby="study-notes-heading">
          <h2 id="study-notes-heading" className="text-2xl font-bold text-navy mb-5">
            Structured Study Notes (PDF)
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {studyProducts.map(product => (
              <StudyProductCard
                key={product.slug}
                product={product}
                hasCoverImage={hasProductCoverImage(product.coverImagePath)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Existing Downloadable Resources */}
      <section aria-labelledby="downloads-heading">
        <h2 id="downloads-heading" className="text-2xl font-bold text-navy mb-5">
          Free Downloads & Official References
        </h2>
        {resources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resources.map(resource => (
              <div key={resource.id} className="bg-white p-6 rounded-xl border border-border hover:border-teal hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-light rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-navy mb-1">{resource.title}</h3>
                    <p className="text-sm text-grey-dark mb-3">{resource.description}</p>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-grey-medium uppercase font-medium">{resource.fileType}</span>
                      <a
                        href={resource.fileUrl}
                        className="text-sm font-semibold text-teal hover:text-teal-dark transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Download →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-grey rounded-xl">
            <svg className="w-14 h-14 text-grey-medium mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
            <h3 className="text-xl font-semibold text-navy mb-2">Free reference downloads coming soon</h3>
            <p className="text-grey-dark mb-5">Additional downloadable syllabus PDFs and reference files will be added here shortly.</p>
            <Link href="/articles" className="text-teal font-semibold hover:text-teal-dark transition-colors">
              Browse Articles Instead →
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
