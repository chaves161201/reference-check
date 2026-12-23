const COLORS = ["#820ad1", "#ea1d2c", "#3c64f4", "#00a868", "#1a1a2e", "#f71963", "#0086ff", "#be0380", "#2b5cff", "#018762"];

/** Logo da empresa: imagem quando existe, senão as iniciais sobre uma cor estável. */
export function CompanyLogo({ name, url, size = 48 }: { name: string; url?: string | null; size?: number }) {
  const radius = Math.round(size / 4.2);
  if (url) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt="" width={size} height={size} referrerPolicy="no-referrer" className="shrink-0 bg-white object-cover" style={{ width: size, height: size, borderRadius: radius }} />;
  }
  const hash = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  return (
    <div className="grid shrink-0 place-items-center font-semibold text-white" style={{ width: size, height: size, borderRadius: radius, fontSize: Math.round(size / 3.4), background: COLORS[hash % COLORS.length] }}>
      {name.slice(0, 2).toLowerCase()}
    </div>
  );
}
