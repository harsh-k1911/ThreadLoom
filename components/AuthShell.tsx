import Link from "next/link";

type AuthShellProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer: React.ReactNode;
};

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <header className="mb-8 text-center">
          <Link href="/" className="inline-block">
            <h1 className="font-display text-4xl font-medium tracking-tight text-ink">
              Threadloom
            </h1>
          </Link>
          <p className="mt-2 text-sm text-ink-soft">
            Your product catalog, woven for WhatsApp
          </p>
        </header>

        <div className="rounded-sm border border-ink/10 bg-bone px-8 py-10 shadow-[0_2px_12px_rgba(43,33,26,0.06)]">
          <h2 className="font-display text-2xl font-medium text-ink">{title}</h2>
          {subtitle ? (
            <p className="mt-1 text-sm text-ink-soft">{subtitle}</p>
          ) : null}

          <hr className="my-6 border-t border-dashed border-ink/20" />

          {children}
        </div>

        <footer className="mt-6 text-center text-sm text-ink-soft">{footer}</footer>
      </div>
    </div>
  );
}
