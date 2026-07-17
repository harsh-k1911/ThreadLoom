import { createAdminClient } from "@/lib/supabase/admin";
import { NextResponse } from "next/server";

type LookupRequestBody = {
  whatsapp_number?: unknown;
  code?: unknown;
};

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

function isAuthorized(request: Request) {
  const expected = process.env.BOT_SHARED_SECRET;
  const received = request.headers.get("x-api-key");
  return Boolean(expected && received && received === expected);
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return unauthorized();
  }

  let body: LookupRequestBody;
  try {
    body = (await request.json()) as LookupRequestBody;
  } catch {
    return badRequest("Invalid JSON body.");
  }

  const whatsappNumber = body.whatsapp_number?.toString().trim();
  const code = Number(body.code);

  if (!whatsappNumber) {
    return badRequest("whatsapp_number is required.");
  }

  if (!Number.isInteger(code) || code <= 0) {
    return badRequest("code must be a positive integer.");
  }

  const supabase = createAdminClient();

  const { data: seller, error: sellerError } = await supabase
    .from("sellers")
    .select("id")
    .eq("whatsapp_number", whatsappNumber)
    .maybeSingle();

  if (sellerError) {
    return NextResponse.json({ error: sellerError.message }, { status: 500 });
  }

  if (!seller) {
    return NextResponse.json({ found: false });
  }

  const { data: product, error: productError } = await supabase
    .from("products")
    .select("name, price, sizes, stock")
    .eq("seller_id", seller.id)
    .eq("code", code)
    .maybeSingle();

  if (productError) {
    return NextResponse.json({ error: productError.message }, { status: 500 });
  }

  if (!product) {
    return NextResponse.json({ found: false });
  }

  return NextResponse.json({
    found: true,
    name: product.name,
    price: Number(product.price),
    sizes: product.sizes,
    stock: product.stock,
  });
}
