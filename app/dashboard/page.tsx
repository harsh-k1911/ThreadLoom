import { LogoutButton } from "@/components/LogoutButton";
import { deleteProduct, setProductStatus } from "@/app/dashboard/actions";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";

type DashboardProduct = {
  id: string;
  code: number;
  name: string;
  price: number;
  sizes: string[];
  stock: number;
  status: "active" | "sold_out";
  photo_url: string | null;
};

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [{ data: seller }, { data: products, error: productsError }] = await Promise.all([
    supabase
      .from("sellers")
      .select("business_name, whatsapp_number")
      .eq("id", user.id)
      .single(),
    supabase
      .from("products")
      .select("id, code, name, price, sizes, stock, status, photo_url")
      .eq("seller_id", user.id)
      .order("code", { ascending: false }),
  ]);

  const productsSetupError = productsError
    ? "Could not load products yet. Apply the latest Supabase migration and refresh."
    : null;

  const getDisplayPhotoUrl = (value: string | null) => {
    if (!value) return null;
    if (/^https?:\/\//i.test(value)) return value;
    return supabase.storage.from("product-photos").getPublicUrl(value).data.publicUrl;
  };

  const normalizedProducts = ((products ?? []) as DashboardProduct[]).map(
    (product) => ({
    ...product,
    photoUrl: getDisplayPhotoUrl(product.photo_url),
    })
  );

  return (
    <div className="min-h-screen">
      <header className="border-b border-dashed border-ink/15 bg-bone">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="font-display text-2xl font-medium text-ink">
              Threadloom
            </h1>
            {seller ? (
              <p className="mt-0.5 text-sm text-ink-soft">
                {seller.business_name}
              </p>
            ) : null}
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/leads"
              className="rounded-sm border border-ink/15 bg-bone px-3 py-2 text-sm text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
            >
              Leads
            </Link>
            <Link
              href="/dashboard/products/new"
              className="rounded-sm bg-madder px-4 py-2 text-sm font-medium text-bone transition-colors hover:bg-madder/90"
            >
              + Add product
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <section>
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="font-display text-xl font-medium text-ink">Products</h2>
              <p className="mt-1 text-sm text-ink-soft">
                Tagged cards for your WhatsApp catalog.
              </p>
            </div>
            <p className="text-sm text-ink-soft">{normalizedProducts.length} total</p>
          </div>

          {productsSetupError ? (
            <div className="rounded-sm border border-madder/20 bg-madder/5 p-4">
              <p className="text-sm text-madder">{productsSetupError}</p>
            </div>
          ) : normalizedProducts.length === 0 ? (
            <div className="rounded-sm border border-dashed border-ink/25 bg-bone p-8 text-center">
              <p className="text-ink-soft">No products yet.</p>
              <Link
                href="/dashboard/products/new"
                className="mt-4 inline-block rounded-sm bg-madder px-4 py-2 text-sm font-medium text-bone transition-colors hover:bg-madder/90"
              >
                Add your first product
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {normalizedProducts.map((product) => {
                const nextStatus =
                  product.status === "sold_out" ? "active" : "sold_out";
                const toggleLabel =
                  product.status === "sold_out"
                    ? "Mark active"
                    : "Mark sold out";

                return (
                  <article
                    key={product.id}
                    className="relative overflow-hidden rounded-sm border border-ink/15 bg-bone p-4 shadow-[0_2px_12px_rgba(43,33,26,0.06)]"
                  >
                    <span className="pointer-events-none absolute right-5 top-4 h-4 w-4 rounded-full border border-ink/20 bg-muslin" />
                    <span className="pointer-events-none absolute right-[22px] top-[18px] h-8 w-px rotate-[24deg] bg-ink/25" />

                    {product.photoUrl ? (
                      <img
                        src={product.photoUrl}
                        alt={product.name}
                        className="mb-3 h-40 w-full rounded-sm border border-ink/10 object-cover"
                      />
                    ) : null}

                    <div className="mb-2 flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-medium text-ink">
                        {product.name}
                      </h3>
                      <span className="font-mono text-xs tracking-wider text-brass">
                        CODE #{product.code}
                      </span>
                    </div>

                    <p className="text-lg font-semibold text-madder">
                      ₹{Number(product.price).toFixed(2)}
                    </p>

                    <hr className="my-3 border-t border-dashed border-ink/20" />

                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map((size) => (
                        <span
                          key={size}
                          className="rounded-sm border border-brass/30 bg-brass/10 px-2 py-0.5 text-xs text-brass"
                        >
                          {size}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <p className="text-sm text-ink-soft">Stock: {product.stock}</p>
                      <span
                        className={`rounded-sm px-2 py-0.5 text-xs ${
                          product.status === "sold_out"
                            ? "bg-madder/10 text-madder"
                            : "bg-bottle/10 text-bottle"
                        }`}
                      >
                        {product.status === "sold_out" ? "Sold out" : "In stock"}
                      </span>
                    </div>

                    <hr className="my-3 border-t border-dashed border-ink/20" />

                    <div className="flex flex-wrap items-center gap-2">
                      <form action={setProductStatus.bind(null, product.id, nextStatus)}>
                        <button
                          type="submit"
                          className="rounded-sm border border-ink/15 px-3 py-1.5 text-xs text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
                        >
                          {toggleLabel}
                        </button>
                      </form>

                      <Link
                        href={`/dashboard/products/${product.id}/edit`}
                        className="rounded-sm border border-ink/15 px-3 py-1.5 text-xs text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
                      >
                        Edit
                      </Link>

                      <form action={deleteProduct.bind(null, product.id)}>
                        <button
                          type="submit"
                          className="rounded-sm border border-madder/25 px-3 py-1.5 text-xs text-madder transition-colors hover:bg-madder/5"
                        >
                          Delete
                        </button>
                      </form>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
