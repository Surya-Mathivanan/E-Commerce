import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import * as db from "@/services/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { UserCircle, LogOut } from "lucide-react";
import type { Profile } from "@/types";

type ProfileForm = Omit<Profile, "id" | "email" | "created_at">;

export default function Account() {
  const { user, signOut } = useAuth();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: () => db.getProfile(user!.id),
    enabled: !!user,
  });

  const updateMutation = useMutation({
    mutationFn: (data: ProfileForm) => db.upsertProfile({ id: user!.id, ...data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile", user?.id] });
      toast({ title: "Profile Updated", description: "Your details have been saved successfully." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update profile. Please try again.", variant: "destructive" });
    },
  });

  const { register, handleSubmit, reset } = useForm<ProfileForm>({
    defaultValues: { name: "", phone: "", address: "", city: "", state: "", pincode: "" },
  });

  useEffect(() => {
    if (profile) {
      reset({
        name: profile.name ?? "",
        phone: profile.phone ?? "",
        address: profile.address ?? "",
        city: profile.city ?? "",
        state: profile.state ?? "",
        pincode: profile.pincode ?? "",
      });
    }
  }, [profile, reset]);

  const onSubmit = (data: ProfileForm) => updateMutation.mutate(data);

  if (isLoading) {
    return <div className="container mx-auto px-4 py-24 text-center animate-pulse">Loading profile...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#111111] border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
            <UserCircle className="w-8 h-8 text-[#D4AF37]" />
          </div>
          <div>
            <h1 className="text-3xl font-serif uppercase tracking-widest text-white">Client Profile</h1>
            <p className="text-muted-foreground mt-1">{user?.email ?? user?.phone}</p>
          </div>
        </div>
        <button
          onClick={signOut}
          className="flex items-center gap-2 text-muted-foreground hover:text-red-400 transition-colors text-sm"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-[#111111] p-8 border border-white/10 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 md:col-span-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">Full Name</Label>
            <Input {...register("name")} className="bg-black/50 border-white/10 focus-visible:ring-[#D4AF37]/50" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">Phone</Label>
            <Input {...register("phone")} className="bg-black/50 border-white/10 focus-visible:ring-[#D4AF37]/50" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">Address</Label>
            <Input {...register("address")} className="bg-black/50 border-white/10 focus-visible:ring-[#D4AF37]/50" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">City</Label>
            <Input {...register("city")} className="bg-black/50 border-white/10 focus-visible:ring-[#D4AF37]/50" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">State / Province</Label>
            <Input {...register("state")} className="bg-black/50 border-white/10 focus-visible:ring-[#D4AF37]/50" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">PIN / Postal Code</Label>
            <Input {...register("pincode")} className="bg-black/50 border-white/10 focus-visible:ring-[#D4AF37]/50" />
          </div>
        </div>

        <Button
          type="submit"
          disabled={updateMutation.isPending}
          className="w-full bg-[#D4AF37] hover:bg-[#F5E27A] text-black uppercase tracking-widest transition-colors h-12"
        >
          {updateMutation.isPending ? "Saving..." : "Save Preferences"}
        </Button>
      </form>
    </div>
  );
}
