import type { ZoraBaseProps } from './base';

/** Props for ZORA's canonical portable rich-text display and editor component. */
export interface RichTextProps extends ZoraBaseProps {
  /** Canonical normalized HTML produced by RichText's supported editor. */
  html: string;
  /** Enables the WYSIWYG editor and its ZORA toolbar. */
  editable?: boolean;
  /** Placeholder shown by the editor when its content is empty. */
  placeholder?: string;
  /** Receives the normalized HTML emitted by the supported editor. */
  onChangeHtml?: (html: string) => void;
  /** Requests host-owned navigation for a rendered rich-text link. */
  onLinkPress?: (url: string) => void;
}
