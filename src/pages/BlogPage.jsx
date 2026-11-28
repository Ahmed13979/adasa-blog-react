import { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  LayoutGrid,
  List,
  X,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import blogData from '../data/posts.json';
import PostCard from '../components/PostCard';

const POSTS_PER_PAGE = 6;
const ORDERED_CATEGORIES = [
  'جميع المقالات',
  'إضاءة',
  'بورتريه',
  'مناظر طبيعية',
  'تقنيات',
  'معدات',
];

export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchInputRef = useRef(null);
  const resultsTopRef = useRef(null);

  const rawCategory = searchParams.get('category');
  const initialCategory =
    !rawCategory || rawCategory === 'الكل' ? 'جميع المقالات' : rawCategory;
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);

  const { posts } = blogData;

  useEffect(() => {
    const urlCategory = searchParams.get('category');
    const normalizedCategory =
      !urlCategory || urlCategory === 'الكل' ? 'جميع المقالات' : urlCategory;
    const urlSearch = searchParams.get('search') || '';
    setSelectedCategory(normalizedCategory);
    setSearchQuery(urlSearch);
    setCurrentPage(1);

    if (searchParams.get('focus') === 'search' && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchParams]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'جميع المقالات' ||
        selectedCategory === 'الكل' ||
        post.category === selectedCategory;

      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q) ||
        post.author.name.toLowerCase().includes(q) ||
        (post.tags && post.tags.some((tag) => tag.toLowerCase().includes(q)));

      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const safePage = Math.min(Math.max(1, currentPage), Math.max(1, totalPages));
  const startIndex = (safePage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  const handleCategoryChange = (categoryName) => {
    setSelectedCategory(categoryName);
    setCurrentPage(1);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('focus');
    if (categoryName === 'جميع المقالات') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', categoryName);
    }
    setSearchParams(nextParams);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('focus');
    if (!value.trim()) {
      nextParams.delete('search');
    } else {
      nextParams.set('search', value);
    }
    setSearchParams(nextParams);
  };

  const handleResetFilters = () => {
    setSelectedCategory('جميع المقالات');
    setSearchQuery('');
    setCurrentPage(1);
    setSearchParams({});
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    if (resultsTopRef.current) {
      resultsTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen">
      <section className="bg-grid-pattern border-b border-neutral-900 pt-16 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#1a130d]/90 border border-orange-500/30 text-orange-400 text-xs font-bold px-4 py-1.5 rounded-full mb-5">
            <BookOpen className="w-3.5 h-3.5 text-orange-500" />
            <span>مدونتنا</span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 tracking-tight">
            استكشف <span className="text-orange-500">مقالاتنا</span>
          </h1>
          <p className="text-neutral-400 text-sm sm:text-lg max-w-2xl mx-auto">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      <section
        ref={resultsTopRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 scroll-mt-24"
      >
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-6 border-b border-neutral-900">
          <div className="relative w-full lg:w-80 xl:w-96 shrink-0">
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="ابحث في المقالات..."
              className="w-full bg-[#141414] border border-neutral-800/90 focus:border-orange-500 rounded-2xl pr-4 pl-11 py-3 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="مسح البحث"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <Search className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            )}
          </div>

          <div
            role="group"
            aria-label="تصفية حسب التصنيف"
            className="flex flex-wrap items-center gap-2"
          >
            {ORDERED_CATEGORIES.map((categoryName) => {
              const isSelected = selectedCategory === categoryName;
              return (
                <button
                  key={categoryName}
                  type="button"
                  onClick={() => handleCategoryChange(categoryName)}
                  aria-pressed={isSelected}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-l from-orange-500 to-orange-600 border-orange-500 text-white shadow-lg shadow-orange-500/25'
                      : 'bg-[#141414] border-neutral-800/90 text-neutral-300 hover:border-orange-500/40 hover:text-white'
                  }`}
                >
                  {categoryName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 py-6">
          <div className="flex items-center gap-4 text-sm text-neutral-400">
            <p>
              عرض <strong className="text-white font-extrabold">{filteredPosts.length}</strong> مقالات
            </p>
            {(selectedCategory !== 'جميع المقالات' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-orange-500 hover:text-orange-400 font-bold text-xs transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة ضبط</span>
              </button>
            )}
          </div>

          <div className="inline-flex items-center bg-[#141414] border border-neutral-800/90 rounded-xl p-1 gap-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="عرض شبكي"
              aria-pressed={viewMode === 'grid'}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                viewMode === 'grid'
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="عرض قائمة"
              aria-pressed={viewMode === 'list'}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                viewMode === 'list'
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {paginatedPosts.length === 0 ? (
          <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-12 text-center my-8">
            <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-orange-500 flex items-center justify-center mx-auto mb-4">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-extrabold text-white mb-2">
              لم يتم العثور على مقالات مطابقة
            </h3>
            <p className="text-neutral-400 text-sm max-w-md mx-auto mb-6">
              جرب تغيير كلمات البحث أو اختيار تصنيف مختلف لعرض المقالات المتاحة.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-6 py-3 rounded-full transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>عرض جميع المقالات</span>
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedPosts.map((post) => (
              <PostCard key={post.id} post={post} view="grid" />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {paginatedPosts.map((post) => (
              <PostCard key={post.id} post={post} view="list" />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="التنقل بين صفحات المدونة"
            className="mt-14 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => handlePageChange(safePage - 1)}
              disabled={safePage === 1}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#141414] border border-neutral-800 text-sm font-bold text-neutral-300 hover:border-orange-500/50 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
              <span>السابق</span>
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
              (pageNum) => {
                const isCurrent = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`w-10 h-10 rounded-xl text-sm font-extrabold transition-all ${
                      isCurrent
                        ? 'bg-gradient-to-l from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/25'
                        : 'bg-[#141414] border border-neutral-800 text-neutral-400 hover:border-orange-500/50 hover:text-white'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              }
            )}

            <button
              type="button"
              onClick={() => handlePageChange(safePage + 1)}
              disabled={safePage === totalPages}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#141414] border border-neutral-800 text-sm font-bold text-neutral-300 hover:border-orange-500/50 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              <span>التالي</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </nav>
        )}
      </section>
    </div>
  );
}
