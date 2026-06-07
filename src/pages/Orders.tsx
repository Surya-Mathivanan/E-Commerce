import { useState } from "react";
import { useOrders } from "@/hooks/useOrders";
import { format } from "date-fns";
import { Package } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const ORDER_STATUS_STEPS = ["placed", "packed", "shipped", "out_for_delivery", "delivered"];
const formatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

export default function Orders() {
  const { data: orders, isLoading } = useOrders();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  if (isLoading) {
    return <div className="container mx-auto px-4 py-24 text-center animate-pulse">Loading orders...</div>;
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center text-center">
        <Package className="w-16 h-16 text-muted-foreground/30 mb-6" />
        <h1 className="text-3xl font-serif mb-4">No Orders Yet</h1>
        <p className="text-muted-foreground">Your collection journey has not begun.</p>
      </div>
    );
  }

  const totalItems = orders.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedOrders = orders.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-3xl md:text-4xl font-serif mb-12 uppercase tracking-widest bg-gradient-to-br from-[#D4AF37] to-[#F5E27A] text-transparent bg-clip-text">
        Order History
      </h1>

      <Accordion type="multiple" className="space-y-6">
        {paginatedOrders.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="border border-white/10 bg-[#111111] rounded-lg overflow-hidden"
          >
            <AccordionItem value={order.id} className="border-none">
              <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-white/5 data-[state=open]:bg-white/5 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between w-full text-left gap-4 pr-4">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-1">Order Date</span>
                    <span className="font-medium">{format(new Date(order.created_at), "MMMM dd, yyyy")}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-1">Order ID</span>
                    <span className="font-medium font-mono text-sm">{order.id.split("-")[0].toUpperCase()}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-1">Total</span>
                    <span className="font-medium text-[#D4AF37]">{formatter.format(order.total_amount)}</span>
                  </div>
                  <div>
                    <span
                      className={`text-xs uppercase tracking-widest px-3 py-1 rounded-full border ${
                        order.order_status === "delivered"
                          ? "bg-green-500/10 border-green-500/20 text-green-500"
                          : order.order_status === "cancelled"
                          ? "bg-red-500/10 border-red-500/20 text-red-400"
                          : "bg-[#D4AF37]/10 border-[#D4AF37]/20 text-[#D4AF37]"
                      }`}
                    >
                      {order.order_status.replace(/_/g, " ")}
                    </span>
                  </div>
                </div>
              </AccordionTrigger>

              <AccordionContent className="px-6 py-6 border-t border-white/5 bg-black/20">
                {/* Timeline */}
                <div className="mb-10 mt-4 px-2">
                  <div className="relative flex justify-between items-center w-full">
                    <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -translate-y-1/2 z-0" />
                    {ORDER_STATUS_STEPS.map((step, idx) => {
                      const currentIndex = ORDER_STATUS_STEPS.indexOf(order.order_status);
                      const isCompleted = idx <= currentIndex;
                      const isCurrent = idx === currentIndex;
                      return (
                        <div key={step} className="relative z-10 flex flex-col items-center">
                          <div
                            className={`w-4 h-4 rounded-full transition-colors duration-500 ${
                              isCompleted
                                ? "bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.8)]"
                                : "bg-[#111111] border-2 border-white/20"
                            }`}
                          />
                          <span
                            className={`absolute top-6 text-[10px] uppercase tracking-wider whitespace-nowrap ${
                              isCurrent ? "text-[#D4AF37] font-medium" : isCompleted ? "text-white" : "text-muted-foreground"
                            }`}
                          >
                            {step.replace(/_/g, " ")}
                          </span>
                        </div>
                      );
                    })}
                    <div
                      className="absolute top-1/2 left-0 h-[2px] bg-[#D4AF37] -translate-y-1/2 z-0 transition-all duration-1000 ease-out"
                      style={{
                        width: `${(Math.max(0, ORDER_STATUS_STEPS.indexOf(order.order_status)) / (ORDER_STATUS_STEPS.length - 1)) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                  <div>
                    <h4 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Items</h4>
                    <div className="space-y-4">
                      {order.order_items.map((item) => (
                        <div key={item.id} className="flex gap-4 items-center bg-black/40 p-3 rounded">
                          <div className="w-16 h-16 bg-[#111111] rounded overflow-hidden shrink-0">
                            <img src={item.product?.image_urls?.[0] ?? ""} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow">
                            <p className="font-serif text-sm line-clamp-1">{item.product?.title ?? "Unknown Product"}</p>
                            <div className="flex justify-between items-center mt-1">
                              <span className="text-xs text-muted-foreground">Qty: {item.quantity}</span>
                              <span className="text-sm font-medium">{formatter.format(item.price)}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Shipping Information</h4>
                    <div className="bg-black/40 p-5 rounded space-y-2 text-sm">
                      <p className="font-medium text-white">{order.shipping_name}</p>
                      <p className="text-muted-foreground">{order.shipping_address}</p>
                      <p className="text-muted-foreground">
                        {order.shipping_city}, {order.shipping_state} {order.shipping_pincode}
                      </p>
                      <p className="text-muted-foreground pt-2 border-t border-white/5 mt-2">{order.shipping_phone}</p>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-16">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-6 py-2 border border-white/10 rounded-full text-sm uppercase tracking-wider hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <span className="text-muted-foreground text-sm">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-6 py-2 border border-white/10 rounded-full text-sm uppercase tracking-wider hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
