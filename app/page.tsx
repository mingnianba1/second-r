import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import prisma from "@/lib/db";

async function RecentPosts() {
  const posts = await prisma.blogPost.findMany({
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  if (posts.length === 0) {
    return <p className="text-muted-foreground">No posts found.</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      {posts.map((post) => (
        <Card
          className="hover:bg-accent transition-colors py-0"
          key={post.id}
        >
          <Link href={`/blog/${post.slug}`} className="block">
            <CardContent className="p-4 flex flex-col gap-2">
              <h3 className="text-lg font-bold">{post.title}</h3>
            </CardContent>
          </Link>
        </Card>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Hi, I&apos;m John Doe</h1>
        <p className="text-muted-foreground text-lg max-w-md mb-6">
          A full-stack developer passionate about building great web experiences.
        </p>
        <div className="flex gap-4">
          <Button render={<Link href="/blog" />} nativeButton={false}>
            Read Blog
          </Button>
          <Button
            variant="outline"
            render={<Link href="/comments" />}
            nativeButton={false}
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Contact Me
          </Button>
        </div>
      </section>

      <section className="py-16 px-4 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Recent Posts</h2>
        <Suspense
          fallback={<p className="text-muted-foreground">Loading posts...</p>}
        >
          <RecentPosts />
        </Suspense>
        <Button
          className="mt-4"
          render={<Link href="/blog" />}
          nativeButton={false}
        >
          View All
          <ArrowRight />
        </Button>
      </section>
    </main>
  );
}