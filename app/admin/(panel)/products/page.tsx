import type { Metadata } from "next";
import Link from "next/link";
import { listProductsAdmin } from "@/lib/queries";
import { ar } from "@/lib/text";

export const metadata: Metadata = { title: "المنتجات", robots: { index: false } };

export default async function AdminProductsPage() {
  const products = await listProductsAdmin();
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-medium">المنتجات</h1>
        <Link href="/admin/products/new" className="inline-flex min-h-11 items-center rounded-md bg-charcoal px-4 text-sm text-ivory">
          منتج جديد
        </Link>
      </div>
      <ul className="mt-8 divide-y divide-border">
        {products.map((product) => (
          <li key={product.id} className="flex items-center justify-between gap-4 py-4">
            <div>
              <Link href={`/admin/products/${product.id}`} className="text-lg">
                {ar(product.name)}
              </Link>
              <p className="text-sm text-muted">
                {product.category ? ar(product.category.name) : "—"} · {product.published ? "منشور" : "مسودة"}
              </p>
            </div>
            <span className="font-latin text-sm text-muted">{product.slug}</span>
          </li>
        ))}
      </ul>
      {!products.length ? <p className="mt-8 text-muted">لا توجد منتجات بعد.</p> : null}
    </div>
  );
}
