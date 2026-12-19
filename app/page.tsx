import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  const posts = [
    {
      id: '1',
      slug: "learn-nextjs-basics",
      title: "Learn Next.js Basics",
      content: `# Learn Next.js Basics
  Next.js is a popular React framework that helps you build fast and SEO-friendly websites.

  ## Why Use Next.js?
  - Built-in routing system
  - Server-side rendering and static generation
  - Great developer experience

  **Tip:** Start with the App Router if you are building new projects.`,
    },
  ];
  return (
    <main className="min-h-screen">
      <section className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Hi, I&apos;m John Doe</h1>
        <p className="text-muted-foreground text-lg max-w-md mb-6">
          A full-stack developer passionate about building great web experiences.
        </p>
        <div className="flex gap-4">
          <Button render={<Link href="/blog" />}>Read Blog</Button>
          <Button variant="outline" render={<Link href="/comments" />}>
            <MessageCircle className="w-4 h-4 mr-2" />
            Contact Me
          </Button>
        </div>
      </section>

      <section className="py-16 px-4 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Recent Post</h2>
        {posts.length > 0 ? (
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <Card className="hover:bg-accent transition-colors" key={post.id}>
                <Link href={`/blog/${post.slug}`} className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold">{post.title}</h3>
                </Link>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No posts found.</p>
        )}
      </section>
    </main>
  );
}