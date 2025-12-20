import { Zap } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#020617] py-16 text-center relative z-10">
      <div className="flex items-center justify-center gap-2 mb-6 opacity-50 grayscale hover:grayscale-0 transition-all">
        <div className="w-6 h-6 bg-primary rounded-lg flex items-center justify-center">
          <Zap className="text-primary-foreground fill-primary-foreground" size={14} />
        </div>
        <span className="text-lg font-black tracking-tight text-white">GUARANTOR</span>
      </div>
      <div className="flex justify-center gap-8 mb-8 text-sm text-slate-500">
         <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
         <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
         <Link href="#" className="hover:text-white transition-colors">Brand Guidelines</Link>
         <Link href="#" className="hover:text-white transition-colors">Support</Link>
      </div>
      <p className="text-slate-600 text-xs">
        Built in Nairobi for the World. &copy; {new Date().getFullYear()} Guarantor Inc.
      </p>
    </footer>
  );
}
