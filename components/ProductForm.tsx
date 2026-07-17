"use client";

import { PRODUCT_SIZES } from "@/lib/products";
import { useFormState, useFormStatus } from "react-dom";
import { type ProductFormState } from "@/app/dashboard/actions";

type ProductFormValues = {
  name?: string;
  price?: number;
  stock?: number;
  sizes?: string[];
};

type ProductFormProps = {
  title: string;
  submitLabel: string;
  action: (state: ProductFormState, formData: FormData) => Promise<ProductFormState>;
  initialValues?: ProductFormValues;
  photoUrl?: string | null;
};

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-sm bg-madder px-4 py-2.5 text-sm font-medium text-bone transition-colors hover:bg-madder/90 disabled:opacity-60"
    >
      {pending ? "Saving…" : label}
    </button>
  );
}

export function ProductForm({
  title,
  submitLabel,
  action,
  initialValues,
  photoUrl,
}: ProductFormProps) {
  const [state, formAction] = useFormState(action, {});

  return (
    <section className="rounded-sm border border-ink/10 bg-bone p-6 shadow-[0_2px_12px_rgba(43,33,26,0.06)]">
      <h2 className="font-display text-2xl font-medium text-ink">{title}</h2>
      <hr className="my-5 border-t border-dashed border-ink/20" />

      <form action={formAction} className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brass"
          >
            Product name
          </label>
          <input
            id="name"
            name="name"
            required
            defaultValue={initialValues?.name ?? ""}
            className="w-full rounded-sm border border-ink/15 bg-muslin px-3 py-2.5 text-ink transition-colors placeholder:text-ink-soft/50 focus:border-madder focus:outline-none focus:ring-1 focus:ring-madder/30"
            placeholder="e.g. Floral Kurti"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="price"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brass"
            >
              Price
            </label>
            <input
              id="price"
              name="price"
              required
              type="number"
              min="0"
              step="0.01"
              defaultValue={initialValues?.price ?? ""}
              className="w-full rounded-sm border border-ink/15 bg-muslin px-3 py-2.5 text-ink transition-colors placeholder:text-ink-soft/50 focus:border-madder focus:outline-none focus:ring-1 focus:ring-madder/30"
              placeholder="999"
            />
          </div>

          <div>
            <label
              htmlFor="stock"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brass"
            >
              Stock
            </label>
            <input
              id="stock"
              name="stock"
              required
              type="number"
              min="0"
              step="1"
              defaultValue={initialValues?.stock ?? 0}
              className="w-full rounded-sm border border-ink/15 bg-muslin px-3 py-2.5 text-ink transition-colors placeholder:text-ink-soft/50 focus:border-madder focus:outline-none focus:ring-1 focus:ring-madder/30"
            />
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 text-xs font-medium uppercase tracking-wider text-brass">
            Sizes
          </legend>
          <div className="flex flex-wrap gap-2">
            {PRODUCT_SIZES.map((size) => (
              <label
                key={size}
                className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-ink/20 bg-muslin px-3 py-1.5 text-sm text-ink"
              >
                <input
                  type="checkbox"
                  name="sizes"
                  value={size}
                  defaultChecked={initialValues?.sizes?.includes(size)}
                  className="accent-madder"
                />
                {size}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="photo"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brass"
          >
            Photo
          </label>
          <input
            id="photo"
            name="photo"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="block w-full rounded-sm border border-ink/15 bg-muslin px-3 py-2 text-sm text-ink file:mr-3 file:rounded-sm file:border-0 file:bg-madder file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-bone hover:file:bg-madder/90"
          />
          {photoUrl ? (
            <img
              src={photoUrl}
              alt="Current product photo"
              className="mt-3 h-24 w-24 rounded-sm border border-ink/15 object-cover"
            />
          ) : null}
        </div>

        {state.error ? (
          <p className="rounded-sm border border-madder/20 bg-madder/5 px-3 py-2 text-sm text-madder">
            {state.error}
          </p>
        ) : null}

        <SubmitButton label={submitLabel} />
      </form>
    </section>
  );
}
