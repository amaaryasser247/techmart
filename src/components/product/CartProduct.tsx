import { formatPrice } from "@/lib/utils";
import { Button } from "../ui/button";
import { Loader2, Minus, Plus, Trash2 } from "lucide-react";
import { AspectRatio } from "../ui/aspect-ratio";
import Link from "next/link";
import { CartProduct as CartProductI } from "@/interfaces/CartResponse";
import { useState } from "react";


type CartProductProps = {
item : CartProductI
removeItem : (productId: string) => Promise<void>
updateProductCount : (productId: string , count : number) => Promise<void>
}

export default function CartProduct({item , removeItem , updateProductCount}: CartProductProps) {

  const [isDeleting , setIsDeleting] = useState(false)
  const [isIncreasing , setIsIncreasing] = useState(false)
  const [isDecreasing , setIsDecreasing] = useState(false)

  async function handleRemoveItem(){
      setIsDeleting(true)
    
      await removeItem(item.product._id)
    
      setIsDeleting(false)
    
  }

  async function handleUpdateProductCount(count : number){
    if(count > item.count){
      setIsIncreasing(true)
    }else{
      setIsDecreasing(true)
    }
    await updateProductCount(item.product._id , count)
    setIsIncreasing(false)
    setIsDecreasing(false)
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#e2e5dc] bg-white p-4 shadow-[0_6px_22px_-16px_rgba(29,44,38,0.16)] transition-colors hover:border-[#cdd7c1] dark:border-[#2a3a32] dark:bg-[#192420] dark:hover:border-[#3d5a46] sm:flex-row sm:p-5">
      <div className="w-24 shrink-0 sm:w-28">
        <AspectRatio
          ratio={1}
          className="overflow-hidden rounded-xl border border-[#e9ece4] bg-[#f3f6ee] dark:border-[#2a3a32] dark:bg-[#22302a]"
        >
          <img
            src={item.product.imageCover}
            alt={item.product.title}
            className="size-full object-cover"
          />
        </AspectRatio>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4">
        <div>
          <Link
            href={"/products/" + (item.product._id || item.product.id)}
            className="line-clamp-2 text-base font-semibold tracking-tight text-[#192321] transition-colors hover:text-[#577941] dark:text-[#eef2ea] dark:hover:text-[#d0ed98]"
          >
            {item.product.title}
          </Link>
        </div>

        <div className="inline-flex w-fit items-center gap-1 rounded-full border border-[#d9dfd3] bg-[#fafaf8] p-1 dark:border-[#2a3a32] dark:bg-[#111916]">
          <Button
            disabled={item.count == 1 || isDecreasing}
            variant="ghost"
            size="icon"
            aria-label="Decrease quantity"
            className="size-8 rounded-full text-[#1d2c26] hover:bg-[#edf2e5] disabled:opacity-40 dark:text-[#eef2ea] dark:hover:bg-[#24352d]"
            onClick={() => handleUpdateProductCount(item.count - 1)}
          >
            {isDecreasing ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Minus className="size-3.5" />
            )}
          </Button>
          <span className="w-8 text-center text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
            {item.count}
          </span>
          <Button
            disabled={item.count == item.product.quantity || isIncreasing}
            variant="ghost"
            size="icon"
            aria-label="Increase quantity"
            className="size-8 rounded-full text-[#1d2c26] hover:bg-[#edf2e5] disabled:opacity-40 dark:text-[#eef2ea] dark:hover:bg-[#24352d]"
            onClick={() => handleUpdateProductCount(item.count + 1)}
          >
            {isIncreasing ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Plus className="size-3.5" />
            )}
          </Button>
        </div>
      </div>

      <div className="flex flex-row items-center justify-between gap-3 border-t border-[#e9ece4] pt-3 dark:border-[#2a3a32] sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
        <div className="text-left sm:text-right">
          <p className="text-lg font-bold tracking-tight text-[#1d2c26] dark:text-[#d0ed98]">
            {formatPrice(item.price * item.count)}
          </p>
          <p className="text-xs text-[#74796f] dark:text-[#98a69a]">
            {formatPrice(item.price)} each
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="rounded-full px-3 text-xs font-medium text-[#74796f] transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-[#a5b2a6] dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
          onClick={handleRemoveItem}
        >
          {isDeleting ? (
            <Loader2 className="mr-1.5 size-3.5 animate-spin" />
          ) : (
            <Trash2 className="mr-1.5 size-3.5" />
          )}
          Remove
        </Button>
      </div>
    </div>
  );
}
