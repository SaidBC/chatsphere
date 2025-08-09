"use client";

import ErrorText from "@/components/ErrorText";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import generateTokenSchema from "@/lib/schemas/generateTokenSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function GenerateTokenForm() {
  const {
    handleSubmit,
    register,
    formState: { errors, isLoading },
    setError,
  } = useForm({
    resolver: zodResolver(generateTokenSchema),
  });
  return (
    <form>
      <div className="grid gap-6">
        <div className="grid gap-2">
          <Label htmlFor="name">Token Name</Label>
          <Input
            {...register("name")}
            id="name"
            type="text"
            placeholder="My first token"
          />
          {errors.name && (
            <ErrorText message={errors.name.message || "Invalid email"} />
          )}
        </div>
        <Button disabled={isLoading} type="submit" className="w-full">
          Generate
        </Button>
      </div>
    </form>
  );
}
