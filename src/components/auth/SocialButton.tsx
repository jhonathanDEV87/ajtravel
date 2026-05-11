import { ReactNode } from 'react';

interface SocialButtonProps {
    icon: ReactNode;
    text: string;
}

export function SocialButton({
    icon,
    text,
}: SocialButtonProps) {
    return (
        <button
            className="w-full flex items-center justify-center gap-3 border border-slate-200 rounded-xl py-3 hover:bg-slate-50 transition-colors"
        >
            {icon}
            <span className="font-medium text-navy">
                {text}
            </span>
        </button>
    );
}