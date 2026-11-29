import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'About – AcadFlow',
  description: 'Learn about this independent educational initiative for ASRB–ICAR CCE 2026 aspirants.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: 'About' }]} />

      <article className="mt-8">
        <h1 className="text-3xl md:text-4xl font-bold text-navy mb-8">About AcadFlow</h1>

        <div className="prose-like space-y-5 text-gray-700 leading-relaxed">
          <p>
            I am an ASRB–ICAR examination aspirant with a background in Computer Applications. Through this platform, I am sharing my learning journey, study notes, explanations, and preparation resources in English.
          </p>

          <p>
            My goal is to make structured and accessible examination preparation resources available to students who prefer learning in English. Many high-quality preparation resources for the ASRB–ICAR examinations are either unavailable online or not available in English. This platform aims to fill that gap.
          </p>

          <h2 className="text-2xl font-bold text-navy mt-10 mb-4">What You Will Find Here</h2>

          <ul className="list-disc pl-6 space-y-2">
            <li>Detailed syllabus explanations for ASRB–ICAR CCE, with focus on the Information Technology functional group</li>
            <li>Topic-wise study notes covering core IT subjects</li>
            <li>Exam pattern analysis and preparation strategies</li>
            <li>Practice questions and MCQs</li>
            <li>Official notification summaries and updates</li>
          </ul>

          <h2 className="text-2xl font-bold text-navy mt-10 mb-4">About This Initiative</h2>

          <p>
            This is an independent educational initiative created to learn, practise, and prepare together. It is not affiliated with ASRB, ICAR, or any government body.
          </p>

          <p>
            All content published here is based on my own understanding and research. Official information should always be verified from the ASRB website (<a href="https://asrb.org.in" target="_blank" rel="noopener noreferrer" className="text-teal hover:text-teal-dark underline underline-offset-2">asrb.org.in</a>).
          </p>

          <div className="mt-10 p-6 bg-grey rounded-xl border border-border">
            <h3 className="text-lg font-bold text-navy mb-3">Get in Touch</h3>
            <p>
              If you have questions, suggestions, or would like to contribute to this initiative, feel free to reach out through the{' '}
              <Link href="/contact" className="text-teal hover:text-teal-dark underline underline-offset-2">contact page</Link>.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
