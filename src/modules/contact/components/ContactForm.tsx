import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import Form from '../../../components/form/Form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '../../../components/ui/form';
import { Input } from '../../../components/ui/input';
import { Textarea } from '../../../components/ui/textarea';
import { Button } from '../../../components/ui/button';

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    console.log("Contact form submitted:", data);
    // Add your API call to send the email here
    alert("Message sent successfully!");
    form.reset();
  };

  return (
    <Form form={form} onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[#020C04] font-semibold">Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" className="focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[#020C04] font-semibold">Email Address</FormLabel>
              <FormControl>
                <Input placeholder="hello@example.com" className="focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="subject"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-[#020C04] font-semibold">Subject</FormLabel>
            <FormControl>
              <Input placeholder="How can we help you?" className="focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8]" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="message"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-[#020C04] font-semibold">Message</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="Tell us more about your inquiry..." 
                className="min-h-[150px] focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8] resize-none" 
                {...field} 
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <Button type="submit" className="w-full md:w-auto px-8 bg-[#49724B] hover:bg-[#2B4E31] text-white font-bold py-6 text-md transition-all shadow-md hover:shadow-lg">
        Send Message
      </Button>
    </Form>
  );
}