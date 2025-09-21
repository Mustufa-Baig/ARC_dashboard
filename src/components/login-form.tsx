import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React, {useState} from 'react';

import {useNavigate} from 'react-router-dom';

export default function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const HandleSubmit= async (event) =>{
    event.preventDefault();
    
    setLoading(true)

    const formDetails= new URLSearchParams();
    formDetails.append('username',username);
    formDetails.append('password',password);

    try {
      const response = await fetch('http://localhost:8000/token',{
        method:'POST',
        headers:{
          'Content-Type':'application/x-www-form-urlencoded',
        },
        body:formDetails,
      });
      setLoading(false);

      if (response.ok){
        const data= await response.json();
        localStorage.setItem('token',data.access_token);
        navigate('/home');
      } else {
        const errorData= await response.json();
        setError(errorData.detail||'Authentication Failed!');
      }
    } catch (error){
      setLoading(false);
      console.log(error)
      setError('An error occured. Please try again later.')
    }
  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle><h1 className="cg scroll-m-20 text-3xl tracking-tight cg font-light text-balance">ARC Dashboard Login</h1></CardTitle>
          <CardDescription>
            Login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={HandleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="email">Username</Label>
                <Input
                  id="email"
                  value={username}
                  placeholder="username"
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input 
                  id="password"
                  value={password} 
                  type="password" 
                  onChange={(e) => setPassword(e.target.value)} 
                  required
                />
              </div>
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full">
                  Login
                </Button>
                {error && <p style={{color:'red'}}>{error}</p>}
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{" "}
              <a href="#" className="underline underline-offset-4">
                Sign up
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


