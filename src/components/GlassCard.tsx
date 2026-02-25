import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export function GlassCard({ children, className, ...props }: GlassCardProps) {
    return (
        <div
            className={cn(
                "bg-brand-glass backdrop-blur-md rounded-2xl border border-white/10 shadow-lg p-5",
                "transition-all duration-300 hover:shadow-brand-accent/20 hover:border-white/20",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
