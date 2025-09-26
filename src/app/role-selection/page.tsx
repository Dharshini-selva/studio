"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Label } from "@/components/ui/label";

const roles = [
  {
    id: "student",
    title: "Student",
    description: "Start your learning journey with interactive lessons and quizzes.",
    imageId: "student",
  },
  {
    id: "teacher",
    title: "Teacher",
    description: "Access resources and tools to support your students' learning.",
    imageId: "teacher",
  },
  {
    id: "parent",
    title: "Parent",
    description: "Monitor your child's progress and support their education.",
    imageId: "parent",
  },
  {
    id: "hr",
    title: "HR Professional",
    description: "Learn essential signs for a more inclusive workplace.",
    imageId: "hr",
  },
  {
    id: "guest",
    title: "Guest",
    description: "Explore the app and its features without tracking progress.",
    imageId: "guest",
  },
];

export default function RoleSelectionPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const router = useRouter();

  const handleContinue = () => {
    if (selectedRole) {
      router.push("/lessons");
    }
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-16">
      <div className="text-center">
        <h1 className="mb-2 font-headline text-3xl font-bold text-primary md:text-4xl">
          Choose Your Role
        </h1>
        <p className="mb-8 text-lg text-foreground/80">
          This will help us personalize your learning experience.
        </p>
      </div>

      <RadioGroup
        value={selectedRole ?? ""}
        onValueChange={setSelectedRole}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {roles.map((role) => {
          const image = PlaceHolderImages.find((img) => img.id === role.imageId);
          return (
            <Label
              key={role.id}
              htmlFor={role.id}
              className="cursor-pointer"
            >
              <Card className="h-full transition-all hover:shadow-lg hover:border-primary data-[state=checked]:border-primary data-[state=checked]:ring-2 data-[state=checked]:ring-primary">
                <CardHeader className="items-center text-center">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={80}
                      height={80}
                      className="mb-4 rounded-full"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <CardTitle>{role.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground">
                    {role.description}
                  </p>
                  <RadioGroupItem value={role.id} id={role.id} className="sr-only" />
                </CardContent>
              </Card>
            </Label>
          );
        })}
      </RadioGroup>

      <div className="mt-12 text-center">
        <Button
          size="lg"
          onClick={handleContinue}
          disabled={!selectedRole}
          className="font-bold"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
