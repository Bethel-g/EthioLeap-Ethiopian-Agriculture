"use client";

import { useApi } from "@/hooks/useApi";
import { Project } from "@/lib/types";
import { PageLoader } from "@/components/ui/Spinner";
import Link from "next/link";

export default function ProjectsPage() {
  const { data: projects, isLoading } = useApi<Project[]>("/api/Projects");

  if (isLoading) return <PageLoader />;

  return (
    <>
      <section className="bg-gradient-to-br from-green-900 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Projects</h1>
          <p className="text-green-100 text-lg max-w-2xl">
            International hydroponic cultivation projects driving sustainable
            agriculture.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects?.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all group"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                  <svg
                    className="w-16 h-16 text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="p-6">
                  {project.location && (
                    <p className="text-xs text-green-600 font-medium mb-1">
                      📍 {project.location}
                    </p>
                  )}
                  <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-gray-600 line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
            {projects && projects.length === 0 && (
              <div className="col-span-full text-center py-12 text-gray-500">
                No projects available yet.
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
