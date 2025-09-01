import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const tips = [
  {
    title: "Stay Hydrated",
    description: "Drinking enough water is crucial for energy levels and brain function.",
    image: "https://picsum.photos/400/200",
    hint: "water bottle"
  },
  {
    title: "Prioritize Sleep",
    description: "Aim for 7-9 hours of quality sleep per night to improve concentration.",
    image: "https://picsum.photos/400/201",
    hint: "person sleeping"
  },
];

export function HealthTips() {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          Health Tips & Articles
        </CardTitle>
        <CardDescription>Quick tips for a healthier student life.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {tips.map((tip, index) => (
          <div key={index} className="space-y-2">
            <Image
              src={tip.image}
              alt={tip.title}
              width={400}
              height={200}
              className="rounded-lg object-cover w-full aspect-[2/1]"
              data-ai-hint={tip.hint}
            />
            <h3 className="font-semibold">{tip.title}</h3>
            <p className="text-sm text-muted-foreground">{tip.description}</p>
          </div>
        ))}
         <Link href="/dashboard/blogs" className="text-sm font-medium text-primary hover:underline">
            Read more articles &rarr;
          </Link>
      </CardContent>
    </Card>
  );
}
