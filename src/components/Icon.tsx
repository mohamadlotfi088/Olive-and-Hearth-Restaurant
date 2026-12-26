type IconProps = {
  /** نام فایل داخل public/icons. بدون پسوند ("user") یا با پسوند ("arrow-down.svg") */
  name: string;
  size?: number;
  className?: string;
};

// پسوند پیش‌فرض وقتی نام بدون پسوند است. بعد از Export مجدد به SVG این را "svg" کنید.
const DEFAULT_EXT = "png";

// رنگ آیکن از رنگ متن (text-*) گرفته می‌شود. فقط کانال آلفا (شفافیت) تصویر مهم است.
export default function Icon({ name, size = 24, className = "" }: IconProps) {
  const file = name.includes(".") ? name : `${name}.${DEFAULT_EXT}`;
  const url = `url(/icons/${file})`;
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        width: size,
        height: size,
        WebkitMaskImage: url,
        maskImage: url,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}
