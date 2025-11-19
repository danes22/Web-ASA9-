import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const GallerySection = () => {
  const { data: galleryItems = [] } = useQuery({
    queryKey: ["gallery"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("gallery")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true });
      
      if (error) throw error;
      return data;
    },
  });

  return (
    <section id="gallery" className="py-24 px-4 bg-gradient-to-b from-section-dark to-header-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
      <div className="container mx-auto relative z-10">
        <h2 className="text-5xl font-bold mb-16 text-center text-primary-foreground animate-fade-in bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">Gallery</h2>
        {galleryItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <div
                key={item.id}
                className="relative aspect-video overflow-hidden rounded-xl bg-secondary group animate-scale-in hover:scale-[1.03] transition-all duration-500 cursor-pointer shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elegant)] border border-border/20"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={item.image_url}
                  alt={item.title || "Gallery image"}
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-700"
                />
                {item.title && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <h3 className="text-primary-foreground font-semibold">{item.title}</h3>
                    {item.description && (
                      <p className="text-primary-foreground/80 text-sm">{item.description}</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">Gallery items will appear here soon</p>
          </div>
        )}
      </div>
    </section>
  );
};
