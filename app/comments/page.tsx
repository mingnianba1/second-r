import { Suspense } from "react";
import AuthButton from "@/components/auth-button";
import CommentForm from "@/components/comment-form";
import CommentList from "@/components/comment-list";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

async function CommentsSection() {
  const comments = await prisma.comment.findMany({
    include: {
      user: {
        select: {
          name: true,
          image: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">
        All Comments ({comments.length})
      </h2>
      <CommentList comments={comments} />
    </>
  );
}

const CommentPage = () => {
  return (
    <main className="min-h-screen py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          className="mb-8"
          render={<Link href="/" />}
          nativeButton={false}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
        <h1 className="text-3xl font-bold mb-2">Comments</h1>
        <p className="text-muted-foreground mb-8">
          Sign in with GitHub to leave a comment or message.
        </p>

        <div className="mb-8">
          <AuthButton />
        </div>

        <CommentForm />

        <div className="mt-12">
          <Suspense
            fallback={
              <p className="text-muted-foreground">Loading comments...</p>
            }
          >
            <CommentsSection />
          </Suspense>
        </div>
      </div>
    </main>
  );
};

export default CommentPage;