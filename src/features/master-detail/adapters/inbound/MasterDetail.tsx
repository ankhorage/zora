import React from 'react';

import { useBreakpoint } from '@ankhorage/surface/use-breakpoint';

import type { MasterDetailProps } from '../../../../types/master-detail';
import { ScrollView, View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { resolveMasterDetailPresentation } from '../../application/resolveMasterDetailPresentation';

/** Renders responsive master and detail panes while leaving route transitions to the host. */
export const MasterDetail = withZoraThemeScope(MasterDetailInner);

/*** Projects the first two children into a desktop split or one compact route pane. */
function MasterDetailInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  activePane = 'master',
  desktopMode = 'split',
  children,
  masterWidth = 30,
  masterScroll = true,
  selectionDecoration,
  detailScroll = true,
  testID,
}: MasterDetailProps) {
  const presentation = resolveMasterDetailPresentation(useBreakpoint(), activePane, desktopMode);
  const [master, detail] = React.Children.toArray(children);
  const paneSelectionDecoration = presentation === 'split' ? undefined : selectionDecoration;
  const masterPane = (
    <MasterPane
      master={master}
      scroll={masterScroll}
      selectionDecoration={paneSelectionDecoration}
      testID={testID}
    />
  );
  const detailPane = (
    <DetailPane
      detail={detail}
      scroll={detailScroll}
      selectionDecoration={paneSelectionDecoration}
      testID={testID}
    />
  );

  if (presentation === 'master') return masterPane;
  if (presentation === 'detail') return detailPane;

  return (
    <View
      direction="row"
      flex={1}
      minHeight={0}
      minWidth={0}
      selectionDecoration={selectionDecoration}
      testID={testID}
    >
      <View flex={masterWidth} minHeight={0} minWidth={0}>
        {masterPane}
      </View>
      <View flex={100 - masterWidth} minHeight={0} minWidth={0}>
        {detailPane}
      </View>
    </View>
  );
}

/*** Provides the independently bounded master pane, scrolling unless the host owns its scrolling. */
function MasterPane({
  master,
  scroll,
  selectionDecoration,
  testID,
}: Pick<MasterDetailProps, 'selectionDecoration' | 'testID'> & {
  scroll: boolean;
  master?: React.ReactNode;
}) {
  return (
    <PaneRegion
      scroll={scroll}
      selectionDecoration={selectionDecoration}
      testID={testID ? `${testID}-master` : undefined}
    >
      {master}
    </PaneRegion>
  );
}

/*** Provides the independently bounded detail pane, scrolling unless the host owns its scrolling. */
function DetailPane({
  detail,
  scroll,
  selectionDecoration,
  testID,
}: Pick<MasterDetailProps, 'selectionDecoration' | 'testID'> & {
  scroll: boolean;
  detail?: React.ReactNode;
}) {
  return (
    <PaneRegion
      scroll={scroll}
      selectionDecoration={selectionDecoration}
      testID={testID ? `${testID}-detail` : undefined}
    >
      {detail}
    </PaneRegion>
  );
}

/*** Fills the available area with a scroll region, or a bounded flex container when not scrolling. */
function PaneRegion({
  children,
  scroll,
  selectionDecoration,
  testID,
}: React.PropsWithChildren<{
  scroll: boolean;
  selectionDecoration?: MasterDetailProps['selectionDecoration'];
  testID?: string;
}>) {
  if (!scroll) {
    return (
      <View
        flex={1}
        minHeight={0}
        minWidth={0}
        selectionDecoration={selectionDecoration}
        testID={testID}
      >
        {children}
      </View>
    );
  }

  return (
    <ScrollView flex={1} minHeight={0} minWidth={0} testID={testID}>
      <View minHeight={0} minWidth={0} selectionDecoration={selectionDecoration}>
        {children}
      </View>
    </ScrollView>
  );
}
