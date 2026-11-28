import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import blogData from '../data/posts.json';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const sampleAvatars = blogData.posts.slice(0, 3).map((p) => p.author);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto bg-[#141414] border border-neutral-800/90 rounded-[32px] p-8 sm:p-12 md:p-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 hero-glow pointer-events-none" />

        <div className="relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-500/25">
            <Mail className="w-7 h-7" />
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white mb-4">
            اشترك في <span className="text-orange-500">نشرتنا الإخبارية</span>
          </h2>

          <p className="text-neutral-400 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
          </p>

          {subscribed ? (
            <div className="max-w-md mx-auto bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-2xl p-4 flex items-center justify-center gap-2.5 text-sm font-bold mb-8">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>تم اشتراكك بنجاح! ستصلك أحدث دروس التصوير قريباً.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="max-w-lg mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل بريدك الإلكتروني"
                className="flex-1 bg-[#0a0a0a] border border-neutral-800 focus:border-orange-500 rounded-2xl px-5 py-3.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
              />
              <button
                type="submit"
                className="bg-gradient-to-l from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-sm px-8 py-3.5 rounded-2xl shadow-lg shadow-orange-500/20 transition-all hover:scale-[1.03] shrink-0"
              >
                اشترك الآن
              </button>
            </form>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-neutral-400">
            <div className="flex items-center -space-x-2 space-x-reverse">
              {sampleAvatars.map((author) => (
                <img
                  key={author.name}
                  src={author.avatar}
                  alt={author.name}
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-[#141414]"
                />
              ))}
            </div>
            <span>
              انضم لـ <strong className="text-white">+10,000</strong> مصور
            </span>
            <span className="text-neutral-700">•</span>
            <span>بدون إزعاج</span>
            <span className="text-neutral-700">•</span>
            <span>إلغاء الاشتراك في أي وقت</span>
          </div>
        </div>
      </div>
    </section>
  );
}
