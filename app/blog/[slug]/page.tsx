import { Suspense } from "react";
import MarkdownRenderer from "@/components/markdown-renderer";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

async function BlogPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await prisma.blogPost.findUnique({
    where: { slug },
  });

  if (!post) {
    notFound();
  }

  return (
    <>
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-muted-foreground mb-8">
        {new Date(post.createdAt).toLocaleDateString()}
      </p>

      <div className="max-w-none">
        <MarkdownRenderer content={post.content} />
      </div>
    </>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen py-16 px-4">
      <article className="max-w-3xl mx-auto">
        <Button
          variant="ghost"
          className="mb-8"
          render={<Link href="/blog" />}
          nativeButton={false}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Button>
        <Suspense
          fallback={<p className="text-muted-foreground">Loading post...</p>}
        >
          <BlogPostContent params={params} />
        </Suspense>
      </article>
    </main>
  );
}