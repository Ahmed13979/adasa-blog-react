import { Link } from 'react-router-dom';
import { Clock, ChevronLeft, ArrowLeft, Calendar } from 'lucide-react';
import { formatArabicDate } from '../utils/formatDate';

export default function PostCard({ post, view = 'grid' }) {
  if (view === 'list') {
    return (
      <article className="group bg-[#141414] border border-neutral-800/90 hover:border-orange-500/40 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
        <div className="flex flex-col md:flex-row">
          <Link
            to={`/blog/${post.slug}`}
            className="md:w-80 lg:w-96 shrink-0 relative h-56 md:h-auto overflow-hidden block"
          >
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <span className="absolute top-4 right-4 bg-[#0a0a0a]/85 backdrop-blur-md text-white border border-neutral-700/80 text-xs font-bold px-3.5 py-1 rounded-full">
              {post.category}
            </span>
          </Link>

          <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 mb-3">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-orange-500" />
                  {post.readTime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                  {formatArabicDate(post.date)}
                </span>
              </div>

              <Link to={`/blog/${post.slug}`}>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-orange-400 transition-colors mb-2.5 leading-snug">
                  {post.title}
                </h3>
              </Link>

              <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2 mb-4">
                {post.excerpt}
              </p>

              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] bg-neutral-900 text-neutral-400 border border-neutral-800 px-2.5 py-0.5 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-800/80">
              <div className="flex items-center gap-3">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-9 h-9 rounded-full object-cover border border-neutral-700"
                />
                <div>
                  <p className="text-xs font-bold text-white">{post.author.name}</p>
                  <p className="text-[11px] text-neutral-500">{post.author.role}</p>
                </div>
              </div>

              <Link
                to={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-orange-500 hover:text-orange-400 text-sm font-bold transition-colors"
              >
                <span>اقرأ المزيد</span>
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-[#141414] border border-neutral-800/90 hover:border-orange-500/40 rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/5">
      <Link
        to={`/blog/${post.slug}`}
        className="relative h-52 overflow-hidden block"
      >
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-60" />
        <span className="absolute top-3.5 right-3.5 bg-[#0a0a0a]/85 backdrop-blur-md text-white border border-neutral-700/80 text-xs font-bold px-3.5 py-1 rounded-full">
          {post.category}
        </span>
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-neutral-500 mb-3">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span>•</span>
            <span>{formatArabicDate(post.date)}</span>
          </div>

          <Link to={`/blog/${post.slug}`}>
            <h3 className="text-lg font-extrabold text-white group-hover:text-orange-400 transition-colors leading-snug mb-3 line-clamp-2">
              {post.title}
            </h3>
          </Link>

          <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2 mb-6">
            {post.excerpt}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-neutral-800/80">
          <div className="flex items-center gap-2.5">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-9 h-9 rounded-full object-cover border border-neutral-700"
            />
            <div>
              <p className="text-xs font-bold text-white leading-tight">
                {post.author.name}
              </p>
              <p className="text-[11px] text-neutral-500 mt-0.5">
                {post.author.role}
              </p>
            </div>
          </div>

          <Link
            to={`/blog/${post.slug}`}
            aria-label={`اقرأ ${post.title}`}
            className="w-9 h-9 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-500 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
