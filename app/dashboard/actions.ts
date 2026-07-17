"use server";

import { type LeadStatus } from "@/lib/leads";
import { PRODUCT_SIZES, type ProductStatus } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type ProductFormState = {
  error?: string;
};

async function ensureSellerProfile(
  supabase: Awaited<ReturnType<typeof createClient>>,
  user: { id: string; user_metadata?: Record<string, unknown> | null }
) {
  const { data: seller, error: sellerError } = await supabase
    .from("sellers")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (sellerError) {
    return { error: sellerError.message } as const;
  }

  if (seller) {
    return { ok: true } as const;
  }

  const businessName =
    typeof user.user_metadata?.business_name === "string"
      ? user.user_metadata.business_name
      : "My Shop";
  const whatsappNumber =
    typeof user.user_metadata?.whatsapp_number === "string"
      ? user.user_metadata.whatsapp_number
      : "";

  const { error: insertSellerError } = await supabase.from("sellers").insert({
    id: user.id,
    business_name: businessName.trim() || "My Shop",
    whatsapp_number: whatsappNumber.trim(),
  });

  if (insertSellerError) {
    return { error: insertSellerError.message } as const;
  }

  return { ok: true } as const;
}

function parsePrice(value: FormDataEntryValue | null) {
  const parsed = Number(value?.toString().trim());
  return Number.isFinite(parsed) ? parsed : NaN;
}

function parseStock(value: FormDataEntryValue | null) {
  const parsed = Number(value?.toString().trim());
  return Number.isInteger(parsed) ? parsed : NaN;
}

function parseSizes(formData: FormData) {
  const submitted = formData
    .getAll("sizes")
    .map((size) => size.toString())
    .filter((size): size is (typeof PRODUCT_SIZES)[number] =>
      PRODUCT_SIZES.includes(size as (typeof PRODUCT_SIZES)[number])
    );

  return Array.from(new Set(submitted));
}

async function uploadPhoto(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  file: File
) {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const filePath = `${userId}/${crypto.randomUUID()}-${safeName}`;

  const { error } = await supabase.storage
    .from("product-photos")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type || undefined,
    });

  if (error) {
    return { error: error.message } as const;
  }

  return { filePath } as const;
}

export async function createProduct(
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in." };
  }

  const sellerProfile = await ensureSellerProfile(supabase, user);
  if ("error" in sellerProfile) {
    return { error: sellerProfile.error };
  }

  const name = formData.get("name")?.toString().trim();
  const price = parsePrice(formData.get("price"));
  const stock = parseStock(formData.get("stock"));
  const sizes = parseSizes(formData);
  const photo = formData.get("photo");

  if (!name) {
    return { error: "Product name is required." };
  }
  if (!Number.isFinite(price) || price < 0) {
    return { error: "Price must be a valid positive number." };
  }
  if (!Number.isInteger(stock) || stock < 0) {
    return { error: "Stock must be a valid whole number (0 or more)." };
  }
  if (sizes.length === 0) {
    return { error: "Select at least one size." };
  }

  const { data: maxCodeRow, error: maxCodeError } = await supabase
    .from("products")
    .select("code")
    .eq("seller_id", user.id)
    .order("code", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (maxCodeError) {
    return { error: maxCodeError.message };
  }

  const nextCode = (maxCodeRow?.code ?? 0) + 1;
  let photoUrl: string | null = null;

  if (photo instanceof File && photo.size > 0) {
    const upload = await uploadPhoto(supabase, user.id, photo);
    if ("error" in upload) {
      return { error: upload.error };
    }
    photoUrl = upload.filePath;
  }

  const { error: insertError } = await supabase.from("products").insert({
    seller_id: user.id,
    code: nextCode,
    name,
    price,
    sizes,
    stock,
    status: stock === 0 ? "sold_out" : "active",
    photo_url: photoUrl,
  });

  if (insertError) {
    if (photoUrl) {
      await supabase.storage.from("product-photos").remove([photoUrl]);
    }
    return { error: insertError.message };
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function updateProduct(
  productId: string,
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in." };
  }

  const { data: currentProduct, error: currentProductError } = await supabase
    .from("products")
    .select("photo_url, status")
    .eq("id", productId)
    .eq("seller_id", user.id)
    .single();

  if (currentProductError || !currentProduct) {
    return { error: "Product not found." };
  }

  const name = formData.get("name")?.toString().trim();
  const price = parsePrice(formData.get("price"));
  const stock = parseStock(formData.get("stock"));
  const sizes = parseSizes(formData);
  const photo = formData.get("photo");

  if (!name) {
    return { error: "Product name is required." };
  }
  if (!Number.isFinite(price) || price < 0) {
    return { error: "Price must be a valid positive number." };
  }
  if (!Number.isInteger(stock) || stock < 0) {
    return { error: "Stock must be a valid whole number (0 or more)." };
  }
  if (sizes.length === 0) {
    return { error: "Select at least one size." };
  }

  let photoUrl = currentProduct.photo_url;

  if (photo instanceof File && photo.size > 0) {
    const upload = await uploadPhoto(supabase, user.id, photo);
    if ("error" in upload) {
      return { error: upload.error };
    }
    photoUrl = upload.filePath;
  }

  const { error: updateError } = await supabase
    .from("products")
    .update({
      name,
      price,
      stock,
      sizes,
      status: stock === 0 ? "sold_out" : "active",
      photo_url: photoUrl,
    })
    .eq("id", productId)
    .eq("seller_id", user.id);

  if (updateError) {
    if (photoUrl && photoUrl !== currentProduct.photo_url) {
      await supabase.storage.from("product-photos").remove([photoUrl]);
    }
    return { error: updateError.message };
  }

  if (
    currentProduct.photo_url &&
    photoUrl &&
    currentProduct.photo_url !== photoUrl
  ) {
    await supabase.storage
      .from("product-photos")
      .remove([currentProduct.photo_url]);
  }

  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/products/${productId}/edit`);
  redirect("/dashboard");
}

export async function deleteProduct(productId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return;
  }

  const { data: product } = await supabase
    .from("products")
    .select("photo_url")
    .eq("id", productId)
    .eq("seller_id", user.id)
    .single();

  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", productId)
    .eq("seller_id", user.id);

  if (error) {
    return;
  }

  if (product?.photo_url) {
    await supabase.storage.from("product-photos").remove([product.photo_url]);
  }

  revalidatePath("/dashboard");
}

export async function setProductStatus(
  productId: string,
  status: ProductStatus
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return;
  }

  await supabase
    .from("products")
    .update({ status })
    .eq("id", productId)
    .eq("seller_id", user.id);

  revalidatePath("/dashboard");
}

export async function setLeadStatus(leadId: string, status: LeadStatus) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return;
  }

  await supabase
    .from("leads")
    .update({ status })
    .eq("id", leadId)
    .eq("seller_id", user.id);

  revalidatePath("/dashboard/leads");
}
