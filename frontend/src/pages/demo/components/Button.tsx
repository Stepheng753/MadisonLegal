import type { ButtonHTMLAttributes } from 'react';

const STYLES = {
    primary: "bg-slate-800 text-white hover:bg-slate-700 shadow-md hover:shadow-lg",
    accent: "bg-amber-600 text-white hover:bg-amber-700 shadow-md hover:shadow-lg",
    outline: "border-2 border-slate-300 text-slate-700 hover:border-slate-800 hover:text-slate-900",
    danger: "bg-red-600 text-white hover:bg-red-700",
    success: "bg-emerald-600 text-white hover:bg-emerald-700"
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: keyof typeof STYLES;
}

const Button = ({ children, variant = 'primary', className = '', type = 'button', ...props }: ButtonProps) => {
    const base = "px-6 py-2.5 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";

    return (
        <button type={type} className={`${base} ${STYLES[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};

export default Button;
