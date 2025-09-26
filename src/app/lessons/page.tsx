import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const lessons = [
  {
    id: "alphabet",
    title: "Lesson 1: The Alphabet",
    signs: Array.from({ length: 5 }, (_, i) => ({
      char: String.fromCharCode(0x0a85 + i), // Sample Gujarati characters
      name: `Letter ${String.fromCharCode(65 + i)}`,
      image: `https://picsum.photos/seed/alpha${i}/100/100`,
      hint: 'hand alphabet'
    })),
  },
  {
    id: "greetings",
    title: "Lesson 2: Common Greetings",
    signs: [
      { name: "Namaste", imageId: "namaste" },
      { name: "How are you?", image: "https://picsum.photos/seed/howru/100/100", hint: "hand gesture" },
    ],
  },
  {
    id: "essentials",
    title: "Lesson 3: Daily Essentials",
    signs: [
        { name: "Water", imageId: "water" },
        { name: "School", imageId: "school" },
        { name: "Food", image: "https://picsum.photos/seed/food/100/100", hint: "hand gesture food" },
    ],
  },
];

export default function LessonsPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-2 font-headline text-3xl font-bold text-primary md:text-4xl">
          Interactive Lessons
        </h1>
        <p className="text-lg text-foreground/80">
          Learn Gujarati Sign Language at your own pace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        <div className="md:col-span-2">
          <Accordion type="single" collapsible defaultValue="alphabet" className="w-full">
            {lessons.map((lesson) => (
              <AccordionItem key={lesson.id} value={lesson.id}>
                <AccordionTrigger className="text-xl font-bold">
                  {lesson.title}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {lesson.signs.map((sign, index) => {
                      const image = sign.imageId ? PlaceHolderImages.find(p => p.id === sign.imageId) : { imageUrl: sign.image, imageHint: sign.hint };
                      return (
                        <Card key={index} className="overflow-hidden text-center">
                          <CardContent className="p-2">
                            {image && 
                              <Image
                                src={image.imageUrl!}
                                alt={`Sign for ${sign.name}`}
                                width={100}
                                height={100}
                                className="mx-auto rounded-md object-cover"
                                data-ai-hint={image.imageHint}
                              />
                            }
                          </CardContent>
                          <CardFooter className="flex justify-center bg-muted p-2">
                            <p className="font-semibold">{sign.name}</p>
                          </CardFooter>
                        </Card>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="md:col-span-1">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle>Test Your Knowledge</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Ready to see what you've learned? Take a short quiz to test your skills.
              </p>
            </CardContent>
            <CardFooter>
              <Button className="w-full font-bold">Start Quiz</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
