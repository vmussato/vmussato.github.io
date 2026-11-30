export default function PageIntro({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-12">
      <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h1>
      {subtitle && <p className="mt-4 max-w-2xl text-lg text-muted">{subtitle}</p>}
    </div>
  );
}
