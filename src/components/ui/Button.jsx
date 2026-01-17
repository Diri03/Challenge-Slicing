const Button = ({ children, variant = "primary", size, href, ...props }) => {
  const baseStyles = "btn";

  const variants = {
    primary: "btn--primary",
    secondary: "btn--secondary",
    ghost: "btn--ghost",
  };

  const sizes = {    
    full: "btn--full",
    small: "btn--small",
  };

  if (href) {
    return (
      <a
        href={href}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]}`}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
