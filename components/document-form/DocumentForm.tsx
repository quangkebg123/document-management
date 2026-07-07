"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { documentSchema, DocumentFormValues } from "./schema";

interface Props {
  defaultValues?: Partial<DocumentFormValues>;
  onSubmit: (data: DocumentFormValues) => void;
}

export default function DocumentForm({ defaultValues, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DocumentFormValues>({
    resolver: zodResolver(documentSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Code</label>

        <input {...register("code")} />

        <p>{errors.code?.message}</p>
      </div>

      <div>
        <label>Title</label>

        <input {...register("title")} />

        <p>{errors.title?.message}</p>
      </div>

      <div>
        <label>Category</label>

        <select {...register("category")}>
          <option value="">Select</option>
          <option value="HR">HR</option>
          <option value="IT">IT</option>
          <option value="Finance">Finance</option>
        </select>

        <p>{errors.category?.message}</p>
      </div>

      <div>
        <label>Status</label>

        <select {...register("status")}>
          <option value="ACTIVE">ACTIVE</option>
          <option value="INACTIVE">INACTIVE</option>
        </select>
      </div>

      <div>
        <label>Created By</label>

        <input {...register("createdBy")} />

        <p>{errors.createdBy?.message}</p>
      </div>

      <button type="submit">Save</button>
    </form>
  );
}
