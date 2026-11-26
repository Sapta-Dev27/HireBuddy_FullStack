export const Card = ({
  children,
  className = "",
  hover = false,
  onClick
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm
      ${hover ? "hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md transition-all duration-200 cursor-pointer" : ""}
      ${className}`}
    >
      {children}
    </div>
  );
};