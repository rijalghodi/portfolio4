"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { LoaderCircle, Send, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { contactEmail } from "@/data/contact";
import { useIsMobile } from "@/hooks/use-mobile";

import { StarHeading } from "../sections/star-heading";
import { Button } from "../ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { SocialLinks } from "./social-links";

const contactFormSchema = z.object({
  name: z.string({ required_error: "Name is required" }).min(1, "Name is required"),
  email: z
    .string({ required_error: "Email is required" })
    .email("Please enter a valid email address"),
  message: z.string({ required_error: "Message is required" }).min(1, "Message is required"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function ContactForm({
  isOpen,
  onOpenChange,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const isMobile = useIsMobile();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (data: ContactFormValues) => {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }
    },
    onSuccess: () => {
      form.reset();
      setSubmitError(null);
      toast.success("Message sent!", {
        description: "Thank you for reaching out. I'll get back to you as soon as possible.",
        duration: 15000,
      });
    },
    onError: () => {
      toast.error("Failed to send.", {
        duration: 5000,
      });
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    try {
      setSubmitError(null);
      await mutateAsync(data);
    } catch (error) {
      setSubmitError((error as Error).message);
    }
  };

  return (
    <Drawer
      open={isOpen}
      onOpenChange={onOpenChange}
      dismissible={!isMobile}
      setBackgroundColorOnScale
    >
      <DrawerContent className="max-h-[100%] lg:h-[550px]">
        <div className="relative z-50 flex flex-col gap-2 w-full max-w-screen-sm mx-auto px-6 pb-6 overflow-y-auto">
          <div className="block absolute top-4 right-4">
            <Button variant="ghost" size="icon" className="" onClick={() => onOpenChange(false)}>
              <X />
            </Button>
          </div>
          <DrawerHeader className="px-0">
            <DrawerTitle className="mt-4">
              <StarHeading title="Contact Me" className="text-center sm:text-left" />
              {submitError && (
                <p className="text-destructive mt-2 text-sm text-left">{submitError}</p>
              )}
            </DrawerTitle>
          </DrawerHeader>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="col-span-2 md:col-span-1">
                    <FormLabel>Your Name</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Your name" className="w-full" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="col-span-2 md:col-span-1">
                    <FormLabel>Your Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="Your email" className="w-full" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="col-span-2">
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="What would you like to discuss?"
                        className="w-full"
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="col-span-2 py-2">
                <div className="flex gap-4 gap-y-3 flex-col-reverse sm:flex-row">
                  <DrawerClose asChild>
                    <Button variant="secondary" size="lg" radius="full" className="w-full">
                      Cancel
                    </Button>
                  </DrawerClose>
                  <Button
                    size="lg"
                    radius="full"
                    className="w-full"
                    type="submit"
                    disabled={isPending}
                  >
                    {isPending ? (
                      <LoaderCircle className="animate-spin mr-2" />
                    ) : (
                      <Send className="mr-2" />
                    )}
                    Send
                  </Button>
                </div>
              </div>
            </form>
          </Form>
          <div className="flex flex-col items-center gap-3">
            <p className="text-sm text-muted-foreground text-center">
              Or kindly send an email to{" "}
              <a className="hover:underline underline-offset-2" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
            </p>
            <SocialLinks />
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
