/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BLOG_POSTS } from '../data';
import { PageId, BlogPost } from '../types';
import { Clock, Tag, ArrowLeft, Heart, Share2 } from 'lucide-react';

interface BlogViewProps {
  onPageChange: (page: PageId) => void;
}

export default function BlogView({ onPageChange }: BlogViewProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShare = (post: BlogPost, e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href
      }).catch(console.error);
    } else {
      alert(`Link copiato: ${post.title}`);
    }
  };

  if (selectedPost) {
    // Detailed Expanded Article Reader layout
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-16 py-12 animate-in fade-in duration-200 text-left">
        {/* Back navigation button */}
        <button
          onClick={() => setSelectedPost(null)}
          className="bg-white text-black p-3 brutalist-border shadow-[4px_4px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#000000] transition-all flex items-center gap-2 font-mono text-xs font-bold uppercase mb-10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          TORNA ALLA LISTA ARTICOLI
        </button>

        {/* Article Meta-tags */}
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs mb-6">
          <span className="bg-[#00f93f] text-black px-2.5 py-1 brutalist-border font-bold uppercase flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5" />
            {selectedPost.category}
          </span>
          <span className="text-gray-600 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {selectedPost.readTime}
          </span>
          <span className="text-gray-500">• {selectedPost.date}</span>
        </div>

        {/* Title */}
        <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-black mb-10 leading-[1.05]">
          {selectedPost.title}
        </h1>

        {/* Body content */}
        <div className="border-t-4 border-black pt-8 font-mono text-base text-gray-900 leading-relaxed whitespace-pre-wrap flex flex-col gap-6">
          {selectedPost.content}
        </div>

        {/* Bottom Social Action elements */}
        <div className="border-t-[3px] border-black mt-16 pt-8 flex justify-between items-center bg-neutral-50 p-6 brutalist-border">
          <p className="font-mono text-xs text-black font-bold">
            Maria Teresa Rogani • Scrittrice e Sviluppatrice Web
          </p>

          <div className="flex gap-3">
            <button
              onClick={(e) => toggleLike(selectedPost.id, e)}
              className={`p-3 brutalist-border brutalist-shadow-sm cursor-pointer transition-all ${likedPosts[selectedPost.id] ? 'bg-red-500 text-white' : 'bg-white text-black'}`}
            >
              <Heart className={`w-5 h-5 ${likedPosts[selectedPost.id] ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={(e) => handleShare(selectedPost, e)}
              className="p-3 bg-white text-black brutalist-border brutalist-shadow-sm cursor-pointer hover:bg-neutral-100"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-16 py-12 animate-in fade-in duration-200">
      {/* Blog Title Header */}
      <div className="mb-14 text-left">
        <span className="bg-black text-[#00f93f] px-3 py-1 font-mono text-xs uppercase font-bold mb-4 inline-block">
          Approfondimenti Tecnici & Pensieri Sinceri
        </span>
        <h1 className="font-sans text-5xl md:text-7xl uppercase font-black tracking-tight text-black">
          IL BLOG
        </h1>
        <div className="h-1.5 w-32 bg-[#00f93f] mt-3 brutalist-border"></div>
      </div>

      {/* Grid listing */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
        {BLOG_POSTS.map((post) => (
          <div
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="bg-white brutalist-border brutalist-shadow hover:translate-y-[-4px] hover:shadow-[14px_14px_0px_#000000] cursor-pointer p-6 flex flex-col justify-between transition-all min-h-[340px]"
          >
            <div>
              <div className="flex justify-between items-center border-b-2 border-black pb-3 mb-5">
                <span className="bg-black text-[#00f93f] px-2 py-0.5 font-mono text-[10px] uppercase font-bold tracking-wider">
                  {post.category}
                </span>
                <span className="font-mono text-[10px] text-gray-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  {post.readTime}
                </span>
              </div>

              <h3 className="font-sans text-xl md:text-2xl font-black uppercase text-black line-clamp-2 hover:text-[#006e16]" title={post.title}>
                {post.title}
              </h3>

              <p className="font-mono text-xs text-gray-700 mt-4 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-gray-200 flex justify-between items-center">
              <span className="font-mono text-xs text-gray-400">
                {post.date}
              </span>
              <span className="font-mono text-xs text-black font-extrabold flex items-center gap-1 group-hover:text-[#006e16]">
                LEGGI ARTICOLO →
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
