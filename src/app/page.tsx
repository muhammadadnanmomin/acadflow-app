import Link from 'next/link';
import ArticleCard from '@/components/ArticleCard';
import { getAllArticles } from '@/lib/articles';

const featuredCategories = [
  { slug: 'recruitment-notifications', name: 'ASRB–ICAR Recruitment Updates', icon: '📢', desc: 'Latest notifications and official announcements' },
  { slug: 'common-prelims', name: 'Common Prelims Preparation', icon: '📝', desc: 'Prelims syllabus, strategy, and practice' },
  { slug: 'it-mains', name: 'Information Technology Mains', icon: '💻', desc: 'IT functional group subject preparation' },
  { slug: 'practice-mcqs', name: 'Practice MCQs', icon: '✅', desc: 'Topic-wise multiple-choice questions' },
  { slug: 'computer-fundamentals', name: 'Study Notes & Resources', icon: '📚', desc: 'Structured notes and reference materials' },
  { slug: 'asrb-icar-2026', name: 'Exam Strategy & Tips', icon: '🎯', desc: 'Preparation strategy and study plans' },
];

export default function HomePage() {
  const articles = getAllArticles().slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-teal rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="text-teal text-sm font-semibold uppercase tracking-widest mb-4">
              ASRB–ICAR CCE 2026 Preparation
            </p>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
              Prepare for ASRB–ICAR 2026 with Confidence
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-2xl">
              Find structured study materials, syllabus explanations, exam updates, topic-wise notes, and practice questions in English.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/resources"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-teal text-white font-semibold rounded-lg hover:bg-teal-dark transition-colors shadow-lg shadow-teal/20"
              >
                Explore Study Materials
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/articles"
                className="inline-flex items-center justify-center px-6 py-3.5 border-2 border-gray-500 text-white font-semibold rounded-lg hover:border-teal hover:text-teal transition-colors"
              >
                Browse All Articles
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-3">Explore Preparation Topics</h2>
            <p className="text-grey-dark max-w-2xl mx-auto">Browse through structured categories to find exactly what you need for your ASRB–ICAR preparation.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group bg-white p-6 rounded-xl border border-border hover:border-teal hover:shadow-lg transition-all duration-300"
              >
                <span className="text-3xl mb-3 block">{cat.icon}</span>
                <h3 className="text-lg font-bold text-navy mb-2 group-hover:text-teal transition-colors">{cat.name}</h3>
                <p className="text-sm text-grey-dark leading-relaxed">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      {articles.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-navy mb-2">Latest Articles</h2>
                <p className="text-grey-dark">Recent study materials and exam preparation resources.</p>
              </div>
              <Link
                href="/articles"
                className="hidden sm:inline-flex items-center text-sm font-semibold text-teal hover:text-teal-dark transition-colors"
              >
                View All Articles
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
            <div className="mt-8 text-center sm:hidden">
              <Link href="/articles" className="inline-flex items-center text-sm font-semibold text-teal hover:text-teal-dark transition-colors">
                View All Articles →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Study Resources Section */}
      <section className="py-16 bg-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-3">Study Resources</h2>
            <p className="text-grey-dark max-w-2xl mx-auto">Access official syllabus documents, examination schemes, topic-wise notes, and practice materials.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: 'Official Syllabus', desc: 'Download the complete ASRB–ICAR CCE syllabus for all functional groups.', icon: '📋' },
              { title: 'Examination Scheme', desc: 'Understand the exam pattern, marking scheme, and paper structure.', icon: '📊' },
              { title: 'Topic-wise Notes', desc: 'Structured study notes organised by subject and topic.', icon: '📒' },
              { title: 'Practice Questions', desc: 'MCQ practice sets and previous year question analysis.', icon: '✍️' },
              { title: 'Reference Materials', desc: 'Recommended textbooks, online resources, and study guides.', icon: '📖' },
              { title: 'Preparation Guides', desc: 'Step-by-step preparation strategies and study plans.', icon: '🗺️' },
            ].map((resource) => (
              <div key={resource.title} className="bg-white p-6 rounded-xl border border-border hover:border-teal hover:shadow-md transition-all">
                <span className="text-2xl mb-3 block">{resource.icon}</span>
                <h3 className="font-bold text-navy mb-2">{resource.title}</h3>
                <p className="text-sm text-grey-dark leading-relaxed mb-4">{resource.desc}</p>
                <Link href="/resources" className="text-sm font-semibold text-teal hover:text-teal-dark transition-colors">
                  Browse Resources →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-navy mb-6">About AcadFlow</h2>
          <div className="text-grey-dark leading-relaxed space-y-4 text-left sm:text-center">
            <p>
              I&apos;m an ASRB–ICAR examination aspirant with a background in Computer Applications. Through this platform, I&apos;m sharing my learning journey, study notes, explanations, and preparation resources in English.
            </p>
            <p>
              My goal is to make structured and accessible examination preparation resources available to students who prefer learning in English.
            </p>
            <p>
              This is an independent educational initiative created to learn, practise, and prepare together.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center mt-8 px-6 py-3 border-2 border-navy text-navy font-semibold rounded-lg hover:bg-navy hover:text-white transition-colors"
          >
            Learn More About This Initiative
          </Link>
        </div>
      </section>
    </>
  );
}
