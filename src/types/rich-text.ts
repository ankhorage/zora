import type { ZoraBaseProps } from './base';

/** Props for ZORA's canonical portable rich-text display and editor component. */
export interface RichTextProps extends ZoraBaseProps {
  /** Canonical normalized HTML produced by RichText's supported editor. */
  html: string;
  /**
   * Enables the WYSIWYG editor and its ZORA toolbar. Undo and redo use the
   * upstream platform history: TipTap keyboard shortcuts on web and the
   * native platform text-control history on iOS and Android. No programmatic
   * history API is available.
   */
  editable?: boolean;
  /** Placeholder shown by the editor when its content is empty. */
  placeholder?: string;
  /** Receives the normalized HTML emitted by the supported editor. */
  onChangeHtml?: (html: string) => void;
  /**
   * Requests host-owned navigation for a rendered rich-text link. In editable
   * mode, the upstream callback is available on web only; read-only links are
   * supported on web, iOS, and Android.
   */
  onLinkPress?: (url: string) => void;
}
