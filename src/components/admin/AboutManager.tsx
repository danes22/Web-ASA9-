import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface AboutManagerProps {
  userId: string;
}

export const AboutManager = ({ userId }: AboutManagerProps) => {
  const [content, setContent] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: aboutData } = useQuery({
    queryKey: ["admin-about"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("about_us")
        .select("*")
        .order("updated_at", { ascending: false })
        .limit(1)
        .single();

      if (error) throw error;
      return data;
    },
  });

  useEffect(() => {
    if (aboutData) {
      setContent(aboutData.content);
      const contactInfo = aboutData.contact_info as { email?: string; phone?: string; address?: string } | null;
      if (contactInfo) {
        setEmail(contactInfo.email || "");
        setPhone(contactInfo.phone || "");
        setAddress(contactInfo.address || "");
      }
    }
  }, [aboutData]);

  const updateAbout = useMutation({
    mutationFn: async () => {
      const contactInfo = {
        email: email || null,
        phone: phone || null,
        address: address || null,
      };

      if (aboutData) {
        const { error } = await supabase
          .from("about_us")
          .update({
            content,
            contact_info: contactInfo,
            updated_by: userId,
          })
          .eq("id", aboutData.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from("about_us").insert([
          {
            content,
            contact_info: contactInfo,
            updated_by: userId,
          },
        ]);

        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-about"] });
      queryClient.invalidateQueries({ queryKey: ["about-us"] });
      toast({ title: "About Us updated successfully!" });
    },
    onError: () => {
      toast({ title: "Error updating About Us", variant: "destructive" });
    },
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Edit About Us</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateAbout.mutate();
            }}
            className="space-y-4"
          >
            <div>
              <label className="text-sm font-medium">Content</label>
              <Textarea
                placeholder="About us content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows={8}
              />
            </div>
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Contact Information</h4>
              <Input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
              />
              <Input
                placeholder="Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Input
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            <Button type="submit" disabled={updateAbout.isPending}>
              {updateAbout.isPending ? "Updating..." : "Update About Us"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
