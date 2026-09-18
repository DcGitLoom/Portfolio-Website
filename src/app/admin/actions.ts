"use server";

import { revalidatePath } from "next/cache";
import { isAdmin, signIn, signOut } from "@/auth";
import { STATUSES, setStatus, type Status } from "@/lib/db";

export async function startSignIn() {
  await signIn("google", { redirectTo: "/admin" });
}

export async function endSession() {
  await signOut({ redirectTo: "/admin" });
}

export async function updateStatus(formData: FormData) {
  // A server action is its own public endpoint. That the page which rendered
  // this form was authorised says nothing about who is calling the action, so
  // it checks for itself.
  if (!(await isAdmin())) throw new Error("Not authorised");

  const id = Number(formData.get("id"));
  const status = String(formData.get("status"));
  if (!Number.isInteger(id) || !STATUSES.includes(status as Status)) {
    throw new Error("Bad request");
  }

  await setStatus(id, status as Status);
  revalidatePath("/admin");
}
