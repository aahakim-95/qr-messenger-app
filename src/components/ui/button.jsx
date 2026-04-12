export function Button({ children, className="", variant="default", ...props }) {
  const styles =
    variant === "outline"
      ? "border rounded-xl px-3 py-2"
      : variant === "ghost"
      ? "px-3 py-2 hover:bg-gray-100 rounded-xl"
      : "bg-black text-white rounded-xl px-3 py-2";
  return (
    <button className={`${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}
