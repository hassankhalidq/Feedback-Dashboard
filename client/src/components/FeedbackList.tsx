import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RatingStars } from "./RatingStars";
import { SentimentBadge } from "./SentimentBadge";
import { MessageSquare, Clock, Pencil, Trash2 } from "lucide-react";
import { formatDistanceToNow, format } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateFeedbackSchema } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Feedback, UpdateFeedback } from "@shared/schema";
import { z } from "zod";

import faceCreamImg from "@assets/stock_images/face_cream_skincare__5741e257.jpg";
import hairSerumImg from "@assets/stock_images/hair_serum_product_b_9466ebbb.jpg";
import bodyLotionImg from "@assets/stock_images/body_lotion_product__155c5f56.jpg";
import vitaminCImg from "@assets/stock_images/vitamin_c_serum_cosm_e8a2cd76.jpg";
import faceWashImg from "@assets/stock_images/face_wash_cleanser_p_4d88b092.jpg";
import placeholderImg from "@assets/stock_images/face_cream_skincare__5741e257.jpg";

const productImages: Record<string, string> = {
  "stock_images/face_cream_skincare__5741e257.jpg": faceCreamImg,
  "stock_images/hair_serum_product_b_9466ebbb.jpg": hairSerumImg,
  "stock_images/body_lotion_product__155c5f56.jpg": bodyLotionImg,
  "stock_images/vitamin_c_serum_cosm_e8a2cd76.jpg": vitaminCImg,
  "stock_images/face_wash_cleanser_p_4d88b092.jpg": faceWashImg,
};

interface FeedbackListProps {
  feedbacks: Feedback[];
}

export function FeedbackList({ feedbacks }: FeedbackListProps) {
  const [editingFeedback, setEditingFeedback] = useState<Feedback | null>(null);
  const [deletingFeedback, setDeletingFeedback] = useState<Feedback | null>(null);
  const { toast } = useToast();

  const form = useForm<UpdateFeedback>({
    resolver: zodResolver(updateFeedbackSchema),
    defaultValues: {
      product: "",
      rating: 5,
      comment: "",
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateFeedback }) => {
      return await apiRequest("PATCH", `/api/feedback/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/feedback"] });
      setEditingFeedback(null);
      toast({
        title: "Feedback updated",
        description: "Your feedback has been successfully updated.",
      });
    },
    onError: () => {
      toast({
        title: "Update failed",
        description: "Failed to update feedback. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/feedback/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/feedback"] });
      setDeletingFeedback(null);
      toast({
        title: "Feedback deleted",
        description: "The feedback has been successfully deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Delete failed",
        description: "Failed to delete feedback. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleEdit = (feedback: Feedback) => {
    setEditingFeedback(feedback);
    form.reset({
      product: feedback.product,
      rating: feedback.rating,
      comment: feedback.comment,
    });
  };

  const handleUpdateSubmit = (data: UpdateFeedback) => {
    if (editingFeedback) {
      updateMutation.mutate({ id: editingFeedback.id, data });
    }
  };

  const handleDelete = () => {
    if (deletingFeedback) {
      deleteMutation.mutate(deletingFeedback.id);
    }
  };

  if (feedbacks.length === 0) {
    return (
      <Card className="border-card-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            <CardTitle className="text-xl font-semibold">All Feedback</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="py-12 text-center">
            <MessageSquare className="w-12 h-12 text-muted mx-auto mb-3" />
            <p className="text-muted-foreground" data-testid="text-empty-state">
              No feedback yet. Be the first to share your thoughts!
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-card-border">
      <CardHeader>
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          <CardTitle className="text-xl font-semibold">All Feedback</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {feedbacks.map((feedback) => (
            <div
              key={feedback.id}
              className="px-6 py-4 flex flex-col gap-3 hover-elevate transition-colors"
              data-testid={`item-feedback-${feedback.id}`}
            >
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-start">
                <div className="flex-shrink-0 sm:min-w-[180px]">
                  <div className="flex items-center gap-3 mb-1">
                    <img
                      src={feedback.image ? productImages[feedback.image] || placeholderImg : placeholderImg}
                      alt={feedback.product}
                      className="w-10 h-10 rounded-md object-cover shadow-sm"
                      data-testid="img-feedback-product"
                    />
                    <p className="font-semibold text-foreground" data-testid="text-feedback-product">
                      {feedback.product}
                    </p>
                  </div>
                  <div className="ml-[52px]">
                    <RatingStars rating={feedback.rating} size="sm" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground line-clamp-2" data-testid="text-feedback-comment">
                    {feedback.comment}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 self-start sm:self-center">
                  <SentimentBadge sentiment={feedback.sentiment} />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEdit(feedback)}
                    data-testid={`button-edit-${feedback.id}`}
                    aria-label="Edit feedback"
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeletingFeedback(feedback)}
                    className="text-destructive hover:text-destructive"
                    data-testid={`button-delete-${feedback.id}`}
                    aria-label="Delete feedback"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      className="cursor-help hover:text-foreground transition-colors underline decoration-dotted"
                      data-testid={`text-feedback-time-${feedback.id}`}
                      aria-label={`Submitted ${format(feedback.timestamp, "PPpp")}`}
                    >
                      {formatDistanceToNow(feedback.timestamp, { addSuffix: true })}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{format(feedback.timestamp, "PPpp")}</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      <Dialog open={!!editingFeedback} onOpenChange={(open) => !open && setEditingFeedback(null)}>
        <DialogContent data-testid="dialog-edit-feedback">
          <DialogHeader>
            <DialogTitle>Edit Feedback</DialogTitle>
            <DialogDescription>
              Update your feedback for {editingFeedback?.product}
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleUpdateSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="product"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter product name"
                        data-testid="input-edit-product"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="rating"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rating</FormLabel>
                    <Select
                      value={field.value?.toString()}
                      onValueChange={(value) => field.onChange(parseInt(value))}
                    >
                      <FormControl>
                        <SelectTrigger data-testid="select-edit-rating">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1">1 Star</SelectItem>
                        <SelectItem value="2">2 Stars</SelectItem>
                        <SelectItem value="3">3 Stars</SelectItem>
                        <SelectItem value="4">4 Stars</SelectItem>
                        <SelectItem value="5">5 Stars</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="comment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Comment</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Share your thoughts..."
                        className="min-h-[100px]"
                        data-testid="textarea-edit-comment"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingFeedback(null)}
                  data-testid="button-cancel-edit"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={updateMutation.isPending}
                  data-testid="button-submit-edit"
                >
                  {updateMutation.isPending ? "Updating..." : "Update Feedback"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deletingFeedback} onOpenChange={(open) => !open && setDeletingFeedback(null)}>
        <AlertDialogContent data-testid="dialog-delete-confirm">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the feedback for "{deletingFeedback?.product}". 
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleteMutation.isPending}
              data-testid="button-confirm-delete"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
