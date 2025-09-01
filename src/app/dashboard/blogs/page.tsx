import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

const blogPosts = [
  {
    title: "Managing Stress During Exam Season",
    excerpt: "Exams can be tough, but managing your stress is key to success. Discover techniques to stay calm and focused when it matters most.",
    author: "Dr. Emily Carter",
    date: "October 26, 2023",
    image: "https://picsum.photos/800/400",
    imageHint: "student studying"
  },
  {
    title: "The Importance of a Balanced Diet for Students",
    excerpt: "Your brain needs fuel to function. Learn how to create a simple, balanced diet that will keep you energized and ready to learn.",
    author: "Alex Johnson, Nutritionist",
    date: "October 22, 2023",
    image: "https://picsum.photos/800/401",
    imageHint: "healthy food"
  },
  {
    title: "Easy Exercises You Can Do in Your Dorm Room",
    excerpt: "No gym? No problem. Stay active and boost your mood with these simple exercises you can do right in your own space.",
    author: "Jessica Lee, Fitness Coach",
    date: "October 18, 2023",
    image: "https://picsum.photos/800/402",
    imageHint: "person exercising"
  },
   {
    title: "Mental Health Check-in: Are You Listening to Your Mind?",
    excerpt: "It's important to check in with your mental health regularly. Learn to recognize the signs of burnout and when to seek help.",
    author: "Dr. Ben Adams",
    date: "October 15, 2023",
    image: "https://picsum.photos/800/403",
    imageHint: "person meditating"
  },
];

export default function BlogsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Health & Wellness Blog</h1>
        <p className="text-muted-foreground mt-1">
          Articles and advice to help you stay healthy and happy on campus.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {blogPosts.map((post) => (
          <Card key={post.title} className="overflow-hidden">
            <Link href="#" className="block hover:opacity-90 transition-opacity">
                <Image
                src={post.image}
                alt={post.title}
                width={800}
                height={400}
                className="w-full object-cover"
                data-ai-hint={post.imageHint}
                />
            </Link>
            <CardHeader>
              <CardTitle className="text-xl">
                 <Link href="#" className="hover:text-primary transition-colors">
                    {post.title}
                </Link>
              </CardTitle>
              <CardDescription>
                By {post.author} on {post.date}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{post.excerpt}</p>
              <Link href="#" className="text-primary font-medium text-sm mt-4 inline-block">
                Read More &rarr;
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
