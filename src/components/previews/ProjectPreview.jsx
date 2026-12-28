import CorporateWebPreview from './CorporateWebPreview';
import AiWorkflowPreview from './AiWorkflowPreview';
import ManagementPlatformPreview from './ManagementPlatformPreview';
import EditorialImage from '../EditorialImage';

/**
 * Renders the appropriate live interactive HTML/CSS demonstration preview
 * (or a real uploaded screenshot via `project.image` for future client work).
 */
export default function ProjectPreview({ project, expanded = false }) {
  if (project.image) {
    return (
      <div className="aspect-[16/10] h-full w-full">
        <EditorialImage
          src={project.image}
          alt={project.imageAlt}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  switch (project.previewType) {
    case 'web':
      return <CorporateWebPreview expanded={expanded} />;
    case 'ai':
      return <AiWorkflowPreview expanded={expanded} />;
    case 'platform':
      return <ManagementPlatformPreview expanded={expanded} />;
    default:
      return <CorporateWebPreview expanded={expanded} />;
  }
}
