import { useIntl } from '@edx/frontend-platform/i18n';
import { PluginSlot } from '@openedx/frontend-plugin-framework';
import { Card, Dropdown, Icon } from '@openedx/paragon';
import { AutoAwesome as SparkleIcon } from '@openedx/paragon/icons';

import aiMessages from '@src/ai-course-creator/messages';
import { getStudioExtensionUrl } from '@src/plugins/studioExtension';
import { CreateToolMenuItem } from '../CourseOutlineCreateToolsSlot';
import hasInsertedPlugins from '../hasInsertedPlugins';
import messages from './messages';

export const TOOLS_SLOT_ID = 'org.openedx.frontend.authoring.course_outline_tools.v1';

interface CourseOutlineToolsSlotProps {
  courseId: string;
  isAiEnabled: boolean;
  /** Opens SherabAI's section editor ("Edit with SherabAI"). */
  onOpenSectionEditor: () => void;
}

/**
 * The banner above a course outline that has sections: one "Use a tool" button whose menu lists the tools
 * that keep building the course (Edit with SherabAI, Add a teaching recording, ...). Items are
 * ``CreateToolMenuItem``s, as in the empty outline's "Create with a tool" menu. With no tool to offer the
 * banner is not shown.
 */
const CourseOutlineToolsSlot = ({ courseId, isAiEnabled, onOpenSectionEditor }: CourseOutlineToolsSlotProps) => {
  const intl = useIntl();

  // The tools plugged in here open the studio-extension MFE, and hide themselves when its address isn't set:
  // without it they would leave an empty menu.
  const hasPluggedTools = hasInsertedPlugins(TOOLS_SLOT_ID) && getStudioExtensionUrl('') !== null;
  if (!isAiEnabled && !hasPluggedTools) {
    return null;
  }

  return (
    <Card className="mb-3 outline-tools-banner">
      <Card.Section className="outline-tools-banner__body">
        <Icon src={SparkleIcon} className="outline-tools-banner__icon" aria-hidden />
        <div className="outline-tools-banner__text">
          <div className="outline-tools-banner__title">{intl.formatMessage(messages.title)}</div>
          <div className="outline-tools-banner__subtitle">{intl.formatMessage(messages.subtitle)}</div>
        </div>
        <Dropdown className="create-tools-menu outline-tools-banner__menu">
          <Dropdown.Toggle id="outline-tools-menu-toggle" variant="primary" className="create-tools-menu__toggle">
            <Icon src={SparkleIcon} className="create-tools-menu__toggle-icon" />
            {intl.formatMessage(messages.toggleLabel)}
          </Dropdown.Toggle>
          {/* The button is at the right edge of the banner: the menu opens leftwards from it. */}
          <Dropdown.Menu alignRight className="create-tools-menu__list">
            <PluginSlot
              id={TOOLS_SLOT_ID}
              pluginProps={{ courseId }}
            >
              {isAiEnabled && (
                <CreateToolMenuItem
                  icon={SparkleIcon}
                  title={intl.formatMessage(aiMessages.sectionEditButton)}
                  description={intl.formatMessage(messages.sectionEditorDescription)}
                  onClick={onOpenSectionEditor}
                />
              )}
            </PluginSlot>
          </Dropdown.Menu>
        </Dropdown>
      </Card.Section>
    </Card>
  );
};

export default CourseOutlineToolsSlot;
