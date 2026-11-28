import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-8 sm:p-12">
        <span className="text-xs font-bold text-orange-500">
          {isPrivacy ? 'الخصوصية والأمان' : 'الأحكام والشروط'}
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-white mt-2 mb-6">
          {isPrivacy ? 'سياسة الخصوصية' : 'شروط الخدمة'}
        </h1>

        <div className="space-y-4 text-neutral-300 text-sm sm:text-base leading-relaxed">
          <p>
            {isPrivacy
              ? 'نحن في مدونة عدسة نحترم خصوصية زوارنا ونلتزم بحماية أي بيانات يتم مشاركتها معنا مثل البريد الإلكتروني للاشتراك في النشرة البريدية.'
              : 'باستخدامك لموقع مدونة عدسة، فإنك توافق على الاستفادة من المقالات والدروس التعليمية لأغراض التعلم الشخصي والمهني مع احترام حقوق الملكية الفكرية.'}
          </p>
          <p>
            جميع المقالات والشروحات المنشورة مخصصة لإثراء المحتوى العربي في مجال التصوير الفوتوغرافي وتطوير مهارات المصورين.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-neutral-800">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 font-bold text-sm"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للرئيسية</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
