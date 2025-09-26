"use server";

import { z } from "zod";
import { textToSignConversion } from "@/ai/flows/text-to-sign-conversion";

const formSchema = z.object({
  text: z.string().min(1, "Please enter some text.").max(200, "Text must be 200 characters or less."),
});

export interface FormState {
  message: string;
  signImageUrls?: string[];
  fields?: Record<string, string>;
  issues?: string[];
}

export async function generateSigns(
  prevState: FormState,
  data: FormData
): Promise<FormState> {
  const formData = Object.fromEntries(data);
  const parsed = formSchema.safeParse(formData);

  if (!parsed.success) {
    const issues = parsed.error.issues.map((issue) => issue.message);
    return {
      message: "Invalid form data",
      issues,
      fields: {
        text: formData.text as string,
      }
    };
  }
  
  try {
    const result = await textToSignConversion({ inputText: parsed.data.text });

    if (result.signImageUrls && result.signImageUrls.length > 0) {
      return {
        message: "Success!",
        signImageUrls: result.signImageUrls,
      };
    } else {
      return {
        message: "Could not generate signs for the given text. Please try again.",
        fields: parsed.data,
      };
    }
  } catch (error) {
    console.error("AI Error:", error);
    return {
      message: "An unexpected error occurred. Please try again later.",
      fields: parsed.data,
    };
  }
}
