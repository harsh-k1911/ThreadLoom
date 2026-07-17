import { createAdminClient } from "@/lib/supabase/admin";
import { NextResponse } from "next/server";

type LogLeadRequestBody = {
  whatsapp_number?: unknown;
  customer_phone?: unknown;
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

  let body: LogLeadRequestBody;
  try {
    body = (await request.json()) as LogLeadRequestBody;
  } catch {
    return badRequest("Invalid JSON body.");
  }

  const whatsappNumber = body.whatsapp_number?.toString().trim();
  const customerPhone = body.customer_phone?.toString().trim();
  const code = Number(body.code);

  if (!whatsappNumber) {
    return badRequest("whatsapp_number is required.");
  }

  if (!customerPhone) {
    return badRequest("customer_phone is required.");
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
    .select("id")
    .eq("seller_id", seller.id)
    .eq("code", code)
    .maybeSingle();

  if (productError) {
    return NextResponse.json({ error: productError.message }, { status: 500 });
  }

  if (!product) {
    return NextResponse.json({ found: false });
  }

  const { error: insertError } = await supabase.from("leads").insert({
    seller_id: seller.id,
    product_id: product.id,
    customer_phone: customerPhone,
  });

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ logged: true });
}
