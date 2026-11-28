import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Info,
  PenTool,
  FolderOpen,
  Users,
  Newspaper,
  ChevronLeft,
  Sun,
  User,
  Mountain,
  SlidersHorizontal,
  Camera,
} from 'lucide-react';
import blogData from '../data/posts.json';
import FeaturedPostCard from '../components/FeaturedPostCard';
import PostCard from '../components/PostCard';
import NewsletterSection from '../components/NewsletterSection';

const CATEGORY_ICONS = {
  'إضاءة': Sun,
  'بورتريه': User,
  'مناظر طبيعية': Mountain,
  'تقنيات': SlidersHorizontal,
  'معدات': Sun,
};

export default function HomePage() {
  const { posts, categories } = blogData;

  const featuredPosts = posts.filter((post) => post.featured);
  const latestPosts = posts.filter((post) => !post.featured).slice(0, 3);

  const stats = [
    { icon: PenTool, value: '6', label: 'كاتب' },
    { icon: FolderOpen, value: '4', label: 'تصنيفات' },
    { icon: Users, value: '+10ألف', label: 'قارئ' },
    { icon: Newspaper, value: '+50', label: 'مقالة' },
  ];

  return (
    <div>
      <section className="relative bg-grid-pattern pt-16 pb-24 sm:pt-24 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-4 sm:left-14 lg:left-28 top-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] rounded-full bg-orange-500/20 blur-[105px]"
        />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#1a130d]/90 border border-orange-500/30 text-white text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="text-white">مرحباً بك في عدسة</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.18] tracking-tight mb-6">
            اكتشف <span className="text-orange-500">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="text-neutral-400 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2.5 bg-gradient-to-l from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-sm sm:text-base px-8 py-4 rounded-full shadow-xl shadow-orange-500/25 transition-all hover:scale-[1.02]"
            >
              <span>استكشف المقالات</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-[#141414] hover:bg-neutral-800/80 text-white border border-neutral-800 font-bold text-sm sm:text-base px-8 py-4 rounded-full transition-colors"
            >
              <Info className="w-4 h-4 text-neutral-400" />
              <span>اعرف المزيد</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {stats.map((stat) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-[#141414]/95 backdrop-blur-sm border border-neutral-800/90 rounded-2xl py-3.5 px-3 text-center transition-transform duration-300 ease-out hover:scale-105 cursor-default"
                >
                  <IconComponent className="w-5 h-5 text-orange-500 mx-auto mb-1.5" />
                  <div className="text-xl sm:text-2xl font-black text-amber-500 leading-tight mb-0.5">
                    {stat.value}
                  </div>
                  <div className="text-xs text-neutral-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold px-3.5 py-1 rounded-full mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span>مميز</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-2">
              مقالات مختارة
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base">
              محتوى منتقى لبدء رحلة تعلمك
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 bg-gradient-to-l from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl self-start sm:self-auto transition-all"
          >
            <span>عرض الكل</span>
            <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-8">
          {featuredPosts.map((post) => (
            <FeaturedPostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold px-4 py-1.5 rounded-full mb-4">
            <span>التصنيفات</span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-3">
            استكشف حسب الموضوع
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            اعثر على محتوى مصمم حسب اهتماماتك
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => {
            const IconComponent = CATEGORY_ICONS[cat.name] || Camera;
            return (
              <Link
                key={cat.name}
                to={`/blog?category=${encodeURIComponent(cat.name)}`}
                className="group relative bg-[#141414] border border-neutral-800/90 hover:bg-gradient-to-br hover:from-orange-500 hover:via-orange-500 hover:to-amber-500 hover:border-orange-400 rounded-3xl p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/25 flex flex-col items-start justify-between min-h-[160px]"
              >
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center absolute left-6 top-1/2 -translate-y-1/2 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                >
                  <ChevronLeft className="w-4 h-4" />
                </span>

                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/25 group-hover:bg-white/20 group-hover:border-white/30 group-hover:text-white text-orange-500 flex items-center justify-center mb-5 transition-colors duration-300">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white transition-colors duration-300 mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-neutral-500 group-hover:text-white/90 font-medium transition-colors duration-300">
                    {cat.count} مقالة
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold px-3.5 py-1 rounded-full mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span>الأحدث</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-2">
              أحدث المقالات
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base">
              محتوى جديد طازج من المطبعة
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 text-sm font-bold transition-colors self-start sm:self-auto"
          >
            <span>عرض جميع المقالات</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} view="grid" />
          ))}
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
