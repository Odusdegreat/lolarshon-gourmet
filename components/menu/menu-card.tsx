"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Photo } from "@/components/shared/photo";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { useCart } from "@/components/cart/cart-provider";
import { formatPrice } from "@/lib/format";
import { buildEnquiryMessage } from "@/lib/whatsapp";
import type { MenuItem } from "@/types";

export function MenuCard({ item }: { item: MenuItem }) {
  const { add, setOpen } = useCart();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [quantity, setQuantity] = useState(1);
  const [detailsOpen, setDetailsOpen] = useState(false);

  function handleAdd() {
    add(item, quantity);
    toast.success(`${quantity} × ${item.name} added`, { action: { label: "View order", onClick: () => setOpen(true) } });
    setQuantity(1);
  }

  const photo = (
    <Photo
      src={item.image}
      alt={item.name}
      aspect="aspect-[4/3]"
      className="rounded-none"
      imgClassName={`${item.image.endsWith(".cutout.png") ? "object-contain" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.04]`}
      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      quality={90}
    />
  );
  const itemSlug = item.id
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const itemAnchor = `menu-${itemSlug}`;
  const categoryParams = new URLSearchParams({ category: item.category });
  const searchQuery = searchParams.get("q");
  if (searchQuery) categoryParams.set("q", searchQuery);
  const categoryHref = `/menu/${item.section}?${categoryParams.toString()}`;
  const itemHref = `${categoryHref}&item=${encodeURIComponent(itemSlug)}`;
  const isItemSelectedInUrl = searchParams.get("item") === itemSlug;
  const isDetailsOpen = detailsOpen || isItemSelectedInUrl;

  function handleDetailsOpenChange(open: boolean) {
    if (open) {
      setDetailsOpen(true);
      router.replace(itemHref, { scroll: false });
    } else {
      setDetailsOpen(false);
      if (isItemSelectedInUrl) router.replace(categoryHref, { scroll: false });
    }
  }

  function openCardDetails(event: React.MouseEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("a, button, input, select, textarea")) return;
    handleDetailsOpenChange(true);
  }

  return (
    <Dialog open={isDetailsOpen} onOpenChange={handleDetailsOpenChange}>
      <article id={itemAnchor} onClick={openCardDetails} className="group scroll-mt-28 flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow duration-300 hover:shadow-md">
        <div className="overflow-hidden">
          {item.image ? (
            <DialogTrigger asChild>
              <button type="button" aria-label={`View full image of ${item.name}`} className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-ring">
                {photo}
              </button>
            </DialogTrigger>
          ) : photo}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg leading-snug font-semibold">
              <DialogTrigger asChild>
                <button type="button" className="cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  {item.name}{item.ingredients ? ` - ${item.ingredients}` : ""}
                </button>
              </DialogTrigger>
            </h3>
            <p className="shrink-0 font-medium text-brand tabular-nums">{formatPrice(item.price)}</p>
          </div>
          <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          {item.orderable ? (
            <div className="mt-1 flex min-w-0 items-center gap-2">
              <div className="inline-flex items-center rounded-md border" role="group" aria-label={`Quantity for ${item.name}`}>
                <Button variant="ghost" size="icon-sm" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label={`Decrease quantity of ${item.name}`} disabled={quantity <= 1}>
                  <Minus />
                </Button>
                <span className="w-6 text-center text-sm font-medium tabular-nums" aria-live="polite">
                  {quantity}
                </span>
                <Button variant="ghost" size="icon-sm" onClick={() => setQuantity((q) => Math.min(20, q + 1))} aria-label={`Increase quantity of ${item.name}`} disabled={quantity >= 20}>
                  <Plus />
                </Button>
              </div>
              <Button size="sm" className="min-w-0 flex-1 px-2 text-xs sm:px-3 sm:text-sm" onClick={handleAdd} aria-label={`Add ${item.name} to your order`}>
                <ShoppingBag />
                <span className="min-[1200px]:hidden">Add</span>
                <span className="hidden min-[1200px]:inline">Add to order</span>
              </Button>
            </div>
          ) : (
            <WhatsAppButton
              variant="outline"
              label="Enquire on WhatsApp"
              className="mt-1 w-full"
              message={buildEnquiryMessage("Menu enquiry", [{ label: "Item", value: item.name }], "Hello, I would like to enquire about this item. Please share availability and details.")}
            />
          )}
        </div>
      </article>
      <DialogContent className="max-w-5xl">
        <DialogTitle>{item.name}</DialogTitle>
        <DialogDescription>{item.ingredients ? `${item.ingredients}. ${item.description}` : item.description}</DialogDescription>
        <p className="font-medium text-brand tabular-nums">{formatPrice(item.price)}</p>
        {item.image && (
          <div className="relative mx-auto h-[min(70dvh,55rem)] w-full">
            <Image src={item.image} alt={item.name} fill sizes="(min-width: 1024px) 80vw, 96vw" className="object-contain" />
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3 pr-12">
          {item.orderable ? (
            <>
              <div className="inline-flex items-center rounded-md border" role="group" aria-label={`Quantity for ${item.name}`}>
                <Button variant="ghost" size="icon-sm" onClick={() => setQuantity((current) => Math.max(1, current - 1))} aria-label={`Decrease quantity of ${item.name}`} disabled={quantity <= 1}>
                  <Minus />
                </Button>
                <span className="w-8 text-center text-sm font-medium tabular-nums" aria-live="polite">{quantity}</span>
                <Button variant="ghost" size="icon-sm" onClick={() => setQuantity((current) => Math.min(20, current + 1))} aria-label={`Increase quantity of ${item.name}`} disabled={quantity >= 20}>
                  <Plus />
                </Button>
              </div>
              <DialogClose asChild>
                <Button onClick={handleAdd}>
                  <ShoppingBag /> Add {quantity} to order
                </Button>
              </DialogClose>
            </>
          ) : (
            <WhatsAppButton
              variant="outline"
              label="Enquire on WhatsApp"
              message={buildEnquiryMessage("Menu enquiry", [{ label: "Item", value: item.name }], "Hello, I would like to enquire about this item. Please share availability and details.")}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
