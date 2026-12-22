import React from 'react';

import { formatBytes } from '@ankhorage/utility/number';

import type { UploadAsset, UploaderProps, UploadType } from '../../../../types/upload';
import { Button } from '../../../button/public';
import { Explorer } from '../../../explorer/public';
import { Field } from '../../../form/public';
import { Icon } from '../../../icon/public';
import { Image } from '../../../image/public';
import { View } from '../../../layout/public';
import { Modal } from '../../../modal/public';
import { ProgressBar } from '../../../progress/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../typography/public';
import { validateUploadAsset } from '../../application/use-cases/validateUploadAsset';
import { createUploadPicker } from '../../composition/createUploadPicker';

/*** Picks, validates, uploads, previews, and removes one generic file asset. */
export const Uploader = withZoraThemeScope(UploaderInner);

/*** Owns the interactive state for the generic uploader inbound adapter. */
function UploaderInner({
  themeId: _themeId,
  mode: _mode,
  testID,
  value = null,
  onChange,
  onValueChange,
  onUploadRequest,
  onRemoveRequest,
  onValidationError,
  uploadState = 'idle',
  uploadProgress,
  label = 'File',
  description,
  helperText,
  errorText,
  type = 'file',
  accept,
  maxSizeBytes,
  required,
  disabled = false,
  readOnly = false,
  validatePicked,
  explorerItems,
  onUpload,
  onRemove,
  aspectRatio = 1,
  interactionPolicy,
  presentation = 'field',
  actionLabel = 'Upload',
}: UploaderProps) {
  const passive = interactionPolicy === 'passive';
  const picker = React.useMemo(() => createUploadPicker(), []);
  const [internalError, setInternalError] = React.useState<string | undefined>();
  const [internalUploading, setUploading] = React.useState(false);
  const [internalRemoving, setRemoving] = React.useState(false);
  const uploading = internalUploading || uploadState === 'uploading';
  const removing = internalRemoving || uploadState === 'removing';
  const [progress, setProgress] = React.useState<null | number>(null);
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [explorerOpen, setExplorerOpen] = React.useState(false);
  const mountedRef = React.useRef<boolean | null>(null);
  const resolvedAccept = resolveUploadAccept(type, accept);
  const actionsDisabled = disabled || readOnly;
  const effectiveError = errorText ?? internalError;
  const notifyValue = React.useCallback(
    (next: null | UploadAsset) => {
      onChange?.(next);
      onValueChange?.(next);
    },
    [onChange, onValueChange],
  );

  React.useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
    };
  }, []);

  const isMounted = React.useCallback(() => mountedRef.current === true, []);

  const setProgressSafe = React.useCallback(
    (next: null | number) => {
      if (!isMounted()) {
        return;
      }

      setProgress(clampProgress(next));
    },
    [isMounted],
  );

  const acceptPicked = React.useCallback(
    async (picked: null | UploadAsset) => {
      if (!picked || !isMounted() || passive || actionsDisabled || uploading || removing) return;
      setInternalError(undefined);
      const validationError = validateUploadAsset({
        accept: resolvedAccept,
        asset: picked,
        maxSizeBytes,
        validate: validatePicked,
      });
      if (validationError) {
        setInternalError(validationError);
        onValidationError?.({ message: validationError });
        return;
      }
      notifyValue(picked);
      onUploadRequest?.({ asset: picked });
      if (!onUpload) return;

      setUploading(true);
      setProgressSafe(0);
      try {
        const uploaded = await onUpload(picked, { setProgress: setProgressSafe });
        if (!isMounted()) return;
        notifyValue(uploaded);
        setUploading(false);
        setProgress(null);
      } catch (error) {
        if (!isMounted()) return;
        setInternalError(formatUnknownError(error));
        setUploading(false);
        setProgress(null);
      }
    },
    [
      actionsDisabled,
      isMounted,
      maxSizeBytes,
      notifyValue,
      onUpload,
      onUploadRequest,
      onValidationError,
      passive,
      removing,
      resolvedAccept,
      setProgressSafe,
      uploading,
      validatePicked,
    ],
  );

  const handlePick = React.useCallback(async () => {
    if (passive || actionsDisabled || uploading || removing) return;
    if (explorerItems !== undefined) {
      setExplorerOpen(true);
      return;
    }
    setInternalError(undefined);
    try {
      await acceptPicked(await picker.pickAsync({ accept: resolvedAccept, type }));
    } catch (error) {
      if (isMounted()) setInternalError(formatUnknownError(error));
    }
  }, [
    acceptPicked,
    actionsDisabled,
    explorerItems,
    isMounted,
    passive,
    picker,
    removing,
    resolvedAccept,
    type,
    uploading,
  ]);

  const handleRemove = React.useCallback(async () => {
    if (passive || actionsDisabled || uploading || removing || !value) {
      return;
    }

    setInternalError(undefined);
    if (onRemoveRequest) {
      onRemoveRequest({ asset: value });
      return;
    }
    if (!onRemove) {
      notifyValue(null);
      return;
    }

    setRemoving(true);
    try {
      await onRemove(value);
      if (isMounted()) {
        notifyValue(null);
        setRemoving(false);
      }
    } catch (error) {
      if (isMounted()) {
        setInternalError(formatUnknownError(error));
        setRemoving(false);
      }
    }
  }, [
    actionsDisabled,
    isMounted,
    notifyValue,
    onRemove,
    onRemoveRequest,
    passive,
    removing,
    uploading,
    value,
  ]);

  const canPreviewImage = type === 'image' && resolveRenderableAssetUrl(value) !== null;
  const pickerAction = (
    <Button
      disabled={actionsDisabled || uploading || removing}
      interactionPolicy={interactionPolicy}
      loading={presentation === 'button' ? uploading : undefined}
      testID={presentation === 'button' ? testID : undefined}
      onPress={() => {
        void handlePick();
      }}
    >
      {presentation === 'button' ? actionLabel : value ? 'Replace file' : 'Select file'}
    </Button>
  );

  return (
    <>
      {presentation === 'button' ? (
        <View gap="xs">
          {pickerAction}
          {effectiveError ? <Text color="danger">{effectiveError}</Text> : null}
        </View>
      ) : (
        <UploaderField
          actionsDisabled={actionsDisabled}
          aspectRatio={aspectRatio}
          asset={value}
          canPreviewImage={canPreviewImage}
          description={description}
          disabled={disabled}
          errorText={effectiveError}
          helperText={helperText}
          interactionPolicy={interactionPolicy}
          label={label}
          maxSizeBytes={maxSizeBytes}
          pickerAction={pickerAction}
          progress={progress}
          readOnly={readOnly}
          removing={removing}
          required={required}
          resolvedAccept={resolvedAccept}
          testID={testID}
          type={type}
          uploading={uploading}
          uploadProgress={uploadProgress}
          onPreview={() => setPreviewOpen(true)}
          onRemove={() => {
            void handleRemove();
          }}
        />
      )}

      {explorerItems !== undefined ? (
        <Modal visible={explorerOpen} onRequestClose={() => setExplorerOpen(false)}>
          <Explorer
            height={360}
            interactionPolicy={interactionPolicy}
            items={explorerItems}
            onActivate={({ id }) => {
              const chosen = explorerItems.find((item) => item.id === id)?.uploadAsset;
              setExplorerOpen(false);
              if (chosen) {
                void acceptPicked(chosen).catch((error: unknown) => {
                  if (isMounted()) setInternalError(formatUnknownError(error));
                });
              }
            }}
          />
        </Modal>
      ) : null}

      {canPreviewImage ? (
        <Modal visible={previewOpen} onRequestClose={() => setPreviewOpen(false)}>
          <View gap="m">
            <Image aspectRatio={aspectRatio} fit="contain" source={value} />
            <View direction="row" justify="flex-end">
              <Button
                color="neutral"
                interactionPolicy={interactionPolicy}
                variant="soft"
                onPress={() => setPreviewOpen(false)}
              >
                Close
              </Button>
            </View>
          </View>
        </Modal>
      ) : null}
    </>
  );
}

/*** Renders the full field presentation around the shared picker action. */
function UploaderField({
  actionsDisabled,
  aspectRatio,
  asset,
  canPreviewImage,
  description,
  disabled,
  errorText,
  helperText,
  interactionPolicy,
  label,
  maxSizeBytes,
  pickerAction,
  onPreview,
  onRemove,
  progress,
  readOnly,
  removing,
  required,
  resolvedAccept,
  testID,
  type,
  uploading,
  uploadProgress,
}: {
  actionsDisabled: boolean;
  aspectRatio: number;
  asset: null | UploadAsset;
  canPreviewImage: boolean;
  description: React.ReactNode;
  disabled: boolean;
  errorText: React.ReactNode;
  helperText: React.ReactNode;
  interactionPolicy: UploaderProps['interactionPolicy'];
  label: React.ReactNode;
  maxSizeBytes: number | undefined;
  pickerAction: React.ReactNode;
  progress: null | number;
  readOnly: boolean;
  removing: boolean;
  required: boolean | undefined;
  resolvedAccept: string | undefined;
  testID: string | undefined;
  type: UploadType;
  uploading: boolean;
  uploadProgress: number | undefined;
  onPreview: () => void;
  onRemove: () => void;
}) {
  return (
    <Field
      description={description}
      disabled={disabled}
      errorText={errorText}
      helperText={helperText}
      interactionPolicy={interactionPolicy}
      invalid={Boolean(errorText)}
      label={label}
      readOnly={readOnly}
      required={required}
      testID={testID}
    >
      <View gap="m">
        <UploadPresentation aspectRatio={aspectRatio} asset={asset} type={type} />

        {resolvedAccept || maxSizeBytes ? (
          <View gap="xs">
            {resolvedAccept ? (
              <Text emphasis="muted" variant="caption">
                Accepted: {resolvedAccept}
              </Text>
            ) : null}
            {maxSizeBytes ? (
              <Text emphasis="muted" variant="caption">
                Max size: {formatBytes(maxSizeBytes)}
              </Text>
            ) : null}
          </View>
        ) : null}

        {uploading ? (
          <View gap="xs">
            <Text emphasis="muted" variant="caption">
              Uploading…
            </Text>
            {uploadProgress !== undefined || progress !== null ? (
              <ProgressBar max={1} value={clampProgress(uploadProgress ?? progress) ?? 0} />
            ) : null}
          </View>
        ) : null}

        <View direction={{ base: 'column', md: 'row' }} gap="s">
          {pickerAction}

          {asset ? (
            <Button
              color="danger"
              disabled={actionsDisabled || uploading || removing}
              interactionPolicy={interactionPolicy}
              loading={removing}
              variant="outline"
              onPress={onRemove}
            >
              Remove
            </Button>
          ) : null}

          {canPreviewImage ? (
            <Button
              color="neutral"
              interactionPolicy={interactionPolicy}
              variant="soft"
              onPress={onPreview}
            >
              Preview
            </Button>
          ) : null}
        </View>
      </View>
    </Field>
  );
}

/*** Renders image previews or generic file metadata without exposing picker-specific assets. */
function UploadPresentation({
  asset,
  aspectRatio,
  type,
}: {
  aspectRatio: number;
  asset: null | UploadAsset;
  type: UploadType;
}) {
  if (type === 'image') {
    return <Image aspectRatio={aspectRatio} source={asset} />;
  }

  return (
    <View borderWidth={1} p="m" radius="m">
      <View direction="row" gap="s">
        <Icon name={resolveUploadIcon(type)} size={22} />
        <View gap="xs">
          <Text variant="label" weight="semiBold">
            {asset?.fileName ?? 'No file selected'}
          </Text>
          {asset?.contentType ? (
            <Text emphasis="muted" variant="caption">
              {asset.contentType}
            </Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}

/*** Resolves the native picker default while allowing accept to remain the precise restriction. */
function resolveUploadAccept(type: UploadType, accept: string | undefined): string | undefined {
  if (accept) {
    return accept;
  }

  if (type === 'image') {
    return 'image/*';
  }

  if (type === 'video') {
    return 'video/*';
  }

  return undefined;
}

/*** Resolves an upload asset URL when it can be rendered directly. */
function resolveRenderableAssetUrl(asset: null | UploadAsset): null | string {
  if (!asset) {
    return null;
  }

  switch (asset.kind) {
    case 'local':
      return asset.uri;
    case 'url':
      return asset.url;
    case 'storage':
      return asset.publicUrl ?? null;
  }
}

/*** Resolves a generic icon for the selected upload mode. */
function resolveUploadIcon(
  type: UploadType,
): 'attach-outline' | 'document-text-outline' | 'videocam-outline' {
  switch (type) {
    case 'video':
      return 'videocam-outline';
    case 'document':
      return 'document-text-outline';
    case 'file':
    case 'image':
      return 'attach-outline';
  }
}

/*** Clamps progress callbacks into the normalized 0..1 range. */
function clampProgress(value: null | number): null | number {
  if (value === null || !Number.isFinite(value)) {
    return null;
  }

  return Math.max(0, Math.min(1, value));
}

/*** Converts unknown picker/upload failures into user-facing text. */
function formatUnknownError(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim().length > 0) {
    return error;
  }

  return 'Something went wrong.';
}
