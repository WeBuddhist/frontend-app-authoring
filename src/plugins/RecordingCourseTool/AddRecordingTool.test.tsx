import { getConfig, setConfig } from '@edx/frontend-platform';
import { Dropdown } from '@openedx/paragon';
import { render, screen, initializeMocks } from '@src/testUtils';
import AddRecordingTool from './AddRecordingTool';
import messages from './messages';

const courseId = 'course-v1:org+101+2026';

// A menu item needs its dropdown menu around it.
const renderTool = () => render(
  <Dropdown show>
    <Dropdown.Menu>
      <AddRecordingTool courseId={courseId} />
    </Dropdown.Menu>
  </Dropdown>,
);

describe('AddRecordingTool', () => {
  const originalConfig = getConfig();

  beforeEach(() => initializeMocks());
  afterEach(() => setConfig(originalConfig));

  test('opens the recording tool straight on its upload form', () => {
    setConfig({ ...originalConfig, STUDIO_EXTENSION_MFE_URL: 'https://apps.example.com/studio-extension/' });
    renderTool();

    const link = screen.getByText(messages.addTitle.defaultMessage).closest('a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe(
      `https://apps.example.com/studio-extension/course-from-recording/${courseId}?add=1`,
    );
  });

  test('is hidden when the studio-extension MFE is not set up', () => {
    setConfig({ ...originalConfig, STUDIO_EXTENSION_MFE_URL: '' });
    renderTool();
    expect(screen.queryByText(messages.addTitle.defaultMessage)).not.toBeInTheDocument();
  });
});
