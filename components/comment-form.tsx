"use client";

import { useState } from "react";
import { Textarea } from "./ui/textarea";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { Loader2, Send } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { Card, CardContent } from "./ui/card";

export default function CommentForm() {
  const { data: session, isPending } = useSession();
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  if (isPending) {
    return null;
  }

  if (!session?.user) {
    return (
      <Card className="bg-muted/50">
        <CardContent className="p-4">
          <p className="text-muted-foreground text-center">
            Please sign in with GitHub to leave a comment.
          </p>
        </CardContent>
      </Card>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (res.ok) {
        setContent("");
        router.refresh();
      } else {
        const data = await res.json().catch(() => null);
        setError(data?.error || "Failed to post comment. Please try again.");
      }
    } catch (err) {
      console.error("Failed to submit comment:", err);
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your comment..."
        rows={3}
        maxLength={1000}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button
        type="submit"
        disabled={isSubmitting || !content.trim()}
        className="self-end"
      >
        {isSubmitting ? (
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
        ) : (
          <Send className="w-4 h-4 mr-2" />
        )}
        {isSubmitting ? "Posting..." : "Post Comment"}
      </Button>
    </form>
  );
}