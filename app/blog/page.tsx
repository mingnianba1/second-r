import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import prisma from "@/lib/db";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

async function BlogPostList() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
  });

  if (posts.length === 0) {
    return <p className="text-muted-foreground">No posts yet.</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      {posts.map((post) => (
        <Card
          key={post.id}
          className="hover:bg-accent transition-colors py-0"
        >
          <Link href={`/blog/${post.slug}`} className="block">
            <CardContent className="p-4">
              <h3 className="font-semibold">{post.title}</h3>
              <p className="text-sm text-muted-foreground">
                {new Date(post.createdAt).toLocaleDateString()}
              </p>
            </CardContent>
          </Link>
        </Card>
      ))}
    </div>
  );
}

export default function BlogPage() {
  return (
    <main className="min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <Button
          variant="ghost"
          className="mb-8"
          render={<Link href="/" />}
          nativeButton={false}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
        <h1 className="text-3xl font-bold mb-8">Blog</h1>

        <Suspense
          fallback={<p className="text-muted-foreground">Loading posts...</p>}
        >
          <BlogPostList />
        </Suspense>
      </div>
    </main>
  );
}