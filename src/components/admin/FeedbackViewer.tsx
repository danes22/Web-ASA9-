import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";

export const FeedbackViewer = () => {
  const { data: feedback = [] } = useQuery({
    queryKey: ["admin-feedback"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("feedback")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">User Feedback</h3>
      {feedback.length > 0 ? (
        feedback.map((item) => (
          <Card key={item.id}>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    {item.email && (
                      <p className="text-sm text-muted-foreground">{item.email}</p>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(item.created_at), "MMM dd, yyyy HH:mm")}
                  </p>
                </div>
                <p className="text-foreground">{item.message}</p>
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-center">No feedback yet</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
