import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ProductForm } from "@/components/ProductForm";
import { createClient } from "@/lib/supabase/server";
import { updateProduct } from "@/app/dashboard/actions";

type EditProductPageProps = {
  params: {
    id: string;
  };
};

export default async function EditProductPage({ params }: EditProductPageProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: product } = await supabase
    .from("products")
    .select("id, name, price, stock, sizes, photo_url")
    .eq("id", params.id)
    .eq("seller_id", user.id)
    .single();

  if (!product) {
    notFound();
  }

  const photoUrl = !product.photo_url
    ? null
    : /^https?:\/\//i.test(product.photo_url)
      ? product.photo_url
      : supabase.storage.from("product-photos").getPublicUrl(product.photo_url).data.publicUrl;

  const boundAction = updateProduct.bind(null, product.id);

  return (
    <div className="min-h-screen">
      <header className="border-b border-dashed border-ink/15 bg-bone">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="font-display text-2xl font-medium text-ink">Edit product</h1>
            <p className="mt-0.5 text-sm text-ink-soft">Update details and stock.</p>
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
        <ProductForm
          title={`Edit #${product.id.slice(0, 8)}`}
          submitLabel="Save changes"
          action={boundAction}
          initialValues={{
            name: product.name,
            price: product.price,
            stock: product.stock,
            sizes: product.sizes,
          }}
          photoUrl={photoUrl}
        />
      </main>
    </div>
  );
}
