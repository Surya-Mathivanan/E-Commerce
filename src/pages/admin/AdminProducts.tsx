import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Plus, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import * as db from "@/services/supabase";
import type { Product } from "@/types";

const formatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

export default function AdminProducts() {
  const [search, setSearch] = useState("");
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["admin-products", search],
    queryFn: () => db.getProducts({ search: search || undefined }),
  });
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const deleteMutation = useMutation({
    mutationFn: (id: string) => db.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      toast({ title: "Product Deactivated" });
    },
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to deactivate this product?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-serif text-[#D4AF37] uppercase tracking-widest">Inventory Management</h1>
        <Button
          onClick={() => setLocation("/admin/products/add")}
          className="bg-[#D4AF37] hover:bg-[#F5E27A] text-black tracking-widest uppercase text-xs"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search inventory..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-[#111111] border-white/10 focus-visible:ring-[#D4AF37]/50"
          />
        </div>
      </div>

      <div className="bg-[#111111] border border-white/10 rounded-lg overflow-hidden">
        <Table>
          <TableHeader className="bg-black/50">
            <TableRow className="border-white/10">
              <TableHead className="text-xs uppercase tracking-widest text-muted-foreground w-16">Image</TableHead>
              <TableHead className="text-xs uppercase tracking-widest text-muted-foreground">Title</TableHead>
              <TableHead className="text-xs uppercase tracking-widest text-muted-foreground">Category</TableHead>
              <TableHead className="text-xs uppercase tracking-widest text-muted-foreground">Price</TableHead>
              <TableHead className="text-xs uppercase tracking-widest text-muted-foreground">Stock</TableHead>
              <TableHead className="text-xs uppercase tracking-widest text-muted-foreground">Status</TableHead>
              <TableHead className="text-xs uppercase tracking-widest text-muted-foreground text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground animate-pulse">
                  Loading inventory...
                </TableCell>
              </TableRow>
            ) : !products?.length ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  No products found.
                </TableCell>
              </TableRow>
            ) : (
              products.map((product) => (
                <TableRow key={product.id} className="border-white/10 hover:bg-white/5">
                  <TableCell>
                    <div className="w-10 h-10 bg-black rounded overflow-hidden">
                      {product.image_urls?.[0] && (
                        <img src={product.image_urls[0]} alt={product.title} className="w-full h-full object-cover" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-white">{product.title}</TableCell>
                  <TableCell className="text-muted-foreground">{product.category}</TableCell>
                  <TableCell className="text-[#D4AF37]">
                    {formatter.format(product.discount_price ?? product.price)}
                  </TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${product.stock > 0 ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}>
                      {product.stock}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${product.is_active ? "bg-blue-500/10 text-blue-500" : "bg-gray-500/10 text-gray-400"}`}>
                      {product.is_active ? "Active" : "Draft"}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setLocation(`/admin/products/${product.id}/edit`)}
                        className="h-8 w-8 hover:text-[#D4AF37]"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(product.id)}
                        disabled={deleteMutation.isPending}
                        className="h-8 w-8 hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
