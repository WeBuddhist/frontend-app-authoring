import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  title: {
    id: 'course-authoring.plugins.recording-course-tool.title',
    defaultMessage: 'From a teaching recording',
    description: 'Item in the "Create with a tool" menu that opens the studio-extension recording pipeline',
  },
  description: {
    id: 'course-authoring.plugins.recording-course-tool.description',
    defaultMessage: 'Upload a teaching recording and turn it into sections, lessons, text and audio.',
    description: 'Helper text under the "From a teaching recording" item in the "Create with a tool" menu',
  },
  addTitle: {
    id: 'course-authoring.plugins.recording-course-tool.add.title',
    defaultMessage: 'Add a teaching recording',
    description: 'Item in the "Use a tool" menu above a course outline with sections: opens the recording tool to add another recording',
  },
  addDescription: {
    id: 'course-authoring.plugins.recording-course-tool.add.description',
    defaultMessage: 'Turn another recording into new sections at the end of this course.',
    description: 'Helper text under the "Add a teaching recording" item in the "Use a tool" menu',
  },
  newBadge: {
    id: 'course-authoring.plugins.recording-course-tool.new-badge',
    defaultMessage: 'New',
    description: 'Badge next to the "From a teaching recording" item, marking it as a new tool',
  },
});

export default messages;
