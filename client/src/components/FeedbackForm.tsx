import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MessageSquarePlus } from "lucide-react";
import { insertFeedbackSchema, type InsertFeedback } from "@shared/schema";

interface FeedbackFormProps {
  onSubmit: (feedback: InsertFeedback) => void;
}

export function FeedbackForm({ onSubmit }: FeedbackFormProps) {
  const form = useForm<InsertFeedback>({
    resolver: zodResolver(insertFeedbackSchema),
    defaultValues: {
      product: "",
      rating: 3,
      comment: "",
    },
  });

  const handleSubmit = (data: InsertFeedback) => {
    onSubmit(data);
    form.reset();
  };

  return (
    <Card className="border-card-border hover-elevate transition-shadow">
      <CardHeader className="space-y-1 pb-4">
        <div className="flex items-center gap-2">
          <MessageSquarePlus className="w-5 h-5 text-primary" />
          <CardTitle className="text-xl font-semibold">Submit Feedback</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="product"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-muted-foreground">
                    Product Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Face Cream"
                      {...field}
                      data-testid="input-product-name"
                    />
                  </FormControl>
                  <FormMessage data-testid="error-product" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-muted-foreground">
                    Rating
                  </FormLabel>
                  <Select
                    onValueChange={(value) => field.onChange(parseInt(value))}
                    value={field.value.toString()}
                  >
                    <FormControl>
                      <SelectTrigger data-testid="select-rating">
                        <SelectValue placeholder="Select rating (1-5)" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="1" data-testid="option-rating-1">1 - Poor</SelectItem>
                      <SelectItem value="2" data-testid="option-rating-2">2 - Fair</SelectItem>
                      <SelectItem value="3" data-testid="option-rating-3">3 - Good</SelectItem>
                      <SelectItem value="4" data-testid="option-rating-4">4 - Very Good</SelectItem>
                      <SelectItem value="5" data-testid="option-rating-5">5 - Excellent</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage data-testid="error-rating" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="comment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-muted-foreground">
                    Comment
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Share your experience with this product..."
                      className="min-h-[120px] resize-none"
                      {...field}
                      data-testid="input-comment"
                    />
                  </FormControl>
                  <FormMessage data-testid="error-comment" />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full font-semibold"
              data-testid="button-submit-feedback"
            >
              Submit Feedback
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
