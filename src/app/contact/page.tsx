import { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with AcadFlow for questions, suggestions, or collaboration opportunities.',
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: 'Contact' }]} />

      <div className="mt-8">
        <h1 className="text-3xl md:text-4xl font-bold text-navy mb-8">Contact</h1>

        <div className="space-y-5 text-gray-700 leading-relaxed">
          <p>
            If you have questions about the content published on this platform, suggestions for improvement, or would like to report any errors, you can reach out through the following channels:
          </p>

          <div className="max-w-md mt-8">
            <div className="p-6 bg-grey rounded-xl border border-border">
              <div className="w-12 h-12 bg-teal-light rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-navy mb-2">Email</h3>
              <p className="text-sm text-grey-dark mb-3">For detailed queries or collaboration requests.</p>
              <span className="text-sm text-grey-dark">Contact details will be updated soon.</span>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gold-light rounded-xl border-l-4 border-gold">
            <p className="text-sm text-navy">
              <strong>Note:</strong> This is an independent educational initiative. For official ASRB–ICAR queries, please contact ASRB directly through their official website at{' '}
              <a href="https://asrb.org.in" target="_blank" rel="noopener noreferrer" className="text-teal underline underline-offset-2">asrb.org.in</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
