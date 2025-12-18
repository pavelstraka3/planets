import React from 'react';

type ButtonProps = {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary" | "error"
  disabled?: boolean
}

function Button({children, onClick, variant = "primary", disabled}: ButtonProps) {
  const getVariantClass = (variant: string) => {
    switch (variant) {
      case "primary":
        return "bg-gray-600 hover:bg-gray-800 hover:cursor-pointer border text-white";
      case "secondary":
        return "bg-secondary-500 text-white";
      case "error":
        return "bg-error-500 text-white";
    }
  };
  return (
    <button onClick={onClick} className={`px-3 py-1 rounded disabled:cursor-auto disabled:bg-gray-400 hover:disabled:bg-gray-400 ${getVariantClass(variant)}`} disabled={disabled}>{children}</button>
  );
}

export default Button;
