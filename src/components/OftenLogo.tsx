import logoAsset from "@/assets/often-tech-logo.png.asset.json";

export function OftenLogo({
  className = "h-9 w-auto",
  showWordmark = true,
}: { className?: string; showWordmark?: boolean }) {
  if (!showWordmark) {
    return <img src={logoAsset.url} alt="Often Tech" className={className} />;
  }
  return (
    <div className="flex items-center gap-2.5">
      <img
        src={logoAsset.url}
        alt="Often Tech logo"
        className={className}
      />
    </div>
  );
}
