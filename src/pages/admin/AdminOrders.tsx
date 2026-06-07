import { useAdminOrders, useUpdateOrderStatus } from "@/hooks/useOrders";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";

const formatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

const ORDER_STATUSES = [
  { value: "placed", label: "Placed" },
  { value: "packed", label: "Packed" },
  { value: "shipped", label: "Shipped" },
  { value: "out_for_delivery", label: "Out for Delivery" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

export default function AdminOrders() {
  const { data: orders, isLoading } = useAdminOrders();
  const updateStatus = useUpdateOrderStatus();
  const { toast } = useToast();

  const handleStatusChange = (orderId: string, status: string) => {
    updateStatus.mutate(
      { orderId, status },
      {
        onSuccess: () => toast({ title: "Order Status Updated" }),
        onError: () => toast({ title: "Failed to update status", variant: "destructive" }),
      }
    );
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-serif text-[#D4AF37] uppercase tracking-widest">Order Fulfillment</h1>

      <div className="bg-[#111111] border border-white/10 rounded-lg overflow-hidden p-1">
        <Accordion type="multiple" className="w-full">
          <div className="hidden md:grid grid-cols-6 gap-4 px-6 py-4 text-xs uppercase tracking-widest text-muted-foreground border-b border-white/10">
            <div className="col-span-1">Order ID</div>
            <div className="col-span-1">Date</div>
            <div className="col-span-1">Customer</div>
            <div className="col-span-1">Total</div>
            <div className="col-span-1">Payment</div>
            <div className="col-span-1">Status</div>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground animate-pulse">Loading orders...</div>
          ) : !orders?.length ? (
            <div className="p-8 text-center text-muted-foreground">No orders found.</div>
          ) : (
            orders.map((order) => (
              <AccordionItem key={order.id} value={order.id} className="border-white/10">
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-white/5 data-[state=open]:bg-white/5">
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-4 w-full text-left items-center pr-4">
                    <div className="font-mono text-sm">{order.id.split("-")[0].toUpperCase()}</div>
                    <div className="text-sm">{format(new Date(order.created_at), "MMM dd, yyyy")}</div>
                    <div className="text-sm truncate pr-2">{order.shipping_name ?? "Guest"}</div>
                    <div className="text-sm text-[#D4AF37]">{formatter.format(order.total_amount)}</div>
                    <div>
                      <span
                        className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-full ${
                          order.payment_status === "paid"
                            ? "bg-green-500/10 text-green-500"
                            : "bg-yellow-500/10 text-yellow-500"
                        }`}
                      >
                        {order.payment_status}
                      </span>
                    </div>
                    <div onClick={(e) => e.stopPropagation()}>
                      <Select
                        value={order.order_status}
                        onValueChange={(val) => handleStatusChange(order.id, val)}
                      >
                        <SelectTrigger className="h-8 text-xs bg-black/50 border-white/10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#111111] border-white/10">
                          {ORDER_STATUSES.map((s) => (
                            <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="px-6 py-6 bg-black/20 border-t border-white/5">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Order Items</h4>
                      <Table>
                        <TableHeader>
                          <TableRow className="border-white/10">
                            <TableHead className="text-xs text-muted-foreground">Product</TableHead>
                            <TableHead className="text-xs text-muted-foreground">Qty</TableHead>
                            <TableHead className="text-xs text-muted-foreground text-right">Price</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {order.order_items?.map((item) => (
                            <TableRow key={item.id} className="border-white/10 hover:bg-transparent">
                              <TableCell className="text-sm py-2">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 bg-[#111111] rounded overflow-hidden">
                                    {item.product?.image_urls?.[0] && (
                                      <img src={item.product.image_urls[0]} className="w-full h-full object-cover" alt="" />
                                    )}
                                  </div>
                                  <span className="font-serif">{item.product?.title ?? "Unknown Product"}</span>
                                </div>
                              </TableCell>
                              <TableCell className="text-sm py-2">{item.quantity}</TableCell>
                              <TableCell className="text-sm py-2 text-right">{formatter.format(item.price)}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Customer & Shipping</h4>
                      <div className="bg-black/40 p-4 rounded text-sm space-y-4">
                        <div>
                          <span className="text-xs text-muted-foreground block mb-1">Phone</span>
                          <span>{order.shipping_phone}</span>
                        </div>
                        <div className="border-t border-white/5 pt-4">
                          <span className="text-xs text-muted-foreground block mb-1">Shipping Address</span>
                          <p>{order.shipping_name}</p>
                          <p>{order.shipping_address}</p>
                          <p>
                            {order.shipping_city}, {order.shipping_state} {order.shipping_pincode}
                          </p>
                        </div>
                        <div className="border-t border-white/5 pt-4">
                          <span className="text-xs text-muted-foreground block mb-1">Payment ID</span>
                          <span className="font-mono text-xs">{order.payment_id ?? "N/A"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))
          )}
        </Accordion>
      </div>
    </div>
  );
}
