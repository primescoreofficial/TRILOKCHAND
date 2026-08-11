import React, { useState } from 'react';
import { BookOpen, Calendar, ArrowRight, User, Tag } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import { BlogPost } from '../types';

interface BlogSectionProps {
  openAppointmentModal: (service?: string) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  openAppointmentModal
}) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog-section" className="py-16 lg:py-20 bg-white text-slate-900 border-b border-slate-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[#B8860B] font-bold uppercase tracking-[0.25em] text-xs">
            Tax Knowledge & Legal Bulletins
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            Compliance Updates & <span className="text-[#B8860B] font-serif-heading">Tax Insights</span>
          </h2>
          <div className="h-1 w-16 bg-[#B8860B] mx-auto mt-2"></div>
          <p className="text-slate-600 text-base leading-relaxed pt-2 font-sans-body">
            In-depth analysis of Union Budget tax slab changes, Section 43B(h) MSME payment rules, and GST ITC reconciliation.
          </p>
        </div>

        {/* Blog Post Modal */}
        {selectedPost && (
          <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto font-sans-body">
            <div className="bg-white max-w-3xl w-full rounded-sm border-t-4 border-[#0B2545] border-x border-b border-slate-200 p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-xs font-mono font-bold bg-[#0B2545] text-[#D4AF37] px-2.5 py-1 rounded-sm uppercase tracking-wider">
                  {selectedPost.category}
                </span>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="text-xs font-bold text-slate-400 hover:text-slate-800 uppercase tracking-wider"
                >
                  Close ✕
                </button>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-heading text-2xl font-bold text-[#0B2545]">
                  {selectedPost.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span>By {selectedPost.author} ({selectedPost.authorRole})</span>
                  <span>·</span>
                  <span>{selectedPost.publishedDate}</span>
                  <span>·</span>
                  <span>{selectedPost.readTime}</span>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-700 leading-relaxed font-sans-body">
                {selectedPost.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Key Takeaways */}
              <div className="p-4 rounded-sm bg-[#F8FAFC] border border-slate-200 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                  Key Takeaways for Taxpayers:
                </div>
                <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                  {selectedPost.keyTakeaways.map((t, idx) => (
                    <li key={idx}>{t}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div className="text-xs text-slate-500 font-mono">
                  Ref: {selectedPost.statutoryRef}
                </div>
                <button
                  onClick={() => {
                    setSelectedPost(null);
                    openAppointmentModal(selectedPost.title);
                  }}
                  className="px-5 py-2.5 rounded-sm bg-[#0B2545] hover:bg-[#133A68] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow"
                >
                  Discuss with CA
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans-body">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-sm border-t-4 border-[#0B2545] hover:border-[#B8860B] border-x border-b border-slate-200 p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold bg-[#0B2545] text-[#D4AF37] px-2.5 py-1 rounded-sm uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-serif-heading text-lg font-bold text-[#0B2545] group-hover:text-[#B8860B] transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] bg-[#F8FAFC] text-[#0B2545] font-semibold px-1.5 py-0.5 rounded-sm border border-slate-200"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="text-[11px] text-slate-400">
                  {post.publishedDate}
                </div>

                <button
                  onClick={() => setSelectedPost(post)}
                  className="text-xs font-bold text-[#0B2545] hover:text-[#B8860B] uppercase tracking-wider flex items-center gap-1"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B8860B]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
