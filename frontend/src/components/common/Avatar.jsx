export default function Avatar({
  name = "User",
  image,
  size = "md",
  className = "",
}) {
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
    xl: "h-16 w-16 text-xl",
  };

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return image ? (
    <img
      src={image}
      alt={name}
      className={`${sizes[size]} rounded-full object-cover ${className}`}
    />
  ) : (
    <div className={`flex shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 ${sizes[size]} ${className}`}>
      {initials}
    </div>
  );
}
