import { ImageResponse } from "next/og";
import { caseStudies, getCaseStudy, profile } from "@/data/portfolio";

export const alt = "Case study by Madhur Jain, product manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export default async function CaseStudyImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div style={{ background: "#050505", color: "#ffffff", display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", padding: "64px 72px", width: "100%" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ display: "flex", fontSize: 40 }}>{profile.name}</div>
          <div style={{ color: "#a1a1aa", display: "flex", fontSize: 24 }}>{caseStudy.company}</div>
        </div>
        <div style={{ display: "flex", fontSize: 58, letterSpacing: "-0.03em", lineHeight: 1.08, maxWidth: "1000px" }}>
          {caseStudy.title}
        </div>
        <div style={{ borderTop: "1px solid #3f3f46", display: "flex", gap: "56px", paddingTop: "26px", width: "100%" }}>
          {caseStudy.metrics.map((metric) => (
            <div key={metric.label} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ display: "flex", fontSize: 38 }}>{metric.value}</div>
              <div style={{ color: "#a1a1aa", display: "flex", fontSize: 21 }}>{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
