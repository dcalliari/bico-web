import { Button } from "@/components/ui/button";
import { ChevronRight, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="bg-surface-low">
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={16} className="text-primary-orange" />
            <span className="label-category text-on-surface-variant tracking-widest">
              OPORTUNIDADES EM BELEM DO PARA
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-on-surface mb-4">
            Encontre seu <span className="italic text-primary-orange">Bico Perfeito</span>
          </h1>
          <p
            className="text-on-surface-variant text-lg leading-relaxed mb-8"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Conectando os melhores talentos de Belem a oportunidades imediatas.
            Ganhe dinheiro extra com o que voce faz de melhor.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              className="gradient-amazon-sun text-white font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity text-sm border-0"
              style={{ color: "#552100" }}
            >
              Explorar Vagas
              <ChevronRight className="ml-1" size={16} />
            </Button>
            <Button
              variant="outline"
              className="border-outline-variant text-on-surface hover:bg-surface-high rounded-xl px-8 py-3 text-sm"
            >
              Publicar um Bico
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
