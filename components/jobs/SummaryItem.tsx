// Definimos o que o componente espera receber
interface SummaryItemProps {
    label: string;
    value: number;
    isNegative?: boolean; // O '?' indica que é opcional
    className?: string;   // O '?' indica que é opcional
}

export const SummaryItem = ({ label, value, isNegative = false, className = "" }: SummaryItemProps) => {
    return (
        <div className={`flex items-center justify-between ${className}`}>
            <p className="text-black dark:text-white text-base">{label}</p>
            <span className="text-black dark:text-white text-base">
                {isNegative ? "- " : ""}R$ {value.toFixed(2)}
            </span>
        </div>
    );
};