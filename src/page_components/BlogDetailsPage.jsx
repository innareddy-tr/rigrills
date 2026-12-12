"use client";

import ReadOnlyEditor from "@/components/tiptap-templates/simple/read-only-editor";
import Image from "next/image";
import SafeImage from "@/components/SafeImage";
import { useMemo } from "react";

// ---- Convert Tiptap JSON → HTML ----
function renderTiptapContent(json) {
  if (!json?.content) return "";

  const renderNode = (node) => {
    if (node.type === "paragraph") {
      const inner = (node.content || []).map(renderNode).join("");
      return `<p class="mb-4 leading-relaxed">${inner}</p>`;
    }

    if (node.type === "heading") {
      const level = node.attrs?.level || 2;
      const inner = (node.content || []).map(renderNode).join("");
      return `<h${level} class="mt-6 mb-3 font-semibold text-zinc-900">${inner}</h${level}>`;
    }

    if (node.type === "text") {
      let text = node.text;

      if (node.marks) {
        node.marks.forEach((mark) => {
          if (mark.type === "bold") text = `<strong>${text}</strong>`;
          if (mark.type === "italic") text = `<em>${text}</em>`;
          if (mark.type === "underline") text = `<u>${text}</u>`;
        });
      }

      return text;
    }

    return "";
  };

  return json.content.map(renderNode).join("");
}

// -----------------------------------------

export default function BlogDetailsPage({ blog }) {
  const {
    title,
    coverImage,
    author,
    createdAt,
    tags,
    readTime,
    content,
  } = blog;

  const htmlContent = useMemo(() => renderTiptapContent(content), [content]);

  return (
    <div className="bg-white min-h-screen">
      {/* Title + cover */}
      <section className="bg-paper pt-8 md:pt-14">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-3xl leading-[1.08] text-ink sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-ink/55">
            By {author} • {new Date(createdAt).toLocaleDateString()} • {readTime || 2} min read
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] bg-panel sm:aspect-[21/9]">
            <SafeImage src={coverImage} alt={title || "Cover image"} fill priority className="object-cover" />
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        {/* Tags */}
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-violet-50 border text-violet-700 text-xs"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Content */}
        <article
          className="prose prose-lg max-w-none prose-headings:text-zinc-900 prose-p:text-zinc-700"
        >
        <ReadOnlyEditor content={content}/>
        </article>
      </section>
    </div>
  );
}
