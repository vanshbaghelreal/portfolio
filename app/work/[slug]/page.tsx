import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  getNextProject,
  getProject,
  projects,
} from "@/content/projects";
import { profile } from "@/content/profile";
import { CaseStudy } from "@/components/projects/case-study";
import { CaseStudySkeleton } from "@/components/loading/project-skeleton";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return { title: "Project not found" };
  }

  const path = `/work/${project.slug}`;
  const title = `${project.title} — ${project.category}`;

  return {
    title,
    description: project.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: `${project.title} — ${project.category} | Vansh Baghel`,
      description: project.description,
      url: path,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${project.title} case study by Vansh Baghel`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Vansh Baghel`,
      description: project.description,
      images: ["/opengraph-image"],
    },
  };
}

async function CaseStudyContent({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const nextProject = getNextProject(slug);
  const siteUrl = profile.siteUrl.replace(/\/$/, "");
  const isSoftware = project.slug === "trazofy" || project.slug === "animation-studio";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": isSoftware ? "SoftwareApplication" : "CreativeWork",
    name: project.title,
    headline: `${project.title} — ${project.category}`,
    description: project.description,
    url: `${siteUrl}/work/${project.slug}`,
    ...(isSoftware
      ? {
          applicationCategory:
            project.slug === "trazofy" ? "BusinessApplication" : "MultimediaApplication",
          operatingSystem: project.slug === "trazofy" ? "Web" : "Desktop",
        }
      : {}),
    genre: project.category,
    creator: {
      "@type": "Person",
      name: profile.name,
      url: siteUrl,
    },
    ...(project.links.live ? { sameAs: [project.links.live] } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main-content">
        <CaseStudy
          project={project}
          nextProject={nextProject}
          total={projects.length}
        />
      </main>
    </>
  );
}

export default function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  return (
    <Suspense
      fallback={
        <main id="main-content">
          <CaseStudySkeleton />
        </main>
      }
    >
      <CaseStudyContent params={params} />
    </Suspense>
  );
}
