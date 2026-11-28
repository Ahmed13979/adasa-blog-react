import { Link } from 'react-router-dom';
import { Clock, ArrowLeft, Star } from 'lucide-react';
import { formatArabicDate } from '../utils/formatDate';

export default function FeaturedPostCard({ post }) {
  return (
    <article className="group bg-[#141414] border border-neutral-800/90 hover:border-orange-500/40 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/5">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <Link
          to={`/blog/${post.slug}`}
          className="lg:col-span-6 relative min-h-[260px] sm:min-h-[320px] overflow-hidden block"
        >
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 bg-gradient-to-l from-amber-500 to-orange-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg">
            <Star className="w-3.5 h-3.5 fill-current" />
            مميز
          </span>
        </Link>

        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs mb-4">
              <span className="bg-orange-500/15 text-orange-400 border border-orange-500/30 font-bold px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-neutral-400">
                <Clock className="w-3.5 h-3.5 text-neutral-500" />
                {post.readTime}
              </span>
            </div>

            <Link to={`/blog/${post.slug}`}>
              <h3 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-white group-hover:text-orange-400 transition-colors leading-snug mb-4">
                {post.title}
              </h3>
            </Link>

            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed line-clamp-3 mb-8">
              {post.excerpt}
            </p>
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-neutral-800/80 gap-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-11 h-11 rounded-full object-cover border border-neutral-700"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-orange-500 ring-2 ring-[#141414]" />
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-tight">
                  {post.author.name}
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {formatArabicDate(post.date)}
                </p>
              </div>
            </div>

            <Link
              to={`/blog/${post.slug}`}
              className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 font-bold text-sm transition-colors group/link shrink-0"
            >
              <span>اقرأ المقال</span>
              <ArrowLeft className="w-4 h-4 group-hover/link:-translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
