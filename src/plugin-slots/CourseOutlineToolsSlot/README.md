# CourseOutlineToolsSlot

### Slot ID: `org.openedx.frontend.authoring.course_outline_tools.v1`

### Plugin Props:

* `courseId` - String. The ID of the course whose outline is shown.

## Description

The slot is the list inside the "Use a tool" menu of the banner above a Course Outline that has sections
("Keep building your course"). Each item is a tool that keeps building the course: it improves sections that are
there, or adds new ones. For an empty outline, see `CourseOutlineCreateToolsSlot`.

By default the slot contains the "Edit with SherabAI" item, which opens the AI section editor. That item only shows
when the AI course creator is enabled. If the AI course creator is disabled and no plugin is inserted into this
slot, the banner is not shown at all. The tools inserted here open the studio-extension MFE, so with the AI course
creator disabled the banner also stays hidden while `STUDIO_EXTENSION_MFE_URL` is not set (each of those tools hides
itself then, which would leave an empty menu).

Use `CreateToolMenuItem` from `CourseOutlineCreateToolsSlot` so that inserted tools look like the default one (see
that slot's README for its props).

## Example

The following example configuration inserts a tool below "Edit with SherabAI".

```js
import { DIRECT_PLUGIN, PLUGIN_OPERATIONS } from '@openedx/frontend-plugin-framework';
import { Mic } from '@openedx/paragon/icons';
import { CreateToolMenuItem } from '@src/plugin-slots/CourseOutlineCreateToolsSlot';

const MyTool = ({ courseId }) => (
  <CreateToolMenuItem
    icon={Mic}
    title="Add a teaching recording"
    description="Turn another recording into new sections at the end of this course."
    href={`https://tools.example.com/recording/${courseId}?add=1`}
  />
);

const config = {
  pluginSlots: {
    'org.openedx.frontend.authoring.course_outline_tools.v1': {
      keepDefault: true,
      plugins: [
        {
          op: PLUGIN_OPERATIONS.Insert,
          widget: {
            id: 'my-tool',
            priority: 60,
            type: DIRECT_PLUGIN,
            RenderWidget: MyTool,
          },
        },
      ],
    },
  },
};

export default config;
```
