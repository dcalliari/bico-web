import { ModeToggle } from "@/components/mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Bell, FileText, Mail, Search } from "lucide-react";

export function NavBar() {
  return (
    <nav className="glass-nav sticky top-0 z-50 px-6 py-3">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-1 shrink-0">
          <span className="font-extrabold text-2xl tracking-tight text-primary-orange">
            Bico
          </span>
          <span className="font-extrabold text-2xl tracking-tight text-on-surface">
            Vagas
          </span>
          <span className="ml-1.5 text-xs font-bold label-category text-tertiary bg-surface-high px-2 py-0.5 rounded-full">
            BELÉM PA
          </span>
        </div>

        <div className="relative flex-1 max-w-md hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
          <Input
            placeholder="Pesquise por serviço ou bairro..."
            className="pl-10 bg-surface-high border-0 text-on-surface placeholder:text-on-surface-variant focus:bg-surface-highest transition-colors duration-200 rounded-xl"
          />
        </div>

        <Link
          href="/candidaturas"
          className="hidden lg:flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-high transition-all duration-200 shrink-0"
        >
          <FileText size={16} />
          Candidaturas
        </Link>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-on-surface-variant hover:text-on-surface hover:bg-surface-high rounded-xl"
          >
            <Mail size={18} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-on-surface-variant hover:text-on-surface hover:bg-surface-high rounded-xl"
          >
            <Bell size={18} />
          </Button>
          <ModeToggle />
          <div className="w-px h-6 bg-outline-variant mx-1" />
          <div className="flex items-center gap-2 cursor-pointer group">
            <Avatar className="h-8 w-8 ring-2 ring-primary-container/40">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback className="bg-surface-high text-on-surface text-xs font-bold">
                DG
              </AvatarFallback>
            </Avatar>
            <span className="text-sm font-semibold hidden sm:inline text-on-surface group-hover:text-primary transition-colors">
              Daniel G.
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
