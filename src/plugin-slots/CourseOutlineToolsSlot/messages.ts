import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  title: {
    id: 'course-authoring.course-outline.tools.title',
    defaultMessage: 'Keep building your course',
    description: 'Title of the banner above a course outline that has sections, offering tools',
  },
  subtitle: {
    id: 'course-authoring.course-outline.tools.subtitle',
    defaultMessage: 'Improve the sections you have, or add new ones, with the tools in this menu.',
    description: 'Subtitle of the tools banner above the course outline (names no tool: which ones are offered depends on the site)',
  },
  toggleLabel: {
    id: 'course-authoring.course-outline.tools.toggle',
    defaultMessage: 'Use a tool',
    description: 'Button that opens the menu of tools in the banner above the course outline',
  },
  sectionEditorDescription: {
    id: 'course-authoring.course-outline.tools.section-editor.description',
    defaultMessage: 'Generate objectives, simplify content, or get custom help for your sections.',
    description: 'Helper text under "Edit with SherabAI" in the tools menu above the course outline',
  },
});

export default messages;
