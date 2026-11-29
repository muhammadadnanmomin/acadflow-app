import { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Disclaimer for acadflow.in educational content.',
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: 'Disclaimer' }]} />

      <article className="mt-8">
        <h1 className="text-3xl md:text-4xl font-bold text-navy mb-8">Disclaimer</h1>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            The information provided on acadflow.in is for general educational and informational purposes only. This website is an independent initiative and is <strong>not affiliated with, endorsed by, or officially connected to</strong> the Agricultural Scientists Recruitment Board (ASRB), the Indian Council of Agricultural Research (ICAR), or any other government organisation.
          </p>

          <h2 className="text-xl font-bold text-navy mt-8">Accuracy of Information</h2>
          <p>
            While every effort is made to ensure the accuracy and reliability of the information published on this website, we make no guarantees or warranties regarding the completeness, accuracy, or currentness of any content. Examination syllabi, eligibility criteria, exam dates, and other official information may change without notice.
          </p>

          <div className="p-5 bg-gold-light rounded-xl border-l-4 border-gold">
            <p className="text-sm text-navy">
              <strong>Always verify official information</strong> – For the most accurate and up-to-date information regarding ASRB–ICAR examinations, candidates must refer to the official ASRB website at{' '}
              <a href="https://asrb.org.in" target="_blank" rel="noopener noreferrer" className="text-teal underline underline-offset-2">asrb.org.in</a>.
            </p>
          </div>

          <h2 className="text-xl font-bold text-navy mt-8">Educational Content</h2>
          <p>
            All study notes, explanations, and educational content published on this website represent the author&apos;s understanding and interpretation of the subjects. They should be used as supplementary study material alongside standard textbooks and official resources.
          </p>

          <h2 className="text-xl font-bold text-navy mt-8">No Professional Advice</h2>
          <p>
            Nothing on this website constitutes professional or career advice. Candidates should make their own informed decisions regarding examination preparation and career choices.
          </p>

          <h2 className="text-xl font-bold text-navy mt-8">Limitation of Liability</h2>
          <p>
            The author and this website shall not be held liable for any losses, damages, or inconvenience arising from the use of or reliance on the information provided on this website.
          </p>
        </div>
      </article>
    </div>
  );
}
