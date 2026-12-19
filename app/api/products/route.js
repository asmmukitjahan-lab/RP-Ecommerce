import { NextResponse } from "next/server";
import products from "@/data/products.json";
import categories from "@/data/categories.json";

export const dynamic = "force-dynamic";

const delay = () => new Promise((resolve) => setTimeout(resolve, 180));

export async function GET(request) {
  await delay();

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "products";
  const limit = Number(searchParams.get("limit")) || 8;

  if (type === "categories") {
    return NextResponse.json(categories);
  }

  if (type === "product") {
    const product = products.find(
      (item) => item.id === Number(searchParams.get("id")),
    );
    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 },
      );
    }
    return NextResponse.json(product);
  }

  if (type === "flash") {
    return NextResponse.json(products.filter((product) => product.flash));
  }

  if (type === "best") {
    return NextResponse.json(
      [...products].sort((a, b) => b.sold - a.sold).slice(0, limit),
    );
  }

  if (type === "new") {
    return NextResponse.json(
      [...products]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, limit),
    );
  }

  if (type === "search") {
    const query = (searchParams.get("q") || "").toLowerCase();
    return NextResponse.json(
      products.filter((product) =>
        (product.name + product.brand + product.category)
          .toLowerCase()
          .includes(query),
      ),
    );
  }

  if (type === "category") {
    const category = searchParams.get("category");
    return NextResponse.json(
      products.filter((product) => product.category === category),
    );
  }

  return NextResponse.json(products);
}
