import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Upload, X, Loader2 } from "lucide-react";
import * as db from "@/services/supabase";
import { uploadToCloudinary } from "@/services/cloudinary";
import type { Product } from "@/types";

interface ProductFormData {
  title: string;
  description: string;
  price: string;
  discount_price: string;
  category: string;
  tags: string;
  stock: string;
  is_active: boolean;
}

export default function AdminProductForm() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/admin/products/:id/edit");
  const isEdit = !!params?.id;
  const productId = params?.id ?? "";

  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [images, setImages] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const { data: product, isLoading: isLoadingProduct } = useQuery<Product | null>({
    queryKey: ["product", productId],
    queryFn: () => db.getProductById(productId),
    enabled: isEdit,
  });

  const createMutation = useMutation({
    mutationFn: (data: Omit<Product, "id" | "created_at">) => db.createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      toast({ title: "Product Created" });
      setLocation("/admin/products");
    },
    onError: () => toast({ title: "Error creating product", variant: "destructive" }),
  });

  const updateMutation = useMutation({
    mutationFn: (data: Partial<Product>) => db.updateProduct(productId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      queryClient.invalidateQueries({ queryKey: ["product", productId] });
      toast({ title: "Product Updated" });
      setLocation("/admin/products");
    },
    onError: () => toast({ title: "Error updating product", variant: "destructive" }),
  });

  const { register, handleSubmit, reset, setValue, watch } = useForm<ProductFormData>({
    defaultValues: {
      title: "",
      description: "",
      price: "",
      discount_price: "",
      category: "",
      tags: "",
      stock: "1",
      is_active: true,
    },
  });

  const isActive = watch("is_active");
  const category = watch("category");

  useEffect(() => {
    if (isEdit && product) {
      reset({
        title: product.title,
        description: product.description ?? "",
        price: product.price.toString(),
        discount_price: product.discount_price?.toString() ?? "",
        category: product.category ?? "",
        tags: product.tags?.join(", ") ?? "",
        stock: product.stock.toString(),
        is_active: product.is_active,
      });
      setImages(product.image_urls ?? []);
    }
  }, [isEdit, product, reset]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setIsUploading(true);
    try {
      const uploadedUrls = await Promise.all(
        Array.from(e.target.files).map((file) => uploadToCloudinary(file))
      );
      setImages((prev) => [...prev, ...uploadedUrls]);
      toast({ title: `${uploadedUrls.length} image(s) uploaded` });
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "Image upload error",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      // Reset input so the same file can be re-uploaded if needed
      e.target.value = "";
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = (data: ProductFormData) => {
    const payload = {
      title: data.title,
      description: data.description || null,
      price: Number(data.price),
      discount_price: data.discount_price ? Number(data.discount_price) : null,
      category: data.category || null,
      tags: data.tags ? data.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      stock: Number(data.stock),
      is_active: data.is_active,
      image_urls: images,
    };

    if (isEdit) {
      updateMutation.mutate(payload);
    } else {
      createMutation.mutate(payload);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  if (isEdit && isLoadingProduct) {
    return (
      <div className="flex items-center justify-center py-24 gap-3">
        <Loader2 className="w-5 h-5 animate-spin text-[#D4AF37]" />
        <span className="text-muted-foreground">Loading product details...</span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/admin/products")} className="hover:bg-white/5">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-3xl font-serif text-[#D4AF37] uppercase tracking-widest">
          {isEdit ? "Edit Product" : "New Product"}
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Details */}
          <div className="md:col-span-2 space-y-6 bg-[#111111] p-6 border border-white/10 rounded-lg">
            <div className="space-y-2">
              <Label>Title *</Label>
              <Input {...register("title", { required: true })} className="bg-black/50 border-white/10" />
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea {...register("description")} className="bg-black/50 border-white/10 min-h-[150px]" />
            </div>

            <div className="space-y-4">
              <Label>Images</Label>
              <div className="flex flex-wrap gap-4">
                {images.map((img, i) => (
                  <div key={i} className="relative w-24 h-24 bg-black rounded border border-white/10 group">
                    <img src={img} alt={`Product ${i}`} className="w-full h-full object-cover rounded" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                <label className="w-24 h-24 border border-dashed border-white/20 rounded flex flex-col items-center justify-center cursor-pointer hover:border-[#D4AF37] transition-colors bg-black/50">
                  {isUploading ? (
                    <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                  ) : (
                    <>
                      <Upload className="w-5 h-5 mb-2 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Upload</span>
                    </>
                  )}
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    disabled={isUploading}
                  />
                </label>
              </div>
              <p className="text-xs text-muted-foreground">Images are uploaded to Cloudinary. Select multiple files at once.</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-[#111111] p-6 border border-white/10 rounded-lg space-y-6">
              <div className="flex items-center justify-between">
                <Label>Status</Label>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase text-muted-foreground">{isActive ? "Active" : "Draft"}</span>
                  <Switch checked={isActive} onCheckedChange={(val) => setValue("is_active", val)} />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Price (₹) *</Label>
                <Input type="number" step="0.01" min="0" {...register("price", { required: true })} className="bg-black/50 border-white/10 font-mono" />
              </div>

              <div className="space-y-2">
                <Label>Discount Price (₹)</Label>
                <Input type="number" step="0.01" min="0" {...register("discount_price")} className="bg-black/50 border-white/10 font-mono" />
              </div>

              <div className="space-y-2">
                <Label>Stock *</Label>
                <Input type="number" min="0" {...register("stock", { required: true, min: 0 })} className="bg-black/50 border-white/10 font-mono" />
              </div>

              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={(val) => setValue("category", val)}>
                  <SelectTrigger className="bg-black/50 border-white/10">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#111111] border-white/10">
                    {["Rings", "Necklaces", "Earrings", "Bracelets", "Sets"].map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Tags (comma separated)</Label>
                <Input {...register("tags")} placeholder="e.g. gold, diamond, wedding" className="bg-black/50 border-white/10" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => setLocation("/admin/products")} className="border-white/10">
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isPending}
            className="bg-[#D4AF37] hover:bg-[#F5E27A] text-black tracking-widest uppercase"
          >
            {isPending ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Saving...</> : "Save Product"}
          </Button>
        </div>
      </form>
    </div>
  );
}
