import { ArchifyHubView } from "@/engine/presentation/views/ArchifyHubView";
import { ARCHIFY_TOTAL_COUNT } from "@/data/archify-catalog";

export const metadata = {
  title: "SCRIPE v6.0 Archify Single Source of Truth Atlas | Docs Portal",
  description: `${ARCHIFY_TOTAL_COUNT} verified interactive Archify explainer boards and native architecture, sequence, workflow, ERD, class, lifecycle, dataflow, tree, timeline, and waterfall diagrams across Super Full-Stack, SCRIPE-Backend, and SCRIPE-Frontend.`,
};

export default function ArchifyModePage() {
  return <ArchifyHubView initialArtifactId="fullstack-master-explainer" />;
}
