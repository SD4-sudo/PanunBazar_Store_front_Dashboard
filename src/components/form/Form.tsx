import React from 'react';
import { FieldValues, UseFormReturn } from 'react-hook-form';
import { Form as UIForm } from '../ui/form'; 

interface UniversalFormProps<TFieldValues extends FieldValues> 
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  form: UseFormReturn<TFieldValues>;
  onSubmit: (data: TFieldValues) => void;
  children: React.ReactNode;
}

export default function Form<TFieldValues extends FieldValues>({ 
  form, 
  onSubmit, 
  children, 
  className = '', 
  ...props 
}: UniversalFormProps<TFieldValues>) {
  return (
    <UIForm {...form}>
      <form 
        onSubmit={form.handleSubmit(onSubmit)} 
        className={`w-full ${className}`} 
        {...props}
      >
        {children}
      </form>
    </UIForm>
  );
}