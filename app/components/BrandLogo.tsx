import Image from "next/image";

// Логотип бренда в рамке фиксированного размера.
// Логотип вписывается в рамку с сохранением пропорций (object-contain), поэтому
// широкие и узкие логотипы занимают одинаковое по размеру место.
// Если файла логотипа нет - показывается название текстом.
export default function BrandLogo({
  name,
  logo,
  className = "h-16 w-[200px]",
  align = "left",
  fallbackClassName = "text-2xl font-bold text-blue-900 leading-tight",
}: {
  name: string;
  logo?: string;
  className?: string;
  align?: "left" | "center";
  fallbackClassName?: string;
}) {
  return (
    <div className={`relative flex items-center ${align === "center" ? "justify-center" : ""} ${className}`}>
      {logo ? (
        <Image
          fill
          sizes="200px"
          unoptimized={logo.endsWith(".svg")}
          src={logo}
          alt={name}
          className={`object-contain ${align === "center" ? "object-center" : "object-left"}`}
        />
      ) : (
        <span className={fallbackClassName}>{name}</span>
      )}
    </div>
  );
}
