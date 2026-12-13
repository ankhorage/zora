import type React from 'react';

import type { RichTextProps } from '../../../../types/rich-text';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

import { RichTextClient } from './RichTextClient';

/**
 * Renders canonical HTML read-only or through the supported WYSIWYG editor.
 *
 * Web uses the upstream TipTap history keyboard shortcuts. Native uses the
 * platform text-control history. The upstream public editor handle exposes no
 * programmatic undo or redo controls.
 */
export const RichText: (props: RichTextProps) => null | React.ReactElement =
  withZoraThemeScope(RichTextClient);
