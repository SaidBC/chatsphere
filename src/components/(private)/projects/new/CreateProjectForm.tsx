"use client";
import ErrorText from "@/components/ErrorText";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import createProjectSchema from "@/lib/schemas/createProjectSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import ServerSwitcher from "./ServerSwitcher";
import { Button } from "@/components/ui/button";
import z from "zod";
import apiAxios from "@/lib/apiAxios";
import { CreateProjectResponse, FieldsErrorResponse } from "@/types";
import { AxiosError, isAxiosError } from "axios";

const servers = [
  {
    location: "Spain - Seville",
    flag: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Spain.svg",
  },
];

export default function CreateProjectForm() {
  const {
    handleSubmit,
    register,
    formState: { errors, isLoading },
    setError,
  } = useForm({
    resolver: zodResolver(createProjectSchema),
  });
  const onSubmit = async function (data: z.output<typeof createProjectSchema>) {
    try {
      const response = await apiAxios.post<CreateProjectResponse>(
        "/projects",
        data,
        {
          withCredentials: true,
        }
      );
      if (!response.data.success)
        setError("root", { message: response.data.errors.root });
    } catch (error) {
      if (isAxiosError<FieldsErrorResponse>(error)) {
        if (error.response)
          setError("root", { message: error.response.data.errors.root });
      }
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-6">
        <div className="grid gap-2">
          <Label htmlFor="workspace">Workspace</Label>
          <Input
            defaultValue="My workspace"
            disabled
            id="workspace"
            type="text"
            placeholder="m@example.com"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="name">Project's name</Label>
          <Input {...register("name")} id="name" type="text" />
          {errors.name && (
            <ErrorText message={errors.name.message || "Invalid email"} />
          )}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="server">Project's deployed server</Label>
          <ServerSwitcher servers={servers} />
          <input type="hidden" />
        </div>
        <Button disabled={isLoading} type="submit" className="self-end ">
          Create Project
        </Button>
      </div>
    </form>
  );
}
