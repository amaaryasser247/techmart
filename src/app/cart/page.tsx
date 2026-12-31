import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { cartService } from "@/services/CartService";
import InnerCart from "./InnerCart";

export default async function Cart() {
  const session = await getServerSession(authOptions);
  const response = await cartService.getUserCart(session?.user?.token);

  return <InnerCart response={response} />;
}
