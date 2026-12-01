import React from 'react';
import {
  EnrichedText,
  EnrichedTextInput,
  type EnrichedTextInputInstance,
} from 'react-native-enriched-html';

import type { RichTextProps } from '../../../../types/rich-text';
import { IconButton } from '../../../button/public';
import { TextInput } from '../../../form/text-input/public';
import { View } from '../../../layout/public';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Toolbar } from '../../../toolbar/public';
import { resolveRichTextHtmlStyle } from '../../utils/resolveRichTextHtmlStyle';
import { sanitizeRichTextHtml } from '../../utils/sanitizeRichTextHtml';

interface RichTextSelection {
  readonly start: number;
  readonly end: number;
  readonly text: string;
}

/*** Applies ZORA theme tokens and controlled HTML updates to the upstream editor. */
export function RichTextClient({
  html,
  editable = false,
  placeholder,
  onChangeHtml,
  onLinkPress,
  interactionPolicy,
  testID,
}: RichTextProps) {
  const { theme } = useZoraTheme();
  const editorRef = React.useRef<EnrichedTextInputInstance>(null);
  const sanitizedHtml = React.useMemo(() => sanitizeRichTextHtml(html), [html]);
  const currentHtml = React.useRef(sanitizedHtml);
  const [selection, setSelection] = React.useState<RichTextSelection>({
    start: 0,
    end: 0,
    text: '',
  });
  const [linkEditorVisible, setLinkEditorVisible] = React.useState(false);
  const [linkUrl, setLinkUrl] = React.useState('');
  const htmlStyle = React.useMemo(() => resolveRichTextHtmlStyle(theme), [theme]);
  const contentStyle = React.useMemo(
    () => ({
      backgroundColor: theme.semantics.surface.default,
      borderColor: theme.semantics.border.default,
      borderRadius: theme.radii.l,
      borderWidth: 1,
      color: theme.semantics.content.default,
      fontFamily: theme.typography.fonts.normal[theme.typography.weights.regular],
      fontSize: theme.typography.sizes.m,
      lineHeight: 24,
      padding: theme.spacing.m,
    }),
    [theme],
  );
  const passive = interactionPolicy === 'passive';
  const canEdit = editable && !passive;
  const handleLinkPress = React.useCallback(
    ({ url }: { readonly url: string }) => {
      if (!passive) onLinkPress?.(url);
    },
    [onLinkPress, passive],
  );

  React.useEffect(() => {
    if (sanitizedHtml === currentHtml.current) return;
    editorRef.current?.setValue(sanitizedHtml);
    currentHtml.current = sanitizedHtml;
  }, [sanitizedHtml]);

  if (!editable) {
    return (
      <EnrichedText
        htmlStyle={htmlStyle}
        onLinkPress={onLinkPress === undefined || passive ? undefined : handleLinkPress}
        selectable={!passive}
        style={contentStyle}
        testID={testID}
      >
        {sanitizedHtml}
      </EnrichedText>
    );
  }

  return (
    <View gap="s">
      <RichTextToolbar
        disabled={!canEdit}
        editorRef={editorRef}
        linkEditorVisible={linkEditorVisible}
        onLinkEditorVisibilityChange={setLinkEditorVisible}
      />
      {linkEditorVisible ? (
        <View align="center" direction="row" gap="s">
          <TextInput
            disabled={!canEdit}
            onChangeText={setLinkUrl}
            placeholder="https://example.com"
            size="m"
            value={linkUrl}
          />
          <IconButton
            color="primary"
            disabled={!canEdit || linkUrl.length === 0}
            icon={{ name: 'check', provider: 'FontAwesome6', variant: 'solid' }}
            label="Apply link"
            onPress={() => {
              if (selection.text.length === 0) return;
              editorRef.current?.setLink(selection.start, selection.end, selection.text, linkUrl);
              setLinkEditorVisible(false);
              setLinkUrl('');
            }}
          />
        </View>
      ) : null}
      <EnrichedTextInput
        cursorColor={theme.semantics.border.focus}
        defaultValue={sanitizedHtml}
        editable={canEdit}
        htmlStyle={htmlStyle}
        onChangeHtml={(event) => {
          const nextHtml = sanitizeRichTextHtml(event.nativeEvent.value);
          currentHtml.current = nextHtml;
          onChangeHtml?.(nextHtml);
        }}
        onChangeSelection={(event) => setSelection(event.nativeEvent)}
        onLinkPress={onLinkPress === undefined || passive ? undefined : handleLinkPress}
        placeholder={placeholder}
        placeholderTextColor={theme.semantics.content.muted}
        ref={editorRef}
        selectionColor={theme.semantics.action.primary.softBg}
        style={contentStyle}
        testID={testID}
      />
    </View>
  );
}

/*** Renders the supported rich-text formatting actions with ZORA toolbar controls. */
function RichTextToolbar({
  disabled,
  editorRef,
  linkEditorVisible,
  onLinkEditorVisibilityChange,
}: {
  readonly disabled: boolean;
  readonly editorRef: React.RefObject<EnrichedTextInputInstance | null>;
  readonly linkEditorVisible: boolean;
  readonly onLinkEditorVisibilityChange: (visible: boolean) => void;
}) {
  return (
    <View gap="s">
      <Toolbar compact>
        <IconButton
          disabled={disabled}
          icon={{ name: 'heading', provider: 'FontAwesome6', variant: 'solid' }}
          label="Heading level 1"
          onPress={() => editorRef.current?.toggleH1()}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'heading', provider: 'FontAwesome6', variant: 'solid' }}
          label="Heading level 2"
          onPress={() => editorRef.current?.toggleH2()}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'heading', provider: 'FontAwesome6', variant: 'solid' }}
          label="Heading level 3"
          onPress={() => editorRef.current?.toggleH3()}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'bold', provider: 'FontAwesome6', variant: 'solid' }}
          label="Bold"
          onPress={() => editorRef.current?.toggleBold()}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'italic', provider: 'FontAwesome6', variant: 'solid' }}
          label="Italic"
          onPress={() => editorRef.current?.toggleItalic()}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'underline', provider: 'FontAwesome6', variant: 'solid' }}
          label="Underline"
          onPress={() => editorRef.current?.toggleUnderline()}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'strikethrough', provider: 'FontAwesome6', variant: 'solid' }}
          label="Strikethrough"
          onPress={() => editorRef.current?.toggleStrikeThrough()}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'link', provider: 'FontAwesome6', variant: 'solid' }}
          label="Link"
          onPress={() => onLinkEditorVisibilityChange(!linkEditorVisible)}
        />
      </Toolbar>
      <Toolbar compact>
        <IconButton
          disabled={disabled}
          icon={{ name: 'list-ol', provider: 'FontAwesome6', variant: 'solid' }}
          label="Ordered list"
          onPress={() => editorRef.current?.toggleOrderedList()}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'list-ul', provider: 'FontAwesome6', variant: 'solid' }}
          label="Unordered list"
          onPress={() => editorRef.current?.toggleUnorderedList()}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'align-left', provider: 'FontAwesome6', variant: 'solid' }}
          label="Align left"
          onPress={() => editorRef.current?.setTextAlignment('left')}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'align-center', provider: 'FontAwesome6', variant: 'solid' }}
          label="Align center"
          onPress={() => editorRef.current?.setTextAlignment('center')}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'align-right', provider: 'FontAwesome6', variant: 'solid' }}
          label="Align right"
          onPress={() => editorRef.current?.setTextAlignment('right')}
        />
        <IconButton
          disabled={disabled}
          icon={{ name: 'align-justify', provider: 'FontAwesome6', variant: 'solid' }}
          label="Justify"
          onPress={() => editorRef.current?.setTextAlignment('justify')}
        />
      </Toolbar>
    </View>
  );
}
