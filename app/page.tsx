"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [login, setLogin] = useState(true);
  const [msg, setMsg] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const submit = async (e:any) => {
    e.preventDefault();

    const endpoint = login ? "login" : "register";

    const res = await fetch(`http://localhost:3001/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await res.text();
    setMsg(data);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950">
      <Card className="w-[400px] rounded-2xl shadow-xl">
        <CardContent className="p-8 space-y-5">
          <h1 className="text-3xl font-bold text-center">
            {login ? "Login" : "Register"}
          </h1>

          <form onSubmit={submit} className="space-y-4">
            <Input
              placeholder="Email"
              type="email"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <Input
              placeholder="Password"
              type="password"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            <Button className="w-full">
              {login ? "Login" : "Register"}
            </Button>
          </form>

          <p className="text-center text-green-500">{msg}</p>

          <p
            onClick={() => setLogin(!login)}
            className="text-center text-blue-500 cursor-pointer"
          >
            {login ? "Create Account" : "Have Account?"}
          </p>
        </CardContent>
      </Card>
    </main>
  );
}