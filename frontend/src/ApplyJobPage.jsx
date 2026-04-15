import React from 'react'
import { useActionState } from 'react';
import { NavLink, useParams } from 'react-router-dom';




export default function ApplyJobPage() {
    const username = localStorage.getItem("username");
    const [result, formAction, isPending] = useActionState(applyJobAction, null, {
        withPending: true
    });

    const { jobId } = useParams();
    const userId = localStorage.getItem("userId");

    async function applyJobAction(_, formData) {
        // const json = Object.fromEntries(formData);


        const res = await fetch('http://127.0.0.1:8000/apply', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                job: jobId,
                applicant: userId
            })
        });

        const data = await res.json();
        if (res.ok) {
            return { message: data.message, success: true }
        }
        return { message: data.message, success: false }



        // return data.message || "Login Failed"

    }


    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">

            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                    <h1 className="text-xl font-bold text-purple-600 tracking-wide">HireHub</h1>

                    <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
                        <a href="#" className="hover:text-purple-600">Jobs</a>
                        <a href="#" className="hover:text-purple-600">Companies</a>
                        <a href="#" className="hover:text-purple-600">My Applications</a>
                    </nav>

                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">Hello, {username}</span>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 text-sm font-semibold text-gray-800">
                            {username ? username[0].toUpperCase() : "U"}
                        </div>
                    </div>
                </div>
            </header>

            <main className="min-h-[calc(100vh-140px)] px-4">

                <div className="max-w-7xl mx-auto pt-6">
                    <NavLink
                        to="/jobs"
                        className="inline-flex items-center gap-2 mb-4
               text-sm font-medium text-purple-600
               hover:text-purple-600 hover:underline"
                    >
                        ← Back to Jobs
                    </NavLink>
                </div>

                <div className="flex items-center justify-center py-10">
                    <div className="w-full max-w-md rounded-lg border bg-white p-6">

                        <h2 className="text-lg font-semibold text-gray-900">
                            Apply for this job
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Your profile will be shared with the recruiter
                        </p>

                        <form action={formAction} className="mt-5 space-y-4">

                            <button
                                type="submit"
                                className="w-full rounded-lg bg-purple-600 py-2.5
                                font-semibold text-white
                                hover:bg-purple-700 transition duration-200 shadow-sm"
                            >
                                {isPending ? "Applying" : "Apply Now"}
                            </button>



                            {result && <p className={`text-center text-sm ${result.success ? "text-green-600" : "text-red-600"}`}>
                                {result.message}
                            </p>}



                        </form>
                    </div>
                </div>

            </main>

            <footer className="border-t bg-white">
                <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-500">
                    © 2026 HireHub.com | All rights reserved
                </div>
            </footer>

        </div>
    )
}
