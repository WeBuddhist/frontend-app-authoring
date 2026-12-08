import { getConfig } from '@edx/frontend-platform';
import { PLUGIN_OPERATIONS } from '@openedx/frontend-plugin-framework';

/** True when the env config inserts at least one plugin into the slot ``slotId``. */
const hasInsertedPlugins = (slotId: string): boolean => Boolean(
  getConfig().pluginSlots?.[slotId]?.plugins?.some(
    (plugin: { op: string }) => plugin.op === PLUGIN_OPERATIONS.Insert,
  ),
);

export default hasInsertedPlugins;
