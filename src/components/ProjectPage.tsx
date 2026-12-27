import Link from "next/link";
import { type Project, type System, projects } from "../data/projects";
import manifest from "../data/media.generated.json";
import { Gallery, type MediaItem } from "./MediaViewer";
import { ChapterNav, Icon } from "./Navigation";
import { Diagram } from "./Diagrams";
import { AvatarErrors, AvatarExamples, AvatarMetrics, AvatarModels, BulletinExercise } from "./CaseEvidence";
import { FridayStyles } from "./FridayStyles";
import { SignStudy, WeighingStudy } from "./FieldStudies";
import { CableRoutes } from "./CableRoutes";
import { MaterialResults } from "./MaterialResults";
import { IsomorphArchitecture } from "./IsomorphArchitecture";
import { SuperMimicResults } from "./SuperMimicResults";

const data = manifest as Record<string, MediaItem>;
const scope: Record<string, { title: string; text: string }> = {
  whynest: { title: "Classroom build", text: "These English screenshots use a fresh local notebook in demo mode. The Japanese exercise uses a phone-sized browser window. Course counts and the five word-order experiments refer to the December development build. The public classroom may run a different version." },
  "material-recognition": { title: "Evaluation scope", text: "On MINC-2500 split 1, I used the validation images for error analysis, checkpoint selection and budget comparisons. I then evaluated the final model on the separate test images with its weights and confidence threshold fixed. ObjectFolder Real uses held-out physical objects. The timing measurements start with a decoded image and a known query point." },
  rivering: { title: "Development status", text: "The gameplay and Niagara clips show in-engine tests. The sign switcher uses renders from the authoring tool. The street footage predates the latest shop layouts." },
  wayjia: { title: "Team & credits", text: "I was the programmer and producer. The in-game credits list the contributors to art, writing, music and voice acting." },
  "avatar-review": { title: "Evaluation scope", text: "All results come from offline tests. The four demo images were scored on their original center crops before publication redactions. The overall comparison reuses the original labeled crops. The per-check table reports the original evaluation. Later artwork, sign and identity comparisons each use their own labeled samples. An AI assistant reviewed the visible crops for the 85-image follow-up before the models were scored." },
  "disaster-chatbot": { title: "Exercise data", text: "The screenshots come from the local Django project. The exercise supplies fictional bulletins, model replies, shelter listings, road closures and routing responses. The interface, citation validation, closure check, subscription matching and event history run in the app. The delivery chart is a separate local simulation." },
  isomorph: { title: "Capture details", text: "The screenshots come from a local preview with a disposable database, a demonstration reader and the offline test model, so the taste profile is deliberately thin. The latency, memory and evaluation figures come from separate live runs with DeepSeek for the conversation and Jev for routing, recorded in the project’s architecture notes." },
  supermimic: { title: "Evaluation scope", text: "The Unreal recordings come from a standalone game run of the opt-in plugin on a flat template map. The other clips are replays of saved simulation states, rendered offline; I replaced their original Chinese captions with English labels. Figures marked as training statistics come from training replays with exploration on. All other results come from closed-loop tests of frozen checkpoints. The controller has not been tested in a game level or against player input. The SuperMimic method, its architecture and the results reported in its paper belong to its authors; this page covers how I applied it and what I added." },
  "friday-night": { title: "Capture details", text: "The English-language captures use demonstration accounts and a sample film club. The seven watchlist styles share the same group, palette, appearance and desktop viewport. The login screens show the public site." },
};

function ProjectChapter({ system, slug }: { system: System; slug: string }) {
  const gallery = system.media.length > 0 && <Gallery items={system.media.map(id => data[id])} showTitles={system.id === "street-cables"} />;
  const footageFirst = slug === "friday-night" || slug === "supermimic" || ["melee-sweep", "street-cables", "three-gorges-mountains", "limestone-cliffs", "landscape-materials", "biomes"].includes(system.id);
  return <section className="project-chapter" id={system.id} tabIndex={-1}>
    <h3>{system.headline}</h3>
    <p className="chapter-summary">{system.summary}</p>
    {system.sourceLink && <p className="chapter-explanation"><a className="command" href={system.sourceLink.href}>{system.sourceLink.label}</a></p>}
    {footageFirst && gallery}
    {system.paragraphs?.map(paragraph => <p className="chapter-explanation" key={paragraph}>{paragraph}</p>)}
    {system.id === "street-cables" && <CableRoutes />}
    {system.id === "shop-signs" && <SignStudy />}
    {system.id === "weighing" && <WeighingStudy />}
    {slug === "friday-night" && system.id === "visual-styles" && <FridayStyles />}
    {slug === "avatar-review" && system.id === "visible-crop" && <AvatarExamples />}
    {slug === "avatar-review" && system.id === "model-selection" && <AvatarModels />}
    {slug === "avatar-review" && system.id === "identity-errors" && <AvatarErrors />}
    {slug === "avatar-review" && system.id === "four-checks" && <AvatarMetrics />}
    {slug === "disaster-chatbot" && system.id === "bulletins" && <BulletinExercise />}
    {slug === "material-recognition" && <MaterialResults section={system.id} />}
    {slug === "isomorph" && system.id === "turn" && <IsomorphArchitecture />}
    {slug === "supermimic" && <SuperMimicResults section={system.id} />}
    {!footageFirst && gallery}
    {system.diagram && <Diagram type={system.diagram} />}
    <details className="engineering-detail"><summary>Implementation notes</summary>
      <p>{system.detail}</p><ul className="tags">{system.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
    </details>
  </section>;
}

export function ProjectPage({ project }: { project: Project }) {
  const groups = project.groups ?? [{ id: "chapters", label: "Chapters", systems: project.systems }];
  const next = projects[(projects.findIndex(p => p.slug === project.slug) + 1) % projects.length];
  const notes = scope[project.slug];
  return <main id="main" className={`reader project-${project.slug}`}>
    <ChapterNav slug={project.slug} title={project.title} groups={groups.map(({ id, label, systems }) => ({
      id, label, sections: systems.map(({ id, label }) => ({ id, label })),
    }))} />
    <article className="reader-pane">
      <header id="overview" className="reader-overview" tabIndex={-1}>
        <div className="overview-text">
          <p className="category">{project.category}</p><h1>{project.title}</h1>
          <p className="intro">{project.intro}</p><p>{project.deck}</p>
          <dl className="project-facts"><dt>Role</dt><dd>{project.role}</dd>
            <dt>Context</dt><dd>{project.team}</dd><dt>Period</dt><dd>{project.period}</dd>
            <dt>Tools</dt><dd>{project.tags.join(" · ")}</dd></dl>
          {project.slug === "friday-night" && <a className="command" href="https://fridaynight.love" target="_blank" rel="noopener noreferrer">Visit fridaynight.love ↗</a>}
          {project.slug === "isomorph" && <a className="command" href="https://isomorph.me/" target="_blank" rel="noopener noreferrer">Visit isomorph.me ↗</a>}
          {project.slug === "whynest" && <a className="command" href="https://whynest.school/" target="_blank" rel="noopener noreferrer">Visit whynest.school ↗</a>}
        </div>
        <Gallery items={[data[project.hero]]} featured />
      </header>
      <div id="systems">
        {groups.map(group => <section className="system-group" id={group.id} key={group.id} aria-labelledby={group.id + "-label"}>
          <h2 className="pane-label" id={group.id + "-label"}><Icon name="folder" />{group.label}</h2>
          {group.systems.map(system => <ProjectChapter key={system.id} system={system} slug={project.slug} />)}
        </section>)}
      </div>
      <aside className="project-note"><h2>{notes.title}</h2><p>{notes.text}</p></aside>
      <div className="reader-end"><Link href={`/?project=${project.slug}#work`}>← Project folders</Link>
        <Link href={`/projects/${next.slug}/`}>Next project · {next.title} →</Link></div>
    </article>
  </main>;
}
