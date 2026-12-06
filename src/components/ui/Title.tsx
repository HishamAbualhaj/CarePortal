
interface titleProps {
  title: string;
  subtitle: string;
}
function Title({ title, subtitle }: titleProps) {
  return (
    <>
      <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-wide text-blue-400">{title}</div>
      {subtitle && <h2 className="mt-3 text-[clamp(28px,3.2vw,42px)] leading-[1.2] font-medium tracking-[-0.045em] text-blue-900">{subtitle}</h2>}
    </>
  );
}

export default Title;
