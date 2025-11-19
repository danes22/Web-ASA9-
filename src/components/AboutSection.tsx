import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";

export const AboutSection = () => {
  const { data: aboutData } = useQuery({
    queryKey: ["about-us"],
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

  const contactInfo = aboutData?.contact_info as { email?: string; phone?: string; address?: string } | null;

  return (
    <section id="about" className="py-24 px-4 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-5xl font-bold mb-12 text-center animate-fade-in bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">About Us</h2>
        <div className="space-y-8">
          <Card className="animate-fade-in-up hover:shadow-[var(--shadow-elegant)] transition-all duration-500 hover:-translate-y-2 border-border/50">
            <CardContent className="pt-6">
              <p className="text-lg leading-relaxed text-foreground/90">
                {aboutData?.content || "Loading..."}
              </p>
            </CardContent>
          </Card>

          {contactInfo && (
            <Card className="animate-fade-in-up hover:shadow-[var(--shadow-elegant)] transition-all duration-500 hover:-translate-y-2 border-border/50" style={{ animationDelay: "0.2s" }}>
              <CardContent className="pt-6">
                <h3 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">Contact Information</h3>
                <div className="space-y-3">
                  {contactInfo.email && (
                    <p className="text-foreground/80 flex items-center gap-2 group">
                      <span className="font-semibold text-primary group-hover:translate-x-1 transition-transform">Email:</span> {contactInfo.email}
                    </p>
                  )}
                  {contactInfo.phone && (
                    <p className="text-foreground/80 flex items-center gap-2 group">
                      <span className="font-semibold text-primary group-hover:translate-x-1 transition-transform">Phone:</span> {contactInfo.phone}
                    </p>
                  )}
                  {contactInfo.address && (
                    <p className="text-foreground/80 flex items-center gap-2 group">
                      <span className="font-semibold text-primary group-hover:translate-x-1 transition-transform">Address:</span> {contactInfo.address}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
};
