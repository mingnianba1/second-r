import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const blogPosts = [
    {
  slug: "introduction-to-react",
  title: "Introduction to React",
  content: `# Introduction to React
React lets you build interactive user interfaces using components.

## Key Concepts
- JSX for writing UI
- Components help split UI into small parts
- State and props manage data flow

**Note:** React works perfectly together with Next.js.`,
}
  ];

  for (const post of blogPosts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        content: post.content,
      },
      create: post,
    });
  }
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });