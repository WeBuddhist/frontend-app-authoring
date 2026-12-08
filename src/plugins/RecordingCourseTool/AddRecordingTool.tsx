import { useIntl } from '@edx/frontend-platform/i18n';
import { Mic as MicIcon } from '@openedx/paragon/icons';

import { CreateToolMenuItem } from '@src/plugin-slots/CourseOutlineCreateToolsSlot';
import { getStudioExtensionUrl } from '../studioExtension';
import messages from './messages';

interface AddRecordingToolProps {
  courseId: string;
}

/**
 * "Add a teaching recording" tool for CourseOutlineToolsSlot (a course outline that has sections).
 * Opens the studio-extension MFE's course-from-recording tool straight on its upload form (``?add=1``): the
 * recording's lessons become new sections at the end of this course. Hidden when STUDIO_EXTENSION_MFE_URL is
 * not configured.
 */
const AddRecordingTool = ({ courseId }: AddRecordingToolProps) => {
  const intl = useIntl();
  const href = getStudioExtensionUrl(`course-from-recording/${courseId}?add=1`);

  if (!href) {
    return null;
  }

  return (
    <CreateToolMenuItem
      icon={MicIcon}
      title={intl.formatMessage(messages.addTitle)}
      description={intl.formatMessage(messages.addDescription)}
      badge={intl.formatMessage(messages.newBadge)}
      href={href}
    />
  );
};

export default AddRecordingTool;
