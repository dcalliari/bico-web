import { ModeToggle } from "@/components/mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bell, Mail, MapIcon, Search } from "lucide-react";

export function NavBar() {
    return (
        <nav className="bg-card border-b p-4 sticky top-0 z-50">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-orange-500 font-bold text-2xl">Bico</span>

                    <span className="text-blue-900 dark:text-blue-400 font-bold text-2xl">Vagas</span>
                </div>

                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Pesquise por serviço ou local..." className="pl-10 bg-muted/50 border-none" />
                </div>

                <div className="flex items-center gap-4 text-muted-foreground">
                    <Button variant="outline" size="icon"><Mail size={20} /></Button>
                    <Button variant="outline" size="icon"><MapIcon size={20} /></Button>
                    <Button variant="outline" size="icon"><Bell size={20} /></Button>

                    <ModeToggle />

                    <div className="flex items-center gap-2 border-l pl-4">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="https://github.com/shadcn.png" />
                            <AvatarFallback>DG</AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium hidden sm:inline">Daniel G.</span>
                    </div>
                </div>
            </div>
        </nav>
    )
}
