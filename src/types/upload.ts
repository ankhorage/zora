import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { ZoraButtonLabel } from './button';
import type { ExplorerItem } from './explorer';

export type UploadType = 'document' | 'file' | 'image' | 'video';

export type UploaderPresentation = 'button' | 'field';

export interface UploadAssetBase {
  alt?: string;
  contentType?: string;
  createdAt?: string;
  fileName?: string;
  height?: number;
  sizeBytes?: number;
  width?: number;
}

export type UploadAsset =
  | (UploadAssetBase & {
      bucket: string;
      kind: 'storage';
      path: string;
      publicUrl?: string;
      storageId?: string;
    })
  | (UploadAssetBase & {
      kind: 'local';
      uri: string;
    })
  | (UploadAssetBase & {
      kind: 'url';
      url: string;
    });

export interface UploadProgressContext {
  setProgress: (progress: null | number) => void;
}

export interface ValidateUploadAssetInput {
  asset: UploadAsset;
  accept?: string;
  maxSizeBytes?: number;
  validate?: (asset: UploadAsset) => string | undefined;
}

export type UploaderExplorerItem = ExplorerItem & { readonly uploadAsset: UploadAsset };

export interface UploaderProps extends ZoraBaseProps {
  accept?: string;
  actionLabel?: ZoraButtonLabel;
  aspectRatio?: number;
  description?: React.ReactNode;
  disabled?: boolean;
  errorText?: React.ReactNode;
  /** If supplied, Uploader opens the canonical app-owned Explorer instead of an OS picker. */
  explorerItems?: readonly UploaderExplorerItem[];
  helperText?: React.ReactNode;
  label?: React.ReactNode;
  maxSizeBytes?: number;
  presentation?: UploaderPresentation;
  readOnly?: boolean;
  required?: boolean;
  type?: UploadType;
  uploadProgress?: number;
  uploadState?: 'idle' | 'removing' | 'uploading';
  value?: null | UploadAsset;
  onChange?: (next: null | UploadAsset) => void;
  onRemove?: (current: UploadAsset) => Promise<void> | void;
  onRemoveRequest?: (event: { asset: UploadAsset }) => void;
  onUpload?: (asset: UploadAsset, context: UploadProgressContext) => Promise<UploadAsset>;
  onUploadRequest?: (event: { asset: UploadAsset }) => void;
  onValidationError?: (event: { message: string }) => void;
  onValueChange?: (next: null | UploadAsset) => void;
  validatePicked?: (asset: UploadAsset) => string | undefined;
}
