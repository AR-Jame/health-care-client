"use client"
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { registerPatient } from "@/services/auth/registerPatient";
import Link from "next/link";
import { useActionState } from "react";

const RegisterForm = () => {

    const [state, formAction, isPending] = useActionState(registerPatient, null)

    console.log({ state, isPending });
    return (
        <form action={formAction}>
            <FieldGroup>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <Field>
                        <FieldLabel htmlFor="name">Full Name</FieldLabel>
                        <Input required id="name" name="name" type="text" placeholder="John Doe" />
                    </Field>
                    {/* email */}
                    <Field>
                        <FieldLabel htmlFor="email">Email</FieldLabel>
                        <Input required
                            id="email"
                            name="email"
                            type="email"
                            placeholder="m@example.com"
                        />
                    </Field>

                    {/* Password */}
                    <Field>
                        <FieldLabel htmlFor="password">Password</FieldLabel>
                        <Input required id="password" name="password" type="password" />

                    </Field>
                    {/* Confirm Password */}
                    <Field>
                        <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
                        <Input required
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                        />

                    </Field>

                    {/* Address */}
                    <Field className="md:col-span-2">
                        <FieldLabel htmlFor="address">Address</FieldLabel>
                        <Input required
                            id="address"
                            name="address"
                            type="text"
                            placeholder="123 Main St"
                        />
                    </Field>

                </div>
                <FieldGroup className="mt-4">
                    <Field>
                        <Button type="submit" disabled={isPending}>{isPending ? "Creating account..." : "Register"}</Button>

                        <FieldDescription className="px-6 text-center">
                            Already have an account?{" "}
                            <Link href="/login" className="text-blue-600 hover:underline">
                                Sign in
                            </Link>
                        </FieldDescription>
                    </Field>
                </FieldGroup>
            </FieldGroup>
        </form>
    );
};

export default RegisterForm;