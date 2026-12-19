export function ReflexLogo({ size = 28 }: { size?: number }) {
  return (
    <img
      src="/assets/reflex-logo.png"
      alt="Reflex logo"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        objectFit: "cover",
        display: "block",
      }}
    />
  );
}
