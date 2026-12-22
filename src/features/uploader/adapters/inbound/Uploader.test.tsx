import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

interface ButtonProps {
  children?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  testID?: string;
}

const buttonProps: ButtonProps[] = [];

await mock.module('@ankhorage/utility/number', () => ({
  formatBytes: (value: number) => `${value} B`,
}));

await mock.module('../../../button/public', () => ({
  Button: (props: ButtonProps) => {
    buttonProps.push(props);
    return (
      <button data-disabled={String(props.disabled)} data-loading={String(props.loading)}>
        {props.children}
      </button>
    );
  },
}));

await mock.module('../../../explorer/public', () => ({ Explorer: () => <div /> }));
await mock.module('../../../form/public', () => ({
  Field: ({ children }: React.PropsWithChildren) => <fieldset>{children}</fieldset>,
}));
await mock.module('../../../icon/public', () => ({ Icon: () => <span /> }));
await mock.module('../../../image/public', () => ({ Image: () => <img alt="" /> }));
await mock.module('../../../layout/public', () => ({
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
await mock.module('../../../modal/public', () => ({ Modal: () => <div /> }));
await mock.module('../../../progress/public', () => ({ ProgressBar: () => <progress /> }));
await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <T,>(component: T) => component,
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));
await mock.module('../../composition/createUploadPicker', () => ({
  createUploadPicker: () => ({ pickAsync: () => Promise.resolve(null) }),
}));

const { Uploader } = await import('./Uploader');

test('renders a compact configured action without the field presentation', () => {
  buttonProps.length = 0;

  const markup = renderToStaticMarkup(
    <Uploader actionLabel="Add asset" presentation="button" testID="upload-action" />,
  );

  expect(markup).toContain('Add asset');
  expect(markup).not.toContain('<fieldset>');
  expect(buttonProps[0]).toMatchObject({
    children: 'Add asset',
    disabled: false,
    loading: false,
    testID: 'upload-action',
  });
});

test('keeps the field presentation and its existing picker label by default', () => {
  buttonProps.length = 0;

  const markup = renderToStaticMarkup(<Uploader label="Attachment" />);

  expect(markup).toContain('<fieldset>');
  expect(markup).toContain('Select file');
  expect(buttonProps[0]).toMatchObject({
    children: 'Select file',
    loading: undefined,
    testID: undefined,
  });
});

test('keeps compact upload actions busy, disabled, and explicit about errors', () => {
  buttonProps.length = 0;

  const markup = renderToStaticMarkup(
    <Uploader errorText="Upload failed." presentation="button" uploadState="uploading" />,
  );

  expect(markup).toContain('Upload failed.');
  expect(buttonProps[0]).toMatchObject({
    children: 'Upload',
    disabled: true,
    loading: true,
  });
});
