import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/card';
import RegisterForm from '../../modules/auth/components/RegisterForm';

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAF8] px-4 py-8">
      <Card className="w-full max-w-md shadow-xl border border-[#D5DFCF]/50 bg-white">
        <CardHeader className="space-y-2 text-center pb-6">
          <div className="flex justify-center mb-2">
            <div className="text-3xl font-bold tracking-tight">
              <span className="text-[#020C04]">Panun</span><span className="text-[#49724B]">Bazar</span>
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-[#020C04]">Create an Account</CardTitle>
          <CardDescription className="text-[#132A1A]/70 font-medium">
            Join the open-source commerce platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RegisterForm />
        </CardContent>
      </Card>
    </div>
  );
}