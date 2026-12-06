import {
  siReact, siTypescript, siNodedotjs, siPython, siFlask, siPostgresql, siMongodb,
  siApacheairflow, siKubernetes, siDocker, siHelm, siGrafana, siPrometheus, siIstio, siGitlab, siAnsible,
  siPytorch, siScikitlearn, siArgo, siLanggraph,
  siFrappe, siMapbox, siGnubash, siAirbyte, siApachesuperset, siModelcontextprotocol, siTerraform, siClaude, siGo, siLinux,
} from "simple-icons";

type Icon = { title: string; path: string; hex: string; bg?: string; src?: string };

// Microsoft Azure mark: removed from current simple-icons at Microsoft's request; path taken from simple-icons v12
// (source: microsoft/vscode-azureresourcegroups resources/azure.svg).
const siAzure: Icon = {
  title: "Microsoft Azure",
  hex: "0078D4",
  path: "M22.379 23.343a1.62 1.62 0 0 0 1.536-2.14v.002L17.35 1.76A1.62 1.62 0 0 0 15.816.657H8.184A1.62 1.62 0 0 0 6.65 1.76L.086 21.204a1.62 1.62 0 0 0 1.536 2.139h4.741a1.62 1.62 0 0 0 1.535-1.103l.977-2.892 4.947 3.675c.28.208.618.32.966.32m-3.084-12.531 3.624 10.739a.54.54 0 0 1-.51.713v-.001h-.03a.54.54 0 0 1-.322-.106l-9.287-6.9h4.853m6.313 7.006c.116-.326.13-.694.007-1.058L9.79 1.76a1.722 1.722 0 0 0-.007-.02h6.034a.54.54 0 0 1 .512.366l6.562 19.445a.54.54 0 0 1-.338.684",
};
const siArgoCd: Icon = { ...siArgo, title: "Argo CD" };
// LangGraph: the parrot-and-graph pill the user recognises, from the official LangGraph mark (vector, supplied by the user)
// (cdn.shakudo.io/images/integrations/langgraph-logo.svg).
const siLanggraphMark: Icon = { title: "LangGraph", path: siLanggraph.path, hex: "1C3C3C", src: "logos/langgraph.svg" };
// Official marks not in simple-icons, from each project's own repo:
// Dagster (dagster-io/dagster docs), Debezium (debezium.github.io, cropped to the mark),
// Kubeflow and KServe (cncf/artwork).
const img = (title: string, src: string): Icon => ({ title, src, path: "", hex: "000000" });
const siDagster = img("Dagster", "logos/dagster.svg");
const siDebezium = img("Debezium", "logos/debezium.svg");
const siKubeflow = img("Kubeflow", "logos/kubeflow.svg");
const siKserve = img("KServe", "logos/kserve.svg");

// Skill name (as written in profile.ts) -> brand icon. Only general, widely known stack tools get a logo;
// everything else renders as text.
export const icons: Record<string, Icon> = {
  React: siReact,
  "React Native": siReact,
  TypeScript: siTypescript,
  "Node.js": siNodedotjs,
  Python: siPython,
  Flask: siFlask,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Airflow: siApacheairflow,
  Azure: siAzure,
  "Kubernetes (AKS)": siKubernetes,
  Docker: siDocker,
  Helm: siHelm,
  "Argo CD": siArgoCd,
  Istio: siIstio,
  Prometheus: siPrometheus,
  Grafana: siGrafana,
  "GitLab CI": siGitlab,
  Ansible: siAnsible,
  PyTorch: siPytorch,
  "scikit-learn": siScikitlearn,
  LangGraph: siLanggraphMark,
  Frappe: siFrappe,
  Mapbox: siMapbox,
  Bash: siGnubash,
  Dagster: siDagster,
  Airbyte: siAirbyte,
  "Debezium CDC": siDebezium,
  Superset: siApachesuperset,
  "Azure AI Foundry": siAzure,
  MCP: siModelcontextprotocol,
  Kubeflow: siKubeflow,
  KServe: siKserve,
  Terraform: siTerraform,
  Go: siGo,
  Linux: siLinux,
  pgvector: siPostgresql,
  "AI coding tools (Claude Code, Cursor)": siClaude,
};

// Every distinct logo, for the hero cluster (registry order, duplicates such as React Native removed).
export const clusterIcons = [...new Set(Object.values(icons))];

// Core stack, kept for the cluster's size ranking.
export const orbitOuter = [siReact, siTypescript, siNodedotjs, siPython, siPostgresql, siMongodb, siAzure, siKubernetes, siDocker, siArgoCd, siGitlab, siGrafana];
export const orbitInner = [siApacheairflow, siPytorch, siLanggraphMark, siScikitlearn, siHelm, siFlask];

// Logos shown beside each product layer in "What I built".
export const layerIcons: Record<string, Icon[]> = {
  web: [siReact, siTypescript, siNodedotjs, siFlask],
  mobile: [siReact],
  data: [siApacheairflow, siPostgresql, siMongodb, siPython],
  ml: [siPytorch, siLanggraphMark, siScikitlearn, siPython],
  infra: [siAzure, siKubernetes, siDocker, siHelm, siArgoCd, siGitlab, siGrafana],
};
