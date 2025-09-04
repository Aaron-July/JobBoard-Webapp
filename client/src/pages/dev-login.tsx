import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Lock, Code, Shield } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

const devLoginSchema = z.object({
  password: z.string().min(1, "Password is required"),
});

type DevLoginForm = z.infer<typeof devLoginSchema>;

export default function DevLogin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<DevLoginForm>({
    resolver: zodResolver(devLoginSchema),
    defaultValues: {
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (data: DevLoginForm) => {
      const response = await fetch("/api/dev/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: data.password, // Use password as username for backward compatibility
          password: data.password,
        }),
      });
      
      if (!response.ok) {
        throw new Error("Login failed");
      }
      
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Developer Access Granted",
        description: "Welcome to the CMS dashboard.",
      });
      setLocation("/dev-access/dashboard");
    },
    onError: (error: any) => {
      console.error("Dev login error:", error);
      toast({
        title: "Access Denied",
        description: "Invalid developer password. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: DevLoginForm) => {
    setIsLoading(true);
    await loginMutation.mutateAsync(data);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5QzkyQUMiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iNCIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
      
      <Card className="w-full max-w-md relative backdrop-blur-lg bg-black/40 border-purple-500/20 shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-3 rounded-full bg-purple-500/20 border border-purple-500/30">
              <Code className="w-8 h-8 text-purple-300" />
            </div>
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-white">Developer Access</CardTitle>
            <p className="text-purple-200 mt-2">
              Enter your developer credentials to access the CMS
            </p>
          </div>
        </CardHeader>
        
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-purple-200 flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Developer Password
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="password"
                        placeholder="Enter developer password"
                        className="bg-black/50 border-purple-500/30 text-white placeholder:text-purple-300/50 focus:border-purple-400"
                        data-testid="input-dev-password"
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />
              
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 transition-all duration-200 shadow-lg hover:shadow-purple-500/25"
                disabled={isLoading}
                data-testid="button-dev-login"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Authenticating...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Access CMS
                  </div>
                )}
              </Button>
            </form>
          </Form>
          
          <div className="mt-6 text-center">
            <Button
              variant="ghost"
              onClick={() => setLocation("/")}
              className="text-purple-300 hover:text-white hover:bg-purple-500/20"
              data-testid="button-back-home"
            >
              ← Back to JobConnect
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}