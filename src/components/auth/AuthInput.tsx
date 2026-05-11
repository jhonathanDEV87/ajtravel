import { InputHTMLAttributes } from 'react';

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

export function AuthInput({
    label,
    ...props
}: AuthInputProps) {
    return (
        <div>
            <label className="block text-sm font-medium text-navy mb-2">
                {label}
            </label>

            <input
                {...props}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-coral transition-colors"
            />
        </div>
    );
}