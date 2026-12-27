'use client';

import React, { useState } from 'react';
import {
  Share2,
  Copy,
  Check,
  MessageSquare,
  Mail,
  X,
  ExternalLink,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/products';
import { ShopProduct } from '@/types';
import { encodeProductShareParam } from '@/lib/shareProductCodec';

interface ShareProductButtonProps {
  title: string;
  path: string;
  description?: string;
  product?: ShopProduct;
  variant?: 'icon' | 'button' | 'compact';
  className?: string;
}

export default function ShareProductButton({
  title,
  path,
  description,
  product,
  variant = 'icon',
  className = '',
}: ShareProductButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const encoded = product ? encodeProductShareParam(product) : '';
    const suffix = encoded ? `${cleanPath.includes('?') ? '&' : '?'}p=${encoded}` : '';
    if (typeof window !== 'undefined') {
      return `${window.location.origin}${cleanPath}${suffix}`;
    }
    return `${COMPANY_INFO.website}${cleanPath}${suffix}`;
  };

  const copyToClipboard = async () => {
    const url = getShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors on restricted contexts
    }
  };

  const handleOpen = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await copyToClipboard();
    setIsOpen(true);
  };

  const handleNativeShare = async () => {
    const url = getShareUrl();
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${title} | Paper Tube Boxes`,
          text: description || `Check out ${title} from Paper Tube Boxes (papertubeboxes.in)`,
          url,
        });
      } catch {
        // user cancelled native share
      }
    }
  };

  const shareUrl = getShareUrl();
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `*${title}* — Paper Tube Boxes (papertubeboxes.in)\n${
      description ? `${description}\n` : ''
    }View Product Link: ${shareUrl}`
  )}`;
  const emailShareUrl = `mailto:?subject=${encodeURIComponent(
    `${title} - Paper Tube Boxes`
  )}&body=${encodeURIComponent(
    `Hello,\n\nCheck out this packaging box from Paper Tube Boxes:\n${title}\n${
      description || ''
    }\n\nProduct Link: ${shareUrl}`
  )}`;

  return (
    <>
      {variant === 'icon' ? (
        <button
          type="button"
          onClick={handleOpen}
          title={`Share ${title}`}
          aria-label={`Share ${title}`}
          className={`p-2 rounded-full bg-white/95 hover:bg-white shadow-sm border border-slate-200 text-slate-600 hover:text-amber-700 cursor-pointer transition-colors ${className}`}
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-600" />
          ) : (
            <Share2 className="w-4 h-4" />
          )}
        </button>
      ) : variant === 'compact' ? (
        <button
          type="button"
          onClick={handleOpen}
          title={`Share ${title}`}
          className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 cursor-pointer transition-colors ${className}`}
        >
          <Share2 className="w-3.5 h-3.5 text-amber-700" />
          <span>Share</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleOpen}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-sm cursor-pointer transition-colors ${className}`}
        >
          <Share2 className="w-4 h-4 text-amber-400" />
          <span>Share Product Link</span>
        </button>
      )}

      {isOpen && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(false);
          }}
          className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4 text-left animate-in zoom-in-95 duration-150"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[10px] font-black uppercase tracking-wider text-amber-700">
                  Share Product Link
                </div>
                <h4 className="text-base font-black text-slate-950 line-clamp-2 mt-0.5">
                  {title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 border border-slate-300 rounded-xl p-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                onFocus={(e) => e.target.select()}
                className="flex-1 bg-transparent text-xs font-mono text-slate-800 focus:outline-none px-1"
              />
              <button
                type="button"
                onClick={copyToClipboard}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0 transition-colors ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Share on WhatsApp</span>
              </a>

              <a
                href={emailShareUrl}
                className="py-2.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Share via Email</span>
              </a>
            </div>

            {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
              <button
                type="button"
                onClick={handleNativeShare}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Device Share Menu</span>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
