import { ResourceProps, ResourceType } from '@/lib/curriculum';
import CurriculumVideoResource from '@/components/curriculum/resources/video';
import CurriculumSlideshowResource  from '@/components/curriculum/resources/slideshow';
import { JSX } from 'react';
import { Modal } from '../modal';
import { openModal } from '@/lib/modal';

const resourceElements = {
    video: CurriculumVideoResource,
    slideshow: CurriculumSlideshowResource
};

export default function LearnResource({ resource }: ResourceProps) {
    const resourceType = resource.type ?? 'video';
    const _resourceEles = (resourceElements as Record<string, ({ resource }: ResourceProps) => JSX.Element>);
    const ResourceEle = _resourceEles[resourceType] ?? 'div';

    const _modalId = `${resource.id}-resource-modal`;
    const viewModalId = `view-${_modalId}`;

    return (
        <div className="learn-resource-container">
            <h2 className="learn-resource-title font-medium">{resource.name}</h2>
            <p className="learn-resource-description">{resource.description}</p>
            <button
                className="pww-button button-small button-green view-resource-button"
                onClick={() => openModal(viewModalId)}
            >
                Open
            </button>
            <Modal modalId={viewModalId}>
                <ResourceEle resource={resource} />
            </Modal>
        </div>
    );
}