"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
import { generateSigns, type FormState } from "../actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Loader2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

const initialState: FormState = {
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="font-bold">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        "Generate Signs"
      )}
    </Button>
  );
}

export function TextToSignForm() {
  const [state, formAction] = useFormState(generateSigns, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  
  useEffect(() => {
    if (state.message === "Success!") {
        formRef.current?.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction}>
      <CardContent className="space-y-4">
        <Textarea
          name="text"
          placeholder="e.g., નમસ્તે"
          rows={3}
          required
          defaultValue={state.fields?.text}
        />
        {state.issues && (
          <div className="text-sm font-medium text-destructive">
            {state.issues.join(", ")}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        <SubmitButton />
        {state.message && state.message !== "Success!" && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
        )}
        {state.signImageUrls && state.signImageUrls.length > 0 && (
          <div className="w-full">
            <h3 className="mb-4 text-lg font-semibold">Generated Signs:</h3>
            <div className="flex flex-wrap gap-4 rounded-lg border bg-muted p-4">
              {state.signImageUrls.map((url, index) => (
                <div key={index} className="flex flex-col items-center">
                  <Image
                    src={url}
                    alt={`Generated sign ${index + 1}`}
                    width={100}
                    height={100}
                    className="rounded-md bg-white object-cover shadow-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </form>
    </form>
  );
}
