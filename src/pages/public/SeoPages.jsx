import React from 'react';
import { Link, useParams } from 'react-router-dom';
import PublicLayout from '../../components/public/PublicLayout';
import { LandingBody, AboutBody, SafetyBody, ResourcesBody, ArticleBody } from '../../seo/views.jsx';
import { ARTICLES } from '../../seo/content.js';

export const LandingPage = ({ slug }) => <PublicLayout><LandingBody slug={slug} /></PublicLayout>;
export const AboutPage = () => <PublicLayout><AboutBody /></PublicLayout>;
export const SafetyPage = () => <PublicLayout><SafetyBody /></PublicLayout>;
export const ResourcesPage = () => <PublicLayout><ResourcesBody /></PublicLayout>;

export const NotFoundPage = () => (
  <PublicLayout>
    <section className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-4xl font-black text-slate-950">Page not found</h1>
      <p className="mt-4 text-slate-600">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
        <Link to="/" className="text-violet-700 hover:underline">Home</Link>
        <Link to="/castings" className="text-violet-700 hover:underline">Live casting calls</Link>
        <Link to="/resources" className="text-violet-700 hover:underline">Resources</Link>
      </div>
    </section>
  </PublicLayout>
);

export const ResourceArticlePage = () => {
  const { slug } = useParams();
  if (!ARTICLES.some((a) => a.slug === slug)) return <NotFoundPage />;
  return <PublicLayout><ArticleBody slug={slug} /></PublicLayout>;
};
