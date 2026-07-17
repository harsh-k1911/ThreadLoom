import Link from "next/link";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/LogoutButton";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/leads";
import { createClient } from "@/lib/supabase/server";
import { setLeadStatus } from "../actions";

type LeadWithProduct = {
  id: string;
  customer_phone: string;
  created_at: string;
  status: LeadStatus;
  product:
    | {
        name: string;
        code: number;
      }
    | {
        name: string;
        code: number;
      }[]
    | null;
};

type NormalizedLead = {
  id: string;
  customer_phone: string;
  created_at: string;
  status: LeadStatus;
  product: {
    name: string;
    code: number;
  } | null;
};

const statusLabel: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  converted: "Converted",
};

export default async function LeadsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [{ data: seller }, { data: leads, error: leadsError }] = await Promise.all([
    supabase
      .from("sellers")
      .select("business_name")
      .eq("id", user.id)
      .single(),
    supabase
      .from("leads")
      .select("id, customer_phone, created_at, status, product:products(name, code)")
      .eq("seller_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const leadsSetupError = leadsError
    ? "Could not load leads yet. Apply the latest Supabase migration and refresh."
    : null;
  const rows = ((leads ?? []) as LeadWithProduct[]).map((lead) => ({
    ...lead,
    product: Array.isArray(lead.product) ? lead.product[0] ?? null : lead.product,
  })) as NormalizedLead[];

  return (
    <div className="min-h-screen">
      <header className="border-b border-dashed border-ink/15 bg-bone">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="font-display text-2xl font-medium text-ink">Leads</h1>
            <p className="mt-0.5 text-sm text-ink-soft">
              {seller?.business_name ?? "Threadloom"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="rounded-sm border border-ink/15 bg-bone px-3 py-2 text-sm text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
            >
              Products
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {leadsSetupError ? (
          <div className="rounded-sm border border-madder/20 bg-madder/5 p-4">
            <p className="text-sm text-madder">{leadsSetupError}</p>
          </div>
        ) : rows.length === 0 ? (
          <div className="rounded-sm border border-dashed border-ink/25 bg-bone p-8 text-center">
            <p className="text-ink-soft">No leads yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {rows.map((lead) => (
              <article
                key={lead.id}
                className="rounded-sm border border-ink/10 bg-bone p-4 shadow-[0_2px_12px_rgba(43,33,26,0.06)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-ink-soft">Customer</p>
                    <p className="font-medium text-ink">{lead.customer_phone}</p>
                  </div>
                  <span className="rounded-full border border-brass/30 bg-brass/10 px-3 py-1 text-xs font-medium text-brass">
                    {statusLabel[lead.status] ?? "New"}
                  </span>
                </div>

                <hr className="my-3 border-t border-dashed border-ink/20" />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-sm text-ink-soft">
                    <p>
                      Product:{" "}
                      <span className="font-medium text-ink">
                        {lead.product?.name ?? "Unknown product"}
                      </span>
                      {lead.product ? (
                        <span className="ml-2 font-mono text-xs tracking-wider text-brass">
                          CODE #{lead.product.code}
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-1">
                      {new Date(lead.created_at).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {LEAD_STATUSES.map((status) => (
                      <form key={status} action={setLeadStatus.bind(null, lead.id, status)}>
                        <button
                          type="submit"
                          disabled={lead.status === status}
                          className={`rounded-sm px-3 py-1.5 text-xs transition-colors ${
                            lead.status === status
                              ? "border border-brass/35 bg-brass/15 text-brass"
                              : "border border-ink/15 text-ink-soft hover:border-ink/25 hover:text-ink"
                          }`}
                        >
                          {statusLabel[status]}
                        </button>
                      </form>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
