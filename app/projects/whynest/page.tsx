import { whynest } from "../../../src/data/whynest";
import { ProjectPage } from "../../../src/components/ProjectPage";

export const metadata = {
  title: whynest.title,
  description: whynest.cardSummary,
  alternates: { canonical: "/projects/whynest/" },
};

export default function Page() {
  return <ProjectPage project={whynest} />;
}
