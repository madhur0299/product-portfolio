import { caseStudies, education, professionalExperience, profile, quickAnswers } from "@/data/portfolio";
import { siteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${profile.name}`,
    `> ${profile.bio}`,
    "## Quick answers",
    ...quickAnswers.map((item) => `### ${item.question}\n\n${item.answer}`),
    "## Case studies",
    caseStudies
      .map((item) => `- [${item.seoTitle}](${siteUrl}/work/${item.slug}): ${item.seoDescription}`)
      .join("\n"),
    "## Experience",
    professionalExperience
      .map((item) => `- ${item.company}, ${item.stages[0].role} (${item.timeframe}): ${item.overview}`)
      .join("\n"),
    "## Education",
    `- ${education.degree}, ${education.institution} (${education.timeframe})`,
    "## Pages",
    [
      `- [Experience](${siteUrl}/experience)`,
      `- [Skills and evidence](${siteUrl}/skills)`,
      `- [Coach](${siteUrl}/coach)`,
      `- [How I work](${siteUrl}/how-i-work)`,
      `- [Resume](${siteUrl}/resume)`,
      `- [LinkedIn](${profile.linkedinUrl})`,
      `- [GitHub](${profile.githubUrl})`,
    ].join("\n"),
  ].join("\n\n");

  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
