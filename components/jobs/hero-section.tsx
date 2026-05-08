import { Zap, ChevronDown, MapPin } from "lucide-react";

export function HeroSection() {
  return (
    <section className="container mx-auto px-4 mt-8">
      {/* --- CABECALHO DA LISTAGEM --- */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 mt-2">
        <div className="flex items-start gap-2">
          <Zap className="text-blue-500 fill-blue-500 mt-1" size={24} />
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors">
              Encontre Trabalho Rápido
            </h2>
            <p className="text-slate-500 dark:text-gray-400 text-sm mt-0.5 transition-colors">Serviços próximos a você</p>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4 sm:mt-0">
          <button className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-[#334155] border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#1E293B] px-3 py-2 rounded-lg transition-colors shadow-sm dark:shadow-none">
            Ordenar por <ChevronDown size={14} className="text-slate-400 dark:text-gray-500" />
          </button>
          <button className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-[#334155] border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#1E293B] px-3 py-2 rounded-lg transition-colors shadow-sm dark:shadow-none">
            <MapPin size={14} className="text-slate-400 dark:text-gray-500" /> Belém, PA <ChevronDown size={14} className="text-slate-400 dark:text-gray-500" />
          </button>
        </div>
      </div>
    </section>
  );
}
