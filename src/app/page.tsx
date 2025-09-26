import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="order-2 text-center md:order-1 md:text-left">
          <h1 className="mb-4 font-headline text-4xl font-bold tracking-tight text-primary md:text-5xl lg:text-6xl">
            SignSpeak AI
          </h1>
          <p className="mb-8 text-lg text-foreground/80 md:text-xl">
            Bridging worlds, one sign at a time. Your journey to mastering Gujarati Sign Language starts here.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
            <Button asChild size="lg" className="font-bold">
              <Link href="/role-selection">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-bold">
              <Link href="/lessons">Learn More</Link>
            </Button>
          </div>
        </div>
        <div className="order-1 md:order-2">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              width={600}
              height={400}
              className="mx-auto rounded-xl object-cover shadow-2xl"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
        </div>
      </div>
    </div>
  );
}
