
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-2xl font-bold transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none uppercase tracking-widest text-[10px]";
  
  const variants = {
    primary: "bg-[#85C83E] text-white shadow-lg hover:bg-[#659F2D] hover:shadow-[#85C83E]/20 shadow-xl",
    secondary: "bg-white text-[#85C83E] shadow-md border border-gray-100 hover:bg-[#F0F9E6]",
    outline: "border-2 border-[#85C83E] text-[#85C83E] hover:bg-[#85C83E] hover:text-white",
    ghost: "text-gray-500 hover:text-[#85C83E] hover:bg-[#F0F9E6]",
  };

  const sizes = {
    sm: "px-4 py-2",
    md: "px-6 py-3",
    lg: "px-8 py-4 text-xs",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
      {icon && <span className="ml-2">{icon}</span>}
    </button>
  );
};
