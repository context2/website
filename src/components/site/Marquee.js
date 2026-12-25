import { plugins } from '@site/src/data/plugins';

// How many connectors the marketplace lists, for the pages that quote it
export const connectorCount = plugins.filter((p) => p.kind === 'connector').length;
