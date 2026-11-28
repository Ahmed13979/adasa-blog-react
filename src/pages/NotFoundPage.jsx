import { Link } from 'react-router-dom';
import { CameraOff, Home, BookOpen } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="min-h-[75vh] bg-grid-pattern flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      <div className="max-w-lg mx-auto text-center relative z-10">
        <div className="w-20 h-20 rounded-3xl bg-orange-500/10 border border-orange-500/30 text-orange-500 flex items-center justify-center mx-auto mb-6">
          <CameraOff className="w-10 h-10" />
        </div>
        <div className="text-7xl sm:text-8xl font-black text-orange-500 mb-3">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
          عذراً، هذه الصفحة خارج نطاق العدسة!
        </h1>
        <p className="text-neutral-400 text-sm sm:text-base mb-8 leading-relaxed">
          يبدو أن الصفحة التي تبحث عنها قد تم نقلها أو حذفها أو أن الرابط غير صحيح.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-gradient-to-l from-orange-500 to-orange-600 text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-lg shadow-orange-500/20"
          >
            <Home className="w-4 h-4" />
            <span>العودة للرئيسية</span>
          </Link>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-[#141414] border border-neutral-800 hover:border-orange-500/40 text-white font-bold text-sm px-6 py-3.5 rounded-full"
          >
            <BookOpen className="w-4 h-4 text-orange-500" />
            <span>تصفح المقالات</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
