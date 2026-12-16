import DesignDetails from "../../../src/views/DesignDetails";
import workDetails from "../../../src/data/workdetails";

export function generateStaticParams() {
  return workDetails.projects.map((project) => ({
    projectPath: project.path,
  }));
}

export async function generateMetadata({ params }) {
  const { projectPath } = await params;
  const project = workDetails.projects.find((item) => item.path === projectPath);

  if (!project) {
    return { title: "Project not found | Muktar Adamu" };
  }

  return {
    title: `${project.title} | Muktar Adamu`,
    description: project.description,
  };
}

export default async function Page({ params }) {
  const { projectPath } = await params;
  return <DesignDetails projectPath={projectPath} />;
}
