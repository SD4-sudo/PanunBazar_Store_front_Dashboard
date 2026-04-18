import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import Form from '../../../components/form/Form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '../../../components/ui/form';
import { Input } from '../../../components/ui/input';
import { Checkbox } from '../../../components/ui/checkbox';
import { Button } from '../../../components/ui/button';
import { APP_ROUTES } from '../../../core/routes/routes';

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const navigate = useNavigate();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    console.log("Validated form data ready for API:", data);
    navigate(APP_ROUTES.AUTH.SELECT_STORE);
  };

  return (
    <Form form={form} onSubmit={onSubmit} className="space-y-5">
      
      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem className="space-y-2">
            <FormLabel className="text-[#020C04] font-semibold">Email Address</FormLabel>
            <FormControl>
              <Input 
                placeholder="admin@panunbazar.com" 
                className="focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8]" 
                {...field} 
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="password"
        render={({ field }) => (
          <FormItem className="space-y-2">
            <div className="flex items-center justify-between">
              <FormLabel className="text-[#020C04] font-semibold">Password</FormLabel>
              <a href="#" className="text-sm font-semibold text-[#49724B] hover:text-[#2B4E31] transition-colors hover:underline">
                Forgot password?
              </a>
            </div>
            <FormControl>
              <Input 
                type="password" 
                placeholder="••••••••" 
                className="focus-visible:ring-[#49724B] border-[#D5DFCF] bg-[#F8FAF8]" 
                {...field} 
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="rememberMe"
        render={({ field }) => (
          <FormItem className="flex flex-row items-start space-x-2 space-y-0 pt-1 pb-2">
            <FormControl>
              <Checkbox 
                checked={field.value}
                onCheckedChange={field.onChange}
                className="border-[#A3BA9C] data-[state=checked]:bg-[#49724B] data-[state=checked]:text-white data-[state=checked]:border-[#49724B]" 
              />
            </FormControl>
            <div className="space-y-1 leading-none">
              <FormLabel className="text-sm font-medium text-[#132A1A]/80 cursor-pointer">
                Remember me for 30 days
              </FormLabel>
            </div>
          </FormItem>
        )}
      />

      <Button type="submit" className="w-full bg-[#49724B] hover:bg-[#2B4E31] text-white font-bold py-6 text-md transition-all shadow-md hover:shadow-lg">
        Sign In to Dashboard
      </Button>

      {/* Added Registration Link Here */}
      <div className="text-center mt-4">
        <span className="text-sm text-[#132A1A]/70">Don't have an account? </span>
        <Link to={APP_ROUTES.AUTH.REGISTER} className="text-sm font-bold text-[#49724B] hover:text-[#2B4E31] hover:underline transition-colors">
          Register Here
        </Link>
      </div>
    </Form>
  );
}