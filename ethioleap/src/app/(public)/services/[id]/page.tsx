"use client";

import { useApi } from "@/hooks/useApi";
import { Service } from "@/lib/types";
import { PageLoader } from "@/components/ui/Spinner";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ServiceDetailPage() {
  const params = useParams();
  const { data: service, isLoading } = useApi<Service>(
    `/api/Services/${params.id}`
  );

  if (isLoading) return <PageLoader />;
  if (!service)
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-gray-500">
        Service not found.
      </div>
    );

  return (
    <>
      <section className="bg-gradient-to-br from-green-900 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="text-green-200 hover:text-white text-sm mb-4 inline-flex items-center"
          >
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Services
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mt-2">
            {service.title}
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 leading-relaxed text-lg">
              {service.description}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
