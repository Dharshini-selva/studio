import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic, Video } from "lucide-react";
import { TextToSignForm } from "./_components/text-to-sign-form";

export default function TranslatorPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-2 font-headline text-3xl font-bold text-primary md:text-4xl">
          Communication Translator
        </h1>
        <p className="text-lg text-foreground/80">
          Seamlessly convert between text, speech, and sign language.
        </p>
      </div>

      <Tabs defaultValue="text-to-sign" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="text-to-sign">Text to Sign</TabsTrigger>
          <TabsTrigger value="speech-to-text">Speech to Text</TabsTrigger>
          <TabsTrigger value="sign-to-text">Sign to Text</TabsTrigger>
        </TabsList>
        
        <TabsContent value="text-to-sign" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Text to Sign Language</CardTitle>
              <CardDescription>
                Enter Gujarati text to see the corresponding sign language images.
              </CardDescription>
            </CardHeader>
            <TextToSignForm />
          </Card>
        </TabsContent>
        
        <TabsContent value="speech-to-text" className="mt-6">
          <Card className="text-center">
            <CardHeader>
              <CardTitle>Speech to Text</CardTitle>
              <CardDescription>
                Convert your spoken words into text (Gujarati & English).
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-4 p-8">
              <Mic className="h-16 w-16 text-primary" />
              <p className="text-muted-foreground">Feature coming soon!</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sign-to-text" className="mt-6">
          <Card className="text-center">
            <CardHeader>
              <CardTitle>Sign to Text</CardTitle>
              <CardDescription>
                Use your webcam to translate sign language gestures into text.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-4 p-8">
              <Video className="h-16 w-16 text-primary" />
              <p className="text-muted-foreground">Feature coming soon!</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
