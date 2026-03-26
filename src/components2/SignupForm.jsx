import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from "yup"

export default function SignupForm() {
    const signupSchema = yup.object({

        username: yup
            .string()
            .required("Username is required")
            .min(3, "username should have three characters")
            .max(50, "Username should not exceed 50 characters")
            .matches(/^[a-zA-Z0-9]+$/, "Only letters and numbers"),

        email: yup
            .string()
            .required("Email id is required")
            .email("Please enter valid email id"),
        password: yup
            .string()
            .required("Password is required")
            .min(8, "password should be 8 characters"),
        confirmpassword: yup
            .string()
            .required("Password is required")
            .min(8, "password should be 8 characters")
            .oneOf([yup.ref('password')], "Password doesn't match"),
        age: yup
            .number()
            .required("age is required")
            .min(18, "you must be atleast 18 years")
            .max(150, "Please enter valid age")
            .typeError("Age must be a"),
        gender: yup
            .string()
            .required("gender is required")
            .oneOf(["male", "female", "other"], "Enter valid gender"),

        profilepic: yup
            .mixed()
            .required("Profile is required")
            .test("file size", "file size should not exceed 1MB", (value) => {
                return (value && value[0] && value[0].size < 100000)
            })
            .test("fileType", "only JPEG, PNG, and JPG are allowed", (value) => {
                value && value[0] &&
                    ["image/jpeg", "image/jpg", "image/png"].includes(value[0].type)
            }),

        agreeterms: yup
            .boolean()
            .oneOf([true], "you must agree the conditions")





    })

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset } = useForm({
            resolver: yupResolver(signupSchema)
        });

    const onSubmit = async (data) => {
        console.log(data)
        await new Promise((resolve) => setTimeout(resolve, 2000))
        alert("form submitted")
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

                <form className="space-y-4" onSubmit={handleSubmit()}>

                    <div>
                        <label className="block text-sm font-medium mb-1">Username</label>
                        <input
                            type="text" {...register("username")}
                            placeholder="Username"
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-red-500">{errors.username && errors.username.message}</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email" {...register("email")}
                            placeholder="Email"
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-red-500">{errors.email && errors.email.message}</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password" {...register("password")}
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-red-500">{errors.password && errors.password.message}</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Confirm Password
                        </label>
                        <input
                            type="password" {...register("confirmpassword")}
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-red-500">{errors.confirmpassword && errors.confirmpassword.message}</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Age</label>
                        <input
                            type="number" {...register("age")}
                            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <p className="text-red-500">{errors.age && errors.age.message}</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Gender</label>
                        <select className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" {...register("gender")}>
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                        <p className="text-red-500">{errors.gender && errors.gender.message}</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Profile Picture
                        </label>
                        <input
                            type="file" {...register("profilepic")}
                            accept="image/jpeg,image/jpg,image/png"
                            className="w-full"
                        />
                        <p className="text-red-500">{errors.profilepic && errors.profilepic.message}</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <input type="checkbox" className="accent-blue-600" {...register("agreeterms")} />
                        <label className="text-sm">
                            I agree to the{" "}
                            <a href="#" className="text-blue-600 underline">
                                Terms and conditions
                            </a>
                        </label>
                        <p className="text-red-500">{errors.agreeterms && errors.agreeterms.message}</p>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="reset" onClick={() => reset()}
                            className="w-1/2 bg-gray-300 hover:bg-gray-400 py-2 rounded-lg"
                        >
                            Reset Form
                        </button>

                        <button
                            type="submit" disabled={isSubmitting}
                            className="w-1/2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
                        >
                            {isSubmitting ? "Create account" : "Sign Up"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}