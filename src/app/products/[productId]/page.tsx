import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/product/e-commerce-product-detail";
import { productsService } from "@/services/ProductsService";

type ProductDetailsProps = {
  params: Promise<{
    productId: string;
  }>;
};

export async function generateMetadata({
  params,
}: ProductDetailsProps): Promise<Metadata> {
  const { productId } = await params;
  const product = await productsService.getProductDetails(productId);

  if (!product) {
    return { title: "Product Not Found | TechMart" };
  }

  return {
    title: `${product.title} | TechMart`,
    description: product.description?.slice(0, 160),
  };
}

export default async function ProductDetails({ params }: ProductDetailsProps) {
  const { productId } = await params;

  const product = await productsService.getProductDetails(productId);

  if (!product) {
    notFound();
  }

  const relatedProducts = product.category?._id
    ? await productsService.getRelatedProducts(
        product.category._id,
        product._id || product.id,
        4,
      )
    : [];

  return <ProductDetail product={product} relatedProducts={relatedProducts} />;
}
