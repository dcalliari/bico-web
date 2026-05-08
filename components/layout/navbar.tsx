import { ModeToggle } from "@/components/mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Bell, FileText, Mail, Search, Map as MapIcon, ChevronDown } from "lucide-react";

export function NavBar() {
  return (
    <nav className="p-4 sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800/50 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md transition-colors duration-300">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 shrink-0 group">
          <span className="text-orange-500 font-bold text-xl md:text-2xl tracking-tight transition-colors group-hover:text-orange-600">Bico</span>
          <span className="text-blue-600 dark:text-blue-500 font-bold text-xl md:text-2xl tracking-tight transition-colors group-hover:text-blue-700 dark:group-hover:text-blue-400">Vagas</span>
          <span className="ml-1.5 text-xs font-bold label-category text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 px-2 py-0.5 rounded-full hidden md:inline-block">
            BELÉM PA
          </span>
        </Link>

        {/* Search Bar */}
        <div className="relative w-full max-w-xl mx-auto hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-gray-400" />
          <Input 
            placeholder="Pesquise por serviço ou bairro..." 
            className="pl-11 py-5 bg-slate-100 dark:bg-[#1E293B] border-transparent text-slate-900 dark:text-gray-200 placeholder:text-slate-500 dark:placeholder:text-gray-400 rounded-full focus-visible:ring-1 focus-visible:ring-orange-500/50 shadow-inner shadow-black/5 dark:shadow-black/10 transition-colors" 
          />
        </div>

        {/* Candidaturas Link */}
        <Link
          href="/candidaturas"
          className="hidden lg:flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B] transition-colors duration-200 shrink-0"
        >
          <FileText size={16} />
          Candidaturas
        </Link>

        {/* Right Menu */}
        <div className="flex items-center gap-2 text-slate-500 dark:text-gray-400 shrink-0">
          <Button variant="ghost" size="icon" className="hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B] rounded-full hidden sm:flex transition-colors"><Mail size={18} /></Button>
          <Button variant="ghost" size="icon" className="hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B] rounded-full hidden sm:flex transition-colors"><MapIcon size={18} /></Button>
          <Button variant="ghost" size="icon" className="hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B] rounded-full relative hidden sm:flex transition-colors">
            <Bell size={18} />
            <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
          </Button>
          
          <div className="hidden sm:flex items-center justify-center">
            <ModeToggle />
          </div>

          <div className="flex items-center gap-2 ml-2 sm:ml-4 bg-slate-100 dark:bg-[#1E293B] pl-1.5 pr-3 py-1.5 rounded-full cursor-pointer hover:bg-slate-200 dark:hover:bg-[#1E293B]/80 transition-colors border border-slate-200 dark:border-slate-700/50 shadow-sm shadow-black/5 dark:shadow-black/20 group">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="bg-slate-200 dark:bg-[#0F172A] text-[10px] font-bold text-slate-600 dark:text-gray-300">DG</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium text-slate-700 dark:text-gray-200 hidden sm:block group-hover:text-slate-900 dark:group-hover:text-white transition-colors">Daniel G.</span>
            <ChevronDown size={14} className="text-slate-400 dark:text-gray-400 ml-0.5 hidden sm:block" />
          </div>
        </div>
      </div>
    </nav>
  );
}
