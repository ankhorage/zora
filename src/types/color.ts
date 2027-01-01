import type { ColorHarmony, HexColor } from '@ankhorage/color-theory';
import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export type ColorPickerTab = 'grid' | 'wheel';

/** A consumer-owned OKLCH target from a tone catalog. */
export interface ColorToneTarget {
  readonly chroma: number;
  readonly lightness: number;
}

/**
 * Structural boundary for a consumer-owned tone-pair entry. ZORA intentionally
 * owns neither the catalog nor its classifications.
 */
export interface ColorToneDefinition {
  readonly accent: string;
  readonly accentTarget: ColorToneTarget;
  readonly id: string;
}

export interface ColorWheelSelection {
  readonly color: HexColor;
  readonly harmony: ColorHarmony | null;
}

export interface ColorToneSelection {
  readonly colors: readonly HexColor[];
  readonly toneId: string;
}

export interface ColorWheelProps extends ZoraBaseProps {
  readonly value: HexColor;
  readonly harmonies?: readonly ColorHarmony[];
  readonly harmony?: ColorHarmony | null;
  /** Square stage side derived by the owning ColorPicker geometry. */
  readonly size?: number;
  /** Optional consumer-provided target applied consistently to wheel rendering and selection. */
  readonly toneTarget?: ColorToneTarget;
  readonly onChange: (selection: ColorWheelSelection) => void;
}

export interface ColorToneProps extends ZoraBaseProps {
  readonly tones: readonly ColorToneDefinition[];
  readonly value: ColorToneSelection | null;
  readonly selectionMode?: 'multiple' | 'single';
  readonly onChange: (selection: ColorToneSelection) => void;
}

export interface ColorSwatchProps extends ZoraBaseProps {
  /** The colour presented by the swatch. */
  readonly color: string;
  /** Side length of the square swatch in logical pixels. */
  readonly size: number;
  /** Defaults to "Select" followed by the colour value. */
  readonly accessibilityLabel?: string;
  readonly disabled?: boolean;
  /** Secondary ring for colours related to the selection. */
  readonly highlighted?: boolean;
  /** Optional icon centred on the swatch. */
  readonly indicator?: ButtonIconSpec;
  readonly selected?: boolean;
  readonly onPress: () => void;
}

export interface ColorHueScaleProps extends ZoraBaseProps {
  readonly value: HexColor;
  readonly onChange: (color: HexColor) => void;
}

export interface ColorPickerProps extends ZoraBaseProps {
  /** The one authoritative selected colour. */
  readonly primaryColor: HexColor;
  /** Controlled active presentation. */
  readonly activeTab?: ColorPickerTab;
  /** Optional owner-provided harmony applied to both presentations. */
  readonly harmony?: ColorHarmony;
  /** Requested outer logical height; it is clamped to the measured host height. */
  readonly height?: number;
  readonly hideTabListWhenSingle?: boolean;
  /** Optional one-line contextual information rendered above the footer. */
  readonly infoLine?: string;
  /** Enabled presentations, in Grid then Wheel order by default. */
  readonly tabs?: readonly ColorPickerTab[];
  /** Optional consumer-owned tone-family id. */
  readonly tone?: string;
  /** Consumer-owned tone catalogue; ZORA deliberately does not copy it. */
  readonly tones?: readonly ColorToneDefinition[];
  readonly wheel?: Omit<ColorWheelProps, 'harmony' | 'onChange' | 'value'>;
  /** Requested outer logical width; it is clamped to the measured host width. */
  readonly width?: number;
  /** Emits one canonical controlled selection payload. */
  readonly onValueChange: (value: {
    readonly primaryColor: HexColor;
    readonly harmony?: ColorHarmony;
    readonly tone?: string;
  }) => void;
  /** Notifies a consumer that a controlled active presentation must change. */
  readonly onActiveTabChange?: (tab: ColorPickerTab) => void;
  /** Requests dismissal from the owning Popover or BottomSheet presentation. */
  readonly onDismiss?: () => void;
  /** Receives whether the host must provide a larger or full-screen presentation. */
  readonly onInsufficientSpaceChange?: (insufficient: boolean) => void;
}
