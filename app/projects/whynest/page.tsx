import { whynest } from "../../../src/data/whynest";
import { ProjectPage } from "../../../src/components/ProjectPage";

export const metadata = {
  title: whynest.title,
  description: whynest.cardSummary,
  alternates: { canonical: "/projects/whynest/" },
  openGraph: {
    url: "/projects/whynest/",
    title: "WhyNest | A bilingual, interactive classroom",
    description: whynest.cardSummary,
    images: [{ url: "/whynest-og.png", width: 1200, height: 630, alt: "WhyNest word order experiment. A cat chases a dog." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhyNest | Weihan Chen",
    description: whynest.cardSummary,
    images: ["/whynest-og.png"],
  },
};

export default function Page() {
  return <ProjectPage project={whynest} />;
}
