import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Tag, 
  Clock, 
  Calendar, 
  User, 
  ArrowRight, 
  X, 
  Check, 
  Share2, 
  Flame, 
  Sparkles, 
  Dumbbell, 
  Apple, 
  Bell, 
  BookOpen, 
  MessageSquare, 
  Phone,
  ChevronRight,
  Lightbulb
} from 'lucide-react';
import { BLOG_POSTS, QUICK_FITNESS_TIPS } from '../data/blogData';
import { BlogPost, PageId } from '../types';
import { GYM_DETAILS } from '../data/gymData';

interface BlogPageProps {
  onNavigate?: (page: PageId) => void;
  onOpenTrial?: () => void;
  initialArticleSlug?: string | null;
  onArticleChange?: (slug: string | null) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({
  onNavigate,
  onOpenTrial,
  initialArticleSlug,
  onArticleChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'fitness-tips' | 'nutrition' | 'gym-updates'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(() =>
    initialArticleSlug ? BLOG_POSTS.find((p) => p.slug === initialArticleSlug) || null : null
  );
  const [tipIndex, setTipIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (initialArticleSlug) {
      const matched = BLOG_POSTS.find((p) => p.slug === initialArticleSlug) || null;
      setActiveArticle(matched);
    } else {
      setActiveArticle(null);
    }
  }, [initialArticleSlug]);

  const handleSelectArticle = (post: BlogPost | null) => {
    setActiveArticle(post);
    onArticleChange?.(post ? post.slug : null);
  };

  // Filter posts
  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      // Category filter
      if (selectedCategory !== 'all' && post.category !== selectedCategory) {
        return false;
      }
      // Tag filter
      if (selectedTag && !post.tags.includes(selectedTag)) {
        return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const inTitle = post.title.toLowerCase().includes(query);
        const inExcerpt = post.excerpt.toLowerCase().includes(query);
        const inTags = post.tags.some((t) => t.toLowerCase().includes(query));
        const inContent = post.content.some((c) => c.toLowerCase().includes(query));
        return inTitle || inExcerpt || inTags || inContent;
      }
      return true;
    });
  }, [selectedCategory, selectedTag, searchQuery]);

  // Featured post
  const featuredPost = useMemo(() => {
    return BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];
  }, []);

  // All unique tags
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    BLOG_POSTS.forEach((p) => p.tags.forEach((t) => tagsSet.add(t)));
    return Array.from(tagsSet);
  }, []);

  const handleShare = (post: BlogPost) => {
    const shareUrl = `${window.location.origin}/blog?article=${encodeURIComponent(post.slug)}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2500);
      }).catch(() => {});
    }
  };

  const nextTip = () => {
    setTipIndex((prev) => (prev + 1) % QUICK_FITNESS_TIPS.length);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20">
      
      {/* Top Hero Section */}
      <section className="relative py-14 px-4 sm:px-6 lg:px-8 border-b border-white/10 overflow-hidden bg-gradient-to-b from-black via-[#0E0E0E] to-[#0A0A0A] blog-header-banner">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-orange-500/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-orange-500/30 bg-orange-500/10 text-orange-400 text-[10px] font-mono uppercase tracking-widest">
            <BookOpen className="w-3.5 h-3.5 text-orange-500" />
            <span>Sky Fit Knowledge Hub • Tatibandh, Raipur</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl font-black uppercase font-display tracking-tight leading-none text-white">
              FITNESS TIPS, <span className="text-orange-500">NUTRITION</span> & GYM UPDATES
            </h1>
            <p className="max-w-3xl text-gray-400 text-sm sm:text-base leading-relaxed">
              Coach-curated workout techniques, evidence-grounded Indian diet strategies, and official facility announcements from our 4th-floor fitness arena opposite AIIMS Raipur Gate No. 1.
            </p>
          </div>

          {/* Search & Tag Filter Bar */}
          <div className="pt-4 flex flex-col md:flex-row items-stretch md:items-center gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by topic, e.g. 'protein', 'deadlift', 'AIIMS', 'Zumba'..."
                className="w-full bg-black/80 border border-white/20 pl-11 pr-4 py-3.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white p-1 text-xs"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Action */}
            <button
              onClick={onOpenTrial}
              className="px-6 py-3.5 bg-orange-500 hover:bg-orange-400 text-black font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer flex-shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Claim Free 1-Day Trial</span>
            </button>
          </div>

          {/* Quick Tip of the Day Banner */}
          <div className="mt-4 p-4 border border-orange-500/20 bg-orange-500/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-orange-500 text-black font-bold flex-shrink-0">
                <Lightbulb className="w-4 h-4" />
              </span>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-orange-400 font-bold block">
                  Quick Coach Tip
                </span>
                <p className="text-xs sm:text-sm text-gray-200 font-medium">
                  {QUICK_FITNESS_TIPS[tipIndex]}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={nextTip}
              className="text-[11px] font-mono uppercase tracking-wider text-orange-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer flex-shrink-0 self-end sm:self-center"
            >
              <span>Next Tip</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedTag(null);
              }}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                selectedCategory === 'all' && !selectedTag
                  ? 'bg-white text-black shadow'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>All Articles ({BLOG_POSTS.length})</span>
            </button>

            <button
              onClick={() => {
                setSelectedCategory('fitness-tips');
                setSelectedTag(null);
              }}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                selectedCategory === 'fitness-tips' && !selectedTag
                  ? 'bg-orange-500 text-black shadow font-black'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              <Dumbbell className="w-3.5 h-3.5" />
              <span>Fitness Tips</span>
            </button>

            <button
              onClick={() => {
                setSelectedCategory('nutrition');
                setSelectedTag(null);
              }}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                selectedCategory === 'nutrition' && !selectedTag
                  ? 'bg-orange-500 text-black shadow font-black'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              <Apple className="w-3.5 h-3.5" />
              <span>Nutrition Advice</span>
            </button>

            <button
              onClick={() => {
                setSelectedCategory('gym-updates');
                setSelectedTag(null);
              }}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                selectedCategory === 'gym-updates' && !selectedTag
                  ? 'bg-orange-500 text-black shadow font-black'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>Gym Updates</span>
            </button>
          </div>

          {/* Active Tag Indicator */}
          {selectedTag && (
            <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 px-3 py-1.5 text-xs text-orange-400">
              <Tag className="w-3.5 h-3.5 text-orange-500" />
              <span>Tag: #{selectedTag}</span>
              <button
                onClick={() => setSelectedTag(null)}
                className="hover:text-white p-0.5 ml-1"
                title="Clear tag filter"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Featured Article Spotlight (When viewing 'all' and no active query) */}
        {selectedCategory === 'all' && !searchQuery && !selectedTag && featuredPost && (
          <div className="relative border border-white/15 bg-gradient-to-r from-[#121212] to-black p-6 sm:p-8 overflow-hidden group blog-featured-banner">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Image side */}
              <div 
                onClick={() => handleSelectArticle(featuredPost)}
                className="lg:col-span-6 relative h-64 sm:h-80 overflow-hidden border border-white/15 cursor-pointer image-overlay"
              >
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 bg-orange-500 text-black text-[10px] font-black uppercase tracking-wider">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Featured Coach Article</span>
                </div>
              </div>

              {/* Text side */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3 text-xs text-orange-400 font-mono">
                  <span className="uppercase font-bold tracking-widest">{featuredPost.categoryLabel}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{featuredPost.readTime}</span>
                  </span>
                  <span>•</span>
                  <span>{featuredPost.date}</span>
                </div>

                <h2 
                  onClick={() => handleSelectArticle(featuredPost)}
                  className="text-2xl sm:text-3xl font-black uppercase font-display tracking-tight text-white group-hover:text-orange-400 transition-colors cursor-pointer"
                >
                  {featuredPost.title}
                </h2>

                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                  {featuredPost.excerpt}
                </p>

                {/* Key Takeaways preview */}
                <div className="p-3.5 bg-black/60 border border-white/10 space-y-1.5">
                  <span className="text-[10px] uppercase font-mono text-orange-400 font-bold block">
                    Core Action Item:
                  </span>
                  <p className="text-xs text-gray-300 flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <span>{featuredPost.keyTakeaways[0]}</span>
                  </p>
                </div>

                {/* Author & Read Button */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <User className="w-3.5 h-3.5 text-orange-500" />
                    <span>{featuredPost.author.name}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectArticle(featuredPost)}
                    className="px-5 py-2.5 bg-white text-black hover:bg-orange-500 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Post Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black uppercase font-display tracking-wider text-white">
              {selectedCategory === 'all' 
                ? 'All Publications' 
                : selectedCategory === 'fitness-tips' 
                ? 'Strength & Movement Tips' 
                : selectedCategory === 'nutrition' 
                ? 'Dietary Science & Nutrition Advice' 
                : 'Gym Updates & Member News'}
              <span className="text-orange-500 ml-2">({filteredPosts.length})</span>
            </h3>

            {/* Popular tags row */}
            <div className="hidden md:flex items-center gap-1.5 text-xs text-gray-400">
              <span className="text-[10px] uppercase font-mono mr-1">Trending:</span>
              {['Strength', 'Protein', 'AIIMS', 'Zumba', 'Posture'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                  className={`px-2 py-0.5 text-[10px] font-mono uppercase transition-colors cursor-pointer border ${
                    selectedTag === tag 
                      ? 'bg-orange-500 text-black border-orange-500' 
                      : 'bg-black/50 text-gray-400 border-white/10 hover:text-white hover:border-white/30'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="p-12 text-center border border-white/10 bg-[#0E0E0E] space-y-4">
              <BookOpen className="w-10 h-10 text-orange-500 mx-auto opacity-70" />
              <h4 className="text-lg font-bold text-white uppercase">No Articles Found</h4>
              <p className="text-gray-400 text-xs max-w-md mx-auto">
                No publications matched your search query &quot;{searchQuery}&quot;. Try selecting a different topic category or clear your search filter.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTag(null);
                  setSelectedCategory('all');
                }}
                className="px-5 py-2.5 bg-orange-500 text-black font-bold uppercase text-xs tracking-wider hover:bg-orange-400 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => {
                const isFitness = post.category === 'fitness-tips';
                const isNutrition = post.category === 'nutrition';

                return (
                  <article
                    key={post.id}
                    className="flex flex-col border border-white/10 bg-[#0E0E0E] hover:border-orange-500/50 transition-all duration-300 group overflow-hidden"
                  >
                    {/* Card Cover Image */}
                    <div 
                      onClick={() => handleSelectArticle(post)}
                      className="relative h-48 overflow-hidden cursor-pointer image-overlay"
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        width={800}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      
                      {/* Category Badge */}
                      <div className={`absolute top-3 left-3 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider ${
                        isFitness 
                          ? 'bg-orange-500 text-black' 
                          : isNutrition 
                          ? 'bg-emerald-500 text-black' 
                          : 'bg-blue-500 text-white'
                      }`}>
                        {post.categoryLabel}
                      </div>

                      <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] text-gray-300 font-mono">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-orange-400" />
                          <span>{post.readTime}</span>
                        </span>
                        <span>{post.date}</span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h4 
                          onClick={() => handleSelectArticle(post)}
                          className="text-base font-black uppercase font-display leading-snug text-white group-hover:text-orange-400 transition-colors cursor-pointer line-clamp-2"
                        >
                          {post.title}
                        </h4>
                        <p className="text-gray-400 text-xs leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Tag Chips */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {post.tags.slice(0, 3).map((tag) => (
                          <button
                            key={tag}
                            onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                            className="text-[10px] font-mono px-2 py-0.5 bg-black border border-white/10 hover:border-orange-500/50 text-gray-400 hover:text-orange-400 transition-colors"
                          >
                            #{tag}
                          </button>
                        ))}
                      </div>

                      {/* Card Footer */}
                      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5 text-gray-400 text-[11px] truncate max-w-[160px]">
                          <User className="w-3 h-3 text-orange-500 flex-shrink-0" />
                          <span className="truncate">{post.author.name}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectArticle(post)}
                          className="text-orange-400 hover:text-orange-300 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <span>Read</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Member Consultation & WhatsApp Advice Banner */}
        <div className="border border-white/15 bg-gradient-to-r from-black via-[#111] to-black p-6 sm:p-10 space-y-6 blog-cta-banner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="text-orange-500 font-bold uppercase tracking-[0.25em] text-[10px]">
                PERSONALIZED EXPERT GUIDANCE
              </span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase font-display text-white">
                WANT A CUSTOMIZED WORKOUT & DIET PLAN IN RAIPUR?
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-2xl">
                Every human metabolism, posture history, and fitness target is unique. Speak directly with our certified strength trainers and sports nutrition coaches on the 4th floor at Gagan Regency.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={onOpenTrial}
                className="w-full py-3.5 bg-orange-500 hover:bg-orange-400 text-black font-black uppercase tracking-widest text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <Sparkles className="w-4 h-4" />
                <span>Claim Free 1-Day Trial</span>
              </button>

              <a
                href={GYM_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-widest text-xs border border-white/20 transition-colors flex items-center justify-center gap-2 text-center"
              >
                <MessageSquare className="w-4 h-4 text-orange-400" />
                <span>Ask Coach on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Full Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-[#111111] border border-white/20 shadow-2xl my-8 overflow-hidden text-left">
            
            {/* Modal Header Image */}
            <div className="relative h-60 sm:h-72 overflow-hidden bg-black image-overlay">
              <img
                src={activeArticle.coverImage}
                alt={activeArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />
              
              {/* Close Button */}
              <button
                type="button"
                onClick={() => handleSelectArticle(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 p-2 bg-black/80 hover:bg-orange-500 hover:text-black text-white border border-white/20 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Tag / Category Badge */}
              <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 bg-orange-500 text-black text-xs font-black uppercase tracking-wider">
                  {activeArticle.categoryLabel}
                </span>
                <span className="px-2.5 py-1 bg-black/80 backdrop-blur-sm border border-white/20 text-[11px] font-mono text-gray-300">
                  {activeArticle.readTime}
                </span>
                <span className="px-2.5 py-1 bg-black/80 backdrop-blur-sm border border-white/20 text-[11px] font-mono text-gray-300">
                  {activeArticle.date}
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
              {/* Title & Author Info */}
              <div className="space-y-3 border-b border-white/10 pb-5">
                <h2 className="text-2xl sm:text-3xl font-black uppercase font-display text-white leading-tight">
                  {activeArticle.title}
                </h2>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-400">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-orange-500" />
                    <span className="font-bold text-gray-200">{activeArticle.author.name}</span>
                    <span>•</span>
                    <span className="text-gray-400">{activeArticle.author.role}</span>
                  </div>

                  {/* Share button */}
                  <button
                    type="button"
                    onClick={() => handleShare(activeArticle)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/15 text-xs transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5 text-orange-400" />
                        <span>Share Article</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Key Takeaways Box */}
              <div className="p-4 sm:p-5 bg-orange-500/10 border border-orange-500/30 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-orange-400 font-black">
                  <Sparkles className="w-4 h-4 text-orange-500" />
                  <span>Key Actionable Takeaways</span>
                </div>
                <ul className="space-y-2">
                  {activeArticle.keyTakeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-200">
                      <Check className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Article Content */}
              <div className="space-y-4 text-gray-300 text-sm leading-relaxed font-sans">
                {activeArticle.content.map((paragraph, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Tags Row */}
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10">
                <span className="text-xs text-gray-400 font-mono uppercase">Topics:</span>
                {activeArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2.5 py-1 bg-black border border-white/15 text-orange-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Action Banner inside Modal */}
              <div className="p-5 border border-white/15 bg-black space-y-3 text-center">
                <p className="text-[10px] uppercase tracking-[0.25em] text-orange-500 font-bold">
                  PUT THIS INTO PRACTICE AT SKY FIT GYM
                </p>
                <div className="text-sm font-bold text-white uppercase">
                  Train on the 4th Floor Opposite AIIMS Raipur Gate 1
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectArticle(null);
                      onOpenTrial?.();
                    }}
                    className="px-6 py-2.5 bg-orange-500 hover:bg-orange-400 text-black font-black uppercase tracking-widest text-xs transition-colors cursor-pointer"
                  >
                    Claim 1-Day Free Pass
                  </button>
                  <a
                    href={`tel:${GYM_DETAILS.phoneRaw}`}
                    className="px-6 py-2.5 border border-white/20 hover:border-orange-500 hover:text-orange-400 text-white font-bold uppercase tracking-widest text-xs transition-colors"
                  >
                    Call {GYM_DETAILS.phone}
                  </a>
                </div>
              </div>

            </div>

            {/* Modal Bottom Close Bar */}
            <div className="p-4 bg-black border-t border-white/10 flex items-center justify-end">
              <button
                type="button"
                onClick={() => handleSelectArticle(null)}
                className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer"
              >
                Close Article
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
