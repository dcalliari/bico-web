import { Badge } from "@/components/ui/badge";
import { ArrayCategorias } from "../data/array-de-categorias";

export function Categorias() {
    return (
        <div className="container mx-auto py-6 px-4 flex gap-2 overflow-x-auto">
            {ArrayCategorias.map((cat) => (
                <Badge key={cat} variant="secondary" className="px-4 py-1 cursor-pointer hover:bg-orange-500 hover:text-white transition-colors">
                    {cat}
                </Badge>
            ))}
        </div>
    )
}