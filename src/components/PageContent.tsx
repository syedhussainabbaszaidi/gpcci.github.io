"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface PageContentProps {
  html: string;
  bodyClass: string;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const IMG_EXT_RE = /\.(jpe?g|png|gif|webp|svg)(\?.*)?$/i;
const DOC_EXT_RE = /\.(pdf|docx?|xlsx?|pptx?|zip)(\?.*)?$/i;

export default function PageContent({ html, bodyClass }: PageContentProps) {
  const mainRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useEffect(() => {
    document.body.className = bodyClass || "";
  }, [bodyClass]);

  // Intercept internal links inside static page HTML for instant Next.js SPA navigation
  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const target = (e.target as HTMLElement | null)?.closest("a");
    if (!target) return;
    if (target.target === "_blank" || target.hasAttribute("download")) return;

    const href = target.getAttribute("href");
    if (!href) return;
    if (
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("#") ||
      href.includes("/assets/") ||
      IMG_EXT_RE.test(href) ||
      DOC_EXT_RE.test(href)
    ) {
      return;
    }

    if (href.startsWith("/")) {
      e.preventDefault();
      const targetPath =
        BASE_PATH && href.startsWith(BASE_PATH + "/")
          ? href.slice(BASE_PATH.length)
          : BASE_PATH && href === BASE_PATH
            ? "/"
            : href;
      router.push(targetPath);
    }
  };

  return (
    <main
      id="main"
      role="main"
      ref={mainRef}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
