import { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for acadflow.in',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

      <article className="mt-8">
        <h1 className="text-3xl md:text-4xl font-bold text-navy mb-8">Privacy Policy</h1>
        <p className="text-sm text-grey-dark mb-8">Last updated: November 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            This privacy policy describes how acadflow.in (&quot;we&quot;, &quot;us&quot;, or &quot;the website&quot;) collects, uses, and protects information when you visit our website.
          </p>

          <h2 className="text-xl font-bold text-navy mt-8">Information We Collect</h2>
          <p>
            This website is primarily an informational blog. We do not require you to create an account or provide personal information to access our content. We may collect basic analytics data such as page views, referral sources, and general geographic information to understand how our content is used and to improve the website.
          </p>

          <h2 className="text-xl font-bold text-navy mt-8">Cookies</h2>
          <p>
            This website may use essential cookies for basic functionality. Third-party services integrated into the website may set their own cookies according to their respective privacy policies.
          </p>

          <h2 className="text-xl font-bold text-navy mt-8">Third-Party Services</h2>
          <p>
            This website may use third-party services for analytics or essential site functionality. These services have their own privacy policies, and we encourage you to review them.
          </p>

          <h2 className="text-xl font-bold text-navy mt-8">External Links</h2>
          <p>
            This website contains links to external websites. We are not responsible for the privacy practices or content of those external sites.
          </p>

          <h2 className="text-xl font-bold text-navy mt-8">Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. Any changes will be posted on this page with an updated date.
          </p>

          <h2 className="text-xl font-bold text-navy mt-8">Contact</h2>
          <p>
            If you have any questions about this privacy policy, please visit our <a href="/contact" className="text-teal hover:text-teal-dark underline underline-offset-2">contact page</a>.
          </p>
        </div>
      </article>
    </div>
  );
}
