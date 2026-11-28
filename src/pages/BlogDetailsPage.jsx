import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  Calendar,
  Share2,
  Check,
  Tag,
  ChevronLeft,
  Home,
  List,
  Camera,
  Mail,
  Link2,
  Linkedin,
  MessageCircle,
} from 'lucide-react';
import blogData from '../data/posts.json';
import { formatArabicDate, formatArabicDayMonth } from '../utils/formatDate';
import PostCard from '../components/PostCard';
import NotFoundPage from './NotFoundPage';

function XBrandIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function BlogDetailsPage() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState('section-1');

  const post = blogData.posts.find(
    (item) => item.slug === slug || String(item.id) === slug
  );

  const parsedBlocks = useMemo(() => {
    if (!post) return [];
    let headingCounter = 0;
    return post.content
      .split('\n\n')
      .filter(Boolean)
      .map((block) => {
        if (block.startsWith('## ')) {
          headingCounter += 1;
          const title = block.replace(/^##\s+/, '');
          return {
            type: 'heading',
            id: `section-${headingCounter}`,
            number: headingCounter,
            title,
          };
        }
        return {
          type: 'paragraph',
          text: block,
        };
      });
  }, [post]);

  const headings = useMemo(
    () => parsedBlocks.filter((item) => item.type === 'heading'),
    [parsedBlocks]
  );

  useEffect(() => {
    if (headings.length === 0) return;
    setActiveSection(headings[0].id);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      let currentId = headings[0].id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.offsetTop <= scrollPosition) {
          currentId = h.id;
        }
      }
      setActiveSection(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);

  if (!post) {
    return <NotFoundPage />;
  }

  const relatedPosts = blogData.posts
    .filter((item) => item.category === post.category && item.id !== post.id)
    .slice(0, 3);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = encodeURIComponent(post.title);

  return (
    <article className="pb-20 bg-[#0a0a0a]">
      <header className="relative min-h-[490px] sm:min-h-[550px] flex flex-col justify-between overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-l from-black/55 via-transparent to-black/15" />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-7">
          <nav
            aria-label="مسار التنقل"
            className="inline-flex items-center gap-2 bg-black/55 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 text-xs text-neutral-300"
          >
            <Link
              to="/"
              aria-label="الرئيسية"
              className="hover:text-orange-400 transition-colors flex items-center"
            >
              <Home className="w-3.5 h-3.5" />
            </Link>
            <ChevronLeft className="w-3.5 h-3.5 text-neutral-500" />
            <Link to="/blog" className="hover:text-orange-400 transition-colors">
              المدونة
            </Link>
            <ChevronLeft className="w-3.5 h-3.5 text-neutral-500" />
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="text-orange-400 font-bold"
            >
              {post.category}
            </Link>
          </nav>
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-10 pt-20">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-200 mb-5">
              <Link
                to={`/blog?category=${encodeURIComponent(post.category)}`}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-3.5 py-1 rounded-full shadow-md shadow-orange-500/25 transition-colors"
              >
                {post.category}
              </Link>

              <span className="inline-flex items-center gap-1.5 text-neutral-200">
                <Calendar className="w-3.5 h-3.5 text-neutral-300" />
                {formatArabicDate(post.date)}
              </span>

              <span className="inline-flex items-center gap-1.5 text-neutral-200">
                <Clock className="w-3.5 h-3.5 text-neutral-300" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black text-white leading-[1.2] mb-7 drop-shadow-sm">
              {post.title}
            </h1>

            <div className="inline-flex items-center gap-3.5 bg-[#141414]/85 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-11 h-11 rounded-full object-cover ring-2 ring-orange-500/50"
              />
              <div>
                <p className="text-sm font-extrabold text-white leading-tight">
                  {post.author.name}
                </p>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {post.author.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <div className="bg-[#1c130b] border border-orange-500/25 rounded-2xl p-5 sm:p-6 mb-8">
              <p className="text-neutral-200 text-sm sm:text-base italic leading-relaxed">
                "{post.excerpt}"
              </p>
            </div>

            <div className="space-y-6">
              {parsedBlocks.map((block, index) => {
                if (block.type === 'heading') {
                  return (
                    <h2
                      key={index}
                      id={block.id}
                      className="scroll-mt-28 pt-6 first:pt-0 flex items-center gap-3.5 text-xl sm:text-2xl lg:text-[26px] font-black text-white"
                    >
                      <span className="w-9 h-9 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-500 flex items-center justify-center shrink-0">
                        <Camera className="w-4 h-4" />
                      </span>
                      <span>{block.title}</span>
                    </h2>
                  );
                }

                return (
                  <p
                    key={index}
                    className="text-neutral-300 text-base sm:text-[17px] leading-[1.95]"
                  >
                    {block.text}
                  </p>
                );
              })}
            </div>

            {post.tags && post.tags.length > 0 && (
              <div className="bg-[#141414] border border-neutral-800/90 rounded-2xl p-5 sm:p-6 mt-12">
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-500 flex items-center justify-center">
                    <Tag className="w-4 h-4" />
                  </span>
                  <h3 className="text-sm font-extrabold text-white">الوسوم</h3>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/blog?search=${encodeURIComponent(tag)}`}
                      className="bg-[#0a0a0a] hover:bg-orange-500/15 border border-neutral-800 hover:border-orange-500/40 text-neutral-300 hover:text-orange-400 text-xs font-medium px-3.5 py-1.5 rounded-full transition-colors"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-[#141414] border border-neutral-800/90 rounded-2xl p-5 sm:p-6 mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-500 flex items-center justify-center">
                  <Share2 className="w-4 h-4" />
                </span>
                <h3 className="text-sm font-extrabold text-white">شارك المقال</h3>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="مشاركة على X"
                  className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-neutral-800 text-neutral-300 hover:bg-white hover:border-white hover:text-black hover:scale-105 flex items-center justify-center transition-all duration-200"
                >
                  <XBrandIcon className="w-4 h-4" />
                </a>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="مشاركة على LinkedIn"
                  className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-neutral-800 text-neutral-300 hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white hover:shadow-lg hover:shadow-[#0A66C2]/30 hover:scale-105 flex items-center justify-center transition-all duration-200"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href={`https://api.whatsapp.com/send?text=${shareText}%20${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="مشاركة على WhatsApp"
                  className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-neutral-800 text-neutral-300 hover:bg-[#25D366] hover:border-[#25D366] hover:text-white hover:shadow-lg hover:shadow-[#25D366]/30 hover:scale-105 flex items-center justify-center transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="نسخ رابط المقال"
                  title={copied ? 'تم نسخ الرابط' : 'نسخ رابط المقال'}
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-200 hover:scale-105 ${
                    copied
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'bg-[#1a1a1a] border-neutral-800 text-neutral-300 hover:bg-orange-500 hover:border-orange-500 hover:text-white hover:shadow-lg hover:shadow-orange-500/30'
                  }`}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="bg-[#141414] border border-neutral-800/90 rounded-2xl p-6 mt-5 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-orange-500/40 shrink-0"
              />
              <div>
                <span className="block text-xs font-bold text-orange-500 mb-1">
                  كاتب المقال
                </span>
                <h3 className="text-lg font-black text-white leading-tight">
                  {post.author.name}
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5 mb-2.5">
                  {post.author.role}
                </p>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
                </p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            {headings.length > 0 && (
              <div className="bg-[#141414] border border-neutral-800/90 rounded-2xl p-5">
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-neutral-800/80">
                  <span className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-500 flex items-center justify-center">
                    <List className="w-4 h-4" />
                  </span>
                  <h2 className="text-sm font-extrabold text-white">
                    محتويات المقال
                  </h2>
                </div>

                <ul className="space-y-1.5">
                  {headings.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={() => setActiveSection(item.id)}
                          className={`group flex items-center gap-3 text-xs sm:text-sm py-2.5 px-3 rounded-xl border transition-all duration-200 ${
                            isActive
                              ? 'bg-[#23150b] border-orange-500/25 text-orange-500 font-bold'
                              : 'border-transparent text-neutral-400 hover:bg-[#23150b] hover:border-orange-500/25 hover:text-orange-500 font-medium'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/35'
                                : 'bg-[#1a1a1a] border border-neutral-800 text-neutral-500 group-hover:bg-orange-500/20 group-hover:text-orange-400 group-hover:border-orange-500/35'
                            }`}
                          >
                            {item.number}
                          </span>
                          <span className="line-clamp-1">{item.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#141414] border border-neutral-800/90 rounded-2xl p-4 text-center">
                <Clock className="w-5 h-5 text-orange-500 mx-auto mb-2" />
                <p className="text-sm font-extrabold text-white leading-snug">
                  {post.readTime}
                </p>
                <p className="text-[11px] text-neutral-500 mt-1">وقت القراءة</p>
              </div>

              <div className="bg-[#141414] border border-neutral-800/90 rounded-2xl p-4 text-center">
                <Calendar className="w-5 h-5 text-orange-500 mx-auto mb-2" />
                <p className="text-sm font-extrabold text-white leading-snug">
                  {formatArabicDayMonth(post.date)}
                </p>
                <p className="text-[11px] text-neutral-500 mt-1">تاريخ النشر</p>
              </div>
            </div>

            <div className="bg-gradient-to-b from-[#23150b] to-[#141414] border border-orange-500/25 rounded-2xl p-6 text-center">
              <div className="w-11 h-11 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-500 flex items-center justify-center mx-auto mb-3.5">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-white mb-1.5">
                لا تفوّت جديدنا
              </h3>
              <p className="text-xs text-neutral-400 mb-5 leading-relaxed">
                اشترك للحصول على أحدث المقالات
              </p>
              <Link
                to="/blog"
                className="block w-full bg-gradient-to-l from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-xs sm:text-sm font-bold py-3 rounded-xl shadow-lg shadow-orange-500/20 transition-all hover:scale-[1.02]"
              >
                تصفح المزيد
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-16 border-t border-neutral-900">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-orange-500">
                تابع القراءة
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                مقالات ذات صلة في قسم {post.category}
              </h2>
            </div>
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="text-sm font-bold text-orange-500 hover:text-orange-400 hidden sm:inline-flex items-center gap-1"
            >
              <span>المزيد</span>
              <ChevronLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPosts.map((item) => (
              <PostCard key={item.id} post={item} view="grid" />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
