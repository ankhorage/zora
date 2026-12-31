import React from 'react';

import type { SelectProps } from '../../../../types/select';

import { SelectInline } from './SelectInline';
import { SelectInlineContext } from './SelectInlineContext';

/*** Presents inline inside a ZORA overlay and through the platform host everywhere else. */
export function SelectPresentation<TValue extends string>({
  Host,
  props,
}: SelectPresentationProps<TValue>) {
  const inline = React.use(SelectInlineContext);
  if (inline) return <SelectInline props={props} />;
  return <Host props={props} />;
}

interface SelectPresentationProps<TValue extends string> {
  readonly props: SelectProps<TValue>;
  readonly Host: (input: { readonly props: SelectProps<TValue> }) => React.ReactNode;
}
