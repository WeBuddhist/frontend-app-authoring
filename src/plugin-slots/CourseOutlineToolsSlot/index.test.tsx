import { getConfig, setConfig } from '@edx/frontend-platform';
import { DIRECT_PLUGIN, PLUGIN_OPERATIONS } from '@openedx/frontend-plugin-framework';
import {
  fireEvent, render, screen, initializeMocks,
} from '@src/testUtils';
import CourseOutlineToolsSlot, { TOOLS_SLOT_ID } from '.';
import messages from './messages';

const courseId = 'course-v1:org+101+2026';

const renderSlot = (props = {}) => render(
  <CourseOutlineToolsSlot
    courseId={courseId}
    isAiEnabled
    onOpenSectionEditor={jest.fn()}
    {...props}
  />,
);

const PluggedTool = ({ courseId: id }: { courseId: string }) => <span>Plugged tool for {id}</span>;

describe('CourseOutlineToolsSlot', () => {
  const originalConfig = getConfig();

  // A plugged-in tool, and the studio-extension MFE it opens (unless ``url`` is empty).
  const plugTool = (url = 'https://apps.example.com/studio-extension') => setConfig({
    ...originalConfig,
    STUDIO_EXTENSION_MFE_URL: url,
    pluginSlots: {
      [TOOLS_SLOT_ID]: {
        keepDefault: true,
        plugins: [{
          op: PLUGIN_OPERATIONS.Insert,
          widget: {
            id: 'plugged-tool', priority: 60, type: DIRECT_PLUGIN, RenderWidget: PluggedTool,
          },
        }],
      },
    },
  });

  beforeEach(() => initializeMocks());
  afterEach(() => setConfig(originalConfig));

  test('offers Edit with SherabAI in one menu, and opens the section editor', () => {
    const onOpenSectionEditor = jest.fn();
    renderSlot({ onOpenSectionEditor });

    expect(screen.getByText(messages.title.defaultMessage)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: messages.toggleLabel.defaultMessage }));
    fireEvent.click(screen.getByText('Edit with SherabAI'));

    expect(onOpenSectionEditor).toHaveBeenCalled();
  });

  test('shows nothing when SherabAI is off and no tool is plugged in', () => {
    renderSlot({ isAiEnabled: false });

    expect(screen.queryByText(messages.title.defaultMessage)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: messages.toggleLabel.defaultMessage })).not.toBeInTheDocument();
  });

  test('shows plugged-in tools with the course ID, below Edit with SherabAI', () => {
    plugTool();
    renderSlot();

    fireEvent.click(screen.getByRole('button', { name: messages.toggleLabel.defaultMessage }));

    expect(screen.getByText('Edit with SherabAI')).toBeInTheDocument();
    expect(screen.getByText(`Plugged tool for ${courseId}`)).toBeInTheDocument();
  });

  test('shows a plugged-in tool even when SherabAI is off', () => {
    plugTool();
    renderSlot({ isAiEnabled: false });

    fireEvent.click(screen.getByRole('button', { name: messages.toggleLabel.defaultMessage }));

    expect(screen.getByText(`Plugged tool for ${courseId}`)).toBeInTheDocument();
    expect(screen.queryByText('Edit with SherabAI')).not.toBeInTheDocument();
  });
});

describe('CourseOutlineToolsSlot without the studio-extension MFE', () => {
  const originalConfig = getConfig();

  beforeEach(() => initializeMocks());
  afterEach(() => setConfig(originalConfig));

  const plugToolWithoutMfe = () => setConfig({
    ...originalConfig,
    STUDIO_EXTENSION_MFE_URL: '',
    pluginSlots: {
      [TOOLS_SLOT_ID]: {
        keepDefault: true,
        plugins: [{
          op: PLUGIN_OPERATIONS.Insert,
          widget: {
            id: 'plugged-tool', priority: 60, type: DIRECT_PLUGIN, RenderWidget: PluggedTool,
          },
        }],
      },
    },
  });

  test('shows no banner when SherabAI is off: its tools would hide themselves and leave an empty menu', () => {
    plugToolWithoutMfe();
    renderSlot({ isAiEnabled: false });
    expect(screen.queryByText(messages.title.defaultMessage)).not.toBeInTheDocument();
  });

  test('still offers Edit with SherabAI', () => {
    plugToolWithoutMfe();
    renderSlot();
    fireEvent.click(screen.getByRole('button', { name: messages.toggleLabel.defaultMessage }));
    expect(screen.getByText('Edit with SherabAI')).toBeInTheDocument();
  });
});
