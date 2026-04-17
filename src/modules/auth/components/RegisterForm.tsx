import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import Form from '../../../components/form/Form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '../../../components/ui/form';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';
import { APP_ROUTES } from '../../../core/routes/routes';

// Removed countryCode from schema
const registerSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"], 
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const navigate = useNavigate();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (data: RegisterFormValues) => {
    console.log("New user data ready for API:", data);
    navigate(APP_ROUTES.AUTH.LOGIN); 
  };

  return (
    <Form form={form} onSubmit={onSubmit} className="space-y-4">
      
      {/* Name Grid */}
      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[#020C04] font-semibold">First Name</FormLabel>
              <FormControl>
                <Input placeholder="John" className="focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="lastName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[#020C04] font-semibold">Last Name</FormLabel>
              <FormControl>
                <Input placeholder="Doe" className="focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-[#020C04] font-semibold">Email Address</FormLabel>
            <FormControl>
              <Input placeholder="admin@panunbazar.com" className="focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8]" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Simplified Phone Number */}
      <FormField
        control={form.control}
        name="phone"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-[#020C04] font-semibold">Phone Number</FormLabel>
            <FormControl>
              <Input placeholder="+91 98765 43210" className="focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8]" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="password"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-[#020C04] font-semibold">Password</FormLabel>
            <FormControl>
              <Input type="password" placeholder="••••••••" className="focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8]" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="confirmPassword"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-[#020C04] font-semibold">Confirm Password</FormLabel>
            <FormControl>
              <Input type="password" placeholder="••••••••" className="focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8]" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <Button type="submit" className="w-full bg-[#49724B] hover:bg-[#2B4E31] text-white font-bold py-6 text-md mt-4 transition-all shadow-md hover:shadow-lg">
        Create Account
      </Button>

      <div className="text-center mt-4">
        <span className="text-sm text-[#132A1A]/70">Already have an account? </span>
        <Link to={APP_ROUTES.AUTH.LOGIN} className="text-sm font-bold text-[#49724B] hover:text-[#2B4E31] hover:underline transition-colors">
          Sign In
        </Link>
      </div>
    </Form>
  );
}