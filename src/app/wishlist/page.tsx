import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { wishlistService } from "@/services/WishlistService";
import InnerWishlist from "./InnerWishlist";

export const metadata = {
  title: "Wishlist | TechMart",
  description: "View and manage your saved TechMart favorites.",
};

export default async function Wishlist() {
  const session = await getServerSession(authOptions);
  const response = await wishlistService.getUserWishlist(session?.user?.token);

  return <InnerWishlist initialItems={response?.data ?? []} />;
}
