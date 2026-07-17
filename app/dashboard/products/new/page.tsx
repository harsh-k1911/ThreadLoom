import Link from "next/link";
import { redirect } from "next/navigation";
import { ProductForm } from "@/components/ProductForm";
import { createProduct } from "@/app/dashboard/actions";
import { createClient } from "@/lib/supabase/server";

export default async function NewProductPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-dashed border-ink/15 bg-bone">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="font-display text-2xl font-medium text-ink">New product</h1>
            <p className="mt-0.5 text-sm text-ink-soft">Add an item to your catalog.</p>
          </div>
          <Link
            href="/dashboard"
            className="rounded-sm border border-ink/15 bg-bone px-3 py-2 text-sm text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
          >
            Back to dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        <ProductForm title="Create product" submitLabel="Save product" action={createProduct} />
      </main>
    </div>
  );
}
