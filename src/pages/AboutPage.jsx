import { Link } from 'react-router-dom';
import {
  Users,
  Newspaper,
  PenTool,
  BookOpen,
  Target,
  Zap,
  Handshake,
  RefreshCw,
  Check,
  Mail,
  Github,
  Linkedin,
} from 'lucide-react';
import blogData from '../data/posts.json';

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

export default function AboutPage() {
  const { posts, siteInfo } = blogData;

  const stats = [
    { icon: Users, value: '+2مليون', label: 'قارئ شهرياً' },
    { icon: Newspaper, value: '500+', label: 'مقالة منشورة' },
    { icon: PenTool, value: '50+', label: 'كاتب خبير' },
    { icon: BookOpen, value: '15+', label: 'تصنيف' },
  ];

  const values = [
    {
      icon: Target,
      title: 'الجودة أولاً',
      desc: 'محتوى مدروس ومكتوب بخبرة',
    },
    {
      icon: Zap,
      title: 'تركيز عملي',
      desc: 'أمثلة واقعية يمكنك تطبيقها اليوم',
    },
    {
      icon: Handshake,
      title: 'المجتمع',
      desc: 'تعلم مع آلاف المصورين',
    },
    {
      icon: RefreshCw,
      title: 'دائماً محدث',
      desc: 'أحدث الاتجاهات وأفضل الممارسات',
    },
  ];

  const featuredAuthorNames = [
    'سالم أحمد',
    'محمد علي',
    'إبراهيم حسن',
    'داود خالد',
    'ليث محمود',
    'جمال عبدالله',
    'راشد الجاسر',
  ];

  const teamAuthors = featuredAuthorNames
    .map((name) => posts.find((p) => p.author.name === name)?.author)
    .filter(Boolean);

  return (
    <div className="bg-[#0a0a0a]">
      <section className="bg-grid-pattern border-b border-neutral-900 pt-16 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 hero-glow pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#1a130d]/90 border border-orange-500/30 text-orange-400 text-xs font-bold px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>من نحن</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            مهمتنا هي <span className="text-orange-500">الإعلام والإلهام</span>
          </h1>

          <p className="text-neutral-400 text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl mx-auto mb-12">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((stat) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-[#141414]/95 border border-neutral-800/90 hover:border-orange-500/35 rounded-2xl p-6 text-center transition-all duration-300"
                >
                  <IconComponent className="w-6 h-6 text-orange-500 mx-auto mb-3" />
                  <div className="text-2xl sm:text-3xl font-black text-orange-500 leading-tight mb-1">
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

      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-neutral-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="inline-flex items-center justify-center gap-3 text-3xl sm:text-4xl font-black text-white mb-3">
              <span className="w-1 h-7 bg-orange-500 rounded-full" />
              <span>قيمنا</span>
              <span className="w-1 h-7 bg-orange-500 rounded-full" />
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base">
              المبادئ التي توجه كل ما نقوم بإنشائه
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className="group bg-[#141414] border border-neutral-800/90 hover:bg-[#23150b] hover:border-orange-500/40 rounded-2xl p-7 text-center transition-all duration-300"
                >
                  <IconComponent className="w-8 h-8 text-orange-500 mx-auto mb-4 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="text-lg font-extrabold text-white group-hover:text-orange-500 transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[#1a130d]/90 border border-orange-500/30 text-orange-400 text-xs font-bold px-4 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span>فريقنا</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
              تعرف على كتّابنا
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base max-w-xl mx-auto">
              نخبة من المصورين المحترفين والخبراء الشغوفين بمشاركة معرفتهم
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamAuthors.map((author) => (
              <div
                key={author.name}
                className="group bg-[#141414] border border-neutral-800/90 hover:border-orange-500/50 rounded-2xl p-8 text-center transition-all duration-300"
              >
                <div className="relative w-24 h-24 mx-auto mb-5">
                  <img
                    src={author.avatar}
                    alt={author.name}
                    className="w-24 h-24 rounded-full object-cover ring-2 ring-neutral-800 group-hover:ring-orange-500/60 transition-all"
                  />
                  <span
                    aria-hidden="true"
                    className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center absolute bottom-0 right-0 ring-2 ring-[#141414] shadow-md"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-white mb-1">
                  {author.name}
                </h3>
                <p className="text-xs font-bold text-orange-500 mb-5">
                  {author.role}
                </p>

                <div className="flex items-center justify-center gap-2.5">
                  <a
                    href={siteInfo.social.twitter}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${author.name} على X`}
                    className="w-9 h-9 rounded-lg bg-[#1c1c1c] border border-neutral-800 text-neutral-400 hover:bg-white hover:border-white hover:text-black hover:scale-105 flex items-center justify-center transition-all duration-200"
                  >
                    <XBrandIcon className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={siteInfo.social.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${author.name} على GitHub`}
                    className="w-9 h-9 rounded-lg bg-[#1c1c1c] border border-neutral-800 text-neutral-400 hover:bg-[#2b3137] hover:border-[#6e7681] hover:text-white hover:scale-105 flex items-center justify-center transition-all duration-200"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={siteInfo.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${author.name} على LinkedIn`}
                    className="w-9 h-9 rounded-lg bg-[#1c1c1c] border border-neutral-800 text-neutral-400 hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white hover:shadow-lg hover:shadow-[#0A66C2]/30 hover:scale-105 flex items-center justify-center transition-all duration-200"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-l from-[#ea580c] via-[#f97316] to-[#f59e0b] py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-white mb-4">
            لديك أسئلة؟ دعنا نتحدث!
          </h2>
          <p className="text-white/90 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${siteInfo.email}`}
              className="inline-flex items-center gap-2.5 bg-[#0a0a0a] hover:bg-neutral-900 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-xl transition-all duration-200 hover:-translate-y-1"
            >
              <Mail className="w-4 h-4" />
              <span>تواصل معنا</span>
            </a>

            <Link
              to="/blog"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white border border-white/40 hover:border-white text-white hover:text-black font-bold text-sm px-7 py-3.5 rounded-xl transition-all duration-200"
            >
              تصفح المقالات
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
