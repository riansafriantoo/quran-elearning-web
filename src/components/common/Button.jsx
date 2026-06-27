export default function Button({
  children,
  variant = "primary",
  type = "button",
  disabled = false,
  onClick,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
