import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Home, BookOpen } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="max-w-md mx-auto py-16 sm:py-20 px-4 text-center">
      <div className="bg-[#131D35] rounded-3xl border border-slate-800 p-8 shadow-2xl">
        <div className="w-16 h-16 rounded-3xl bg-amber-950/60 border border-amber-800/80 text-[#FBE156] flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-black text-white tracking-tight">404</h1>
        <h2 className="text-base font-bold text-slate-200 mt-2">Halaman Tidak Ditemukan</h2>
        <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
          Tautan yang Anda tuju tidak tersedia atau telah dipindahkan dalam kurikulum sistem.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FBE156] text-[#0A1124] font-black text-xs shadow-sm hover:bg-yellow-400 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Ke Beranda</span>
          </Link>
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 bg-[#0D152A] text-slate-200 font-bold text-xs hover:bg-slate-800 transition-colors"
          >
            <BookOpen className="w-4 h-4 text-sky-400" />
            <span>Katalog Modul</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
