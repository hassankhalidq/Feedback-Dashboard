import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { FeedbackForm } from "@/components/FeedbackForm";
import { Card, CardContent } from "@/components/ui/card";
import { MessageSquareHeart, CheckCircle2, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/queryClient";
import type { InsertFeedback } from "@shared/schema";

export default function PublicFeedback() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const createFeedbackMutation = useMutation({
    mutationFn: async (feedback: InsertFeedback) => {
      return await apiRequest("POST", "/api/feedback", feedback);
    },
    onSuccess: () => {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 4000);
    },
  });

  const handleSubmitFeedback = (feedback: InsertFeedback) => {
    createFeedbackMutation.mutate(feedback);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <MessageSquareHeart className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Share Your Feedback</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            We value your opinion! Help us improve by sharing your experience with our products.
          </p>
        </div>

        <div className="relative">
          <FeedbackForm onSubmit={handleSubmitFeedback} />
          
          {showSuccess && (
            <Card className="absolute inset-0 bg-card/95 backdrop-blur-sm border-positive/20 flex items-center justify-center animate-in fade-in duration-300">
              <CardContent className="text-center py-8">
                <CheckCircle2 className="w-16 h-16 text-positive mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">Thank You!</h3>
                <p className="text-muted-foreground">
                  Your feedback has been submitted successfully.
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="gap-2"
            data-testid="button-theme-toggle"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4" />
                Light Mode
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" />
                Dark Mode
              </>
            )}
          </Button>
          <span className="text-muted-foreground text-sm">•</span>
          <a
            href="/dashboard"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-to-dashboard"
          >
            Team Dashboard →
          </a>
        </div>
      </div>
    </div>
  );
}
