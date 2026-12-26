type IconProps = {
  name: string;
  size?: number;
  className?: string;
};

const DEFAULT_EXT = "png";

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
