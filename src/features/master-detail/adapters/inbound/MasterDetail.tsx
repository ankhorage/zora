import { useBreakpoint } from '@ankhorage/surface';
import React from 'react';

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
  detailScroll = true,
  testID,
}: MasterDetailProps) {
  const presentation = resolveMasterDetailPresentation(useBreakpoint(), activePane, desktopMode);
  const [master, detail] = React.Children.toArray(children);
  const masterPane = <MasterPane master={master} scroll={masterScroll} testID={testID} />;
  const detailPane = <DetailPane detail={detail} scroll={detailScroll} testID={testID} />;

  if (presentation === 'master') return masterPane;
  if (presentation === 'detail') return detailPane;

  return (
    <View direction="row" flex={1} minHeight={0} minWidth={0} testID={testID}>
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
  testID,
}: Pick<MasterDetailProps, 'testID'> & { master?: React.ReactNode; scroll: boolean }) {
  return (
    <PaneRegion scroll={scroll} testID={testID ? `${testID}-master` : undefined}>
      {master}
    </PaneRegion>
  );
}

/*** Provides the independently bounded detail pane, scrolling unless the host owns its scrolling. */
function DetailPane({
  detail,
  scroll,
  testID,
}: Pick<MasterDetailProps, 'testID'> & { detail?: React.ReactNode; scroll: boolean }) {
  return (
    <PaneRegion scroll={scroll} testID={testID ? `${testID}-detail` : undefined}>
      {detail}
    </PaneRegion>
  );
}

/*** Fills the available area with a scroll region, or a bounded flex container when not scrolling. */
function PaneRegion({
  children,
  scroll,
  testID,
}: React.PropsWithChildren<{ scroll: boolean; testID?: string }>) {
  if (!scroll) {
    return (
      <View flex={1} minHeight={0} minWidth={0} testID={testID}>
        {children}
      </View>
    );
  }

  return (
    <ScrollView flex={1} minHeight={0} minWidth={0} testID={testID}>
      {children}
    </ScrollView>
  );
}
