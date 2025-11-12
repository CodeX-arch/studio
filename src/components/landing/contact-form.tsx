
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import { Mail, Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "@/lib/actions";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { AnimatedWrapper } from "../shared/animated-wrapper";

const initialState = {
  message: "",
  errors: {},
  isSuccess: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto bg-primary hover:bg-primary/90 btn-glow-coral transition-all transform hover:scale-105">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" /> Send Message
        </>
      )}
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if(state.isSuccess) {
        toast({
            title: "Success!",
            description: state.message,
        });
        formRef.current?.reset();
      } else if (state.errors) {
         toast({
            title: "Error",
            description: state.message,
            variant: "destructive",
        });
      }
    }
  }, [state, toast]);

  return (
    <SectionWrapper id="contact" className="py-20 md:py-32 bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedWrapper>
            <div className="max-w-xl mx-auto text-center">
            <Mail className="mx-auto h-12 w-12 text-primary mb-4" />
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Get In Touch
            </h2>
            <p className="mt-4 text-muted-foreground">
                Have a project in mind or just want to say hello? Drop me a line.
            </p>
            </div>
        </AnimatedWrapper>
        
        <AnimatedWrapper>
            <form
            ref={formRef}
            action={formAction}
            className="mt-12 max-w-xl mx-auto space-y-6"
            >
            <div className="space-y-2">
                <Input
                id="name"
                name="name"
                type="text"
                placeholder="Your Name"
                aria-label="Your Name"
                className="transition-all duration-300 focus:shadow-[0_0_15px_hsl(var(--primary)/0.5)]"
                />
                {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
            </div>
            <div className="space-y-2">
                <Input
                id="email"
                name="email"
                type="email"
                placeholder="Your Email"
                aria-label="Your Email"
                className="transition-all duration-300 focus:shadow-[0_0_15px_hsl(var(--primary)/0.5)]"
                />
                 {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email[0]}</p>}
            </div>
            <div className="space-y-2">
                <Textarea
                id="message"
                name="message"
                placeholder="Your Message"
                aria-label="Your Message"
                rows={5}
                className="transition-all duration-300 focus:shadow-[0_0_15px_hsl(var(--primary)/0.5)]"
                />
                 {state.errors?.message && <p className="text-sm text-destructive">{state.errors.message[0]}</p>}
            </div>
            <div className="flex justify-end">
                <SubmitButton />
            </div>
            </form>
        </AnimatedWrapper>
      </div>
    </SectionWrapper>
  );
}
