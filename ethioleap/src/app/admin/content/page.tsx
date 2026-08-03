"use client";

import { useState, useEffect } from "react";
import { useApi } from "@/hooks/useApi";
import { SiteContent, SiteContentDto } from "@/lib/types";
import api from "@/lib/api";
import PageHeader from "@/components/admin/PageHeader";
import { PageLoader } from "@/components/ui/Spinner";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

const sections = [
  "hero",
  "about",
  "mission",
  "vision",
  "services",
  "stats",
  "why",
  "newsletter",
  "footer",
  "cta",
  "visit",
  "contact",
];

export default function AdminContentPage() {
  const { data: contents, isLoading, refetch } = useApi<SiteContent[]>("/api/Content");
  const [editItems, setEditItems] = useState<SiteContent[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [activeSection, setActiveSection] = useState(sections[0]);

  useEffect(() => {
    if (contents) setEditItems(contents);
  }, [contents]);

  const filteredItems = editItems.filter((item) => item.section === activeSection);

  const updateItem = (id: number, value: string) => {
    setEditItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, value } : item))
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const dtos: SiteContentDto[] = editItems.map((item) => ({
        id: item.id,
        key: item.key,
        value: item.value,
        section: item.section,
        imageUrl: item.imageUrl,
        contentType: item.contentType,
      }));
      await api.put("/api/Content/bulk", dtos);
      refetch();
    } catch {
      alert("Failed to save content");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Site Content" />
        <Button onClick={handleSave} isLoading={isSaving}>
          Save Changes
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {sections.map((section) => (
          <button
            key={section}
            onClick={() => setActiveSection(section)}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              activeSection === section
                ? "bg-green-600 text-white"
                : "bg-white text-gray-600 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            {section.charAt(0).toUpperCase() + section.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-gray-200 p-4 space-y-2"
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-gray-400 bg-gray-50 px-2 py-1 rounded">
                {item.key}
              </span>
              {item.contentType && (
                <span className="text-xs text-gray-400">
                  ({item.contentType})
                </span>
              )}
            </div>
            {item.contentType === "textarea" || item.value.length > 100 ? (
              <Textarea
                value={item.value}
                onChange={(e) => updateItem(item.id, e.target.value)}
                rows={3}
              />
            ) : (
              <Input
                value={item.value}
                onChange={(e) => updateItem(item.id, e.target.value)}
              />
            )}
            {item.imageUrl !== undefined && (
              <Input
                label="Image URL"
                value={item.imageUrl || ""}
                onChange={(e) =>
                  setEditItems((prev) =>
                    prev.map((it) =>
                      it.id === item.id ? { ...it, imageUrl: e.target.value } : it
                    )
                  )
                }
                placeholder="https://..."
              />
            )}
          </div>
        ))}
        {filteredItems.length === 0 && (
          <p className="text-sm text-gray-500 text-center py-8">
            No content items for this section.
          </p>
        )}
      </div>
    </div>
  );
}
