import {
  Badge,
  Button,
  Card,
  ContentRail,
  Modal,
  IconButton,
  ListItem,
  MissingElement,
  Reader,
  ScreenSection,
  SectionHeader,
  Text,
  TreeItem,
  View,
} from '@ankhorage/zora';
import React from 'react';

export function PatternGapsSection() {
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [syncEnabled, setSyncEnabled] = React.useState(true);

  return (
    <ScreenSection title="Additional patterns">
      <SectionHeader
        title="ContentRail"
        description="Responsive horizontal shelves with a partial-next affordance and accessible controls."
      />
      <ContentRail accessibilityLabel="Featured reading" itemSize="responsive">
        {['The North Wind', 'Borrowed Light', 'A Map of Rain', 'Small Hours'].map(
          (title, index) => (
            <Card
              key={title}
              description={`A focused manifest child · ${index + 1}`}
              title={title}
              tone="subtle"
            >
              <Text emphasis="muted" variant="bodySmall">
                ContentRail sizes and scrolls generic children without owning their data or routes.
              </Text>
            </Card>
          ),
        )}
      </ContentRail>

      <SectionHeader
        title="Reader"
        description="Reader chrome and controls backed by a standalone EPUB/PDF engine."
      />
      <Reader
        format="epub"
        onOpenAppearance={() => undefined}
        onOpenContents={() => undefined}
        subtitle="EPUB preview"
        title="The North Wind"
        unavailableTitle="Select a DRM-free EPUB or PDF file to read."
      />

      <SectionHeader
        title="MissingElement"
        description="Draft-only marker for a semantic ZORA capability that has not been implemented yet."
      />
      <MissingElement
        evidenceId="reference-screen:featured-map"
        minimumHeight={180}
        reason="The current ZORA catalog has no semantic interactive map element."
        requestedCapability="Interactive location map"
      />

      <SectionHeader
        title="Modals and cards"
        description="Compose confirmation actions directly with Modal, View, Text, Button, and Card."
      />

      <Card
        title="Confirm modal"
        description="Use application-owned modal content for destructive or important decisions."
        actions={
          <Button size="s" color="danger" variant="soft" onPress={() => setConfirmOpen(true)}>
            Open confirm
          </Button>
        }
      >
        <Text emphasis="muted" variant="bodySmall">
          Opens a mock confirmation modal without performing a real action.
        </Text>
      </Card>

      <Card
        title="Composed card"
        description="Cards already own title, description, actions, footer, and content."
        actions={<IconButton icon={{ name: 'settings-outline' }} label="Card settings" size="s" />}
        footer={<Badge color="success">Ready</Badge>}
      >
        <Text emphasis="muted" variant="bodySmall">
          No additional Panel or Notice wrapper is required.
        </Text>
      </Card>

      <SectionHeader
        title="List rows"
        description="ListItem covers static, pressable, metadata, and trailing-action rows."
      />
      <Card title="ListItem" tone="subtle">
        <View gap="s">
          <ListItem
            title="Account plan"
            description="Static metadata row."
            meta={<Badge color="primary">Pro</Badge>}
          />
          <ListItem
            title="Open billing"
            description="Pressable row with a mock action."
            onPress={() => undefined}
            meta="⌘B"
          />
          <ListItem
            title="Background sync"
            description={syncEnabled ? 'Enabled' : 'Disabled'}
            action={
              <IconButton
                icon={{ name: syncEnabled ? 'pause-outline' : 'play-outline' }}
                label={syncEnabled ? 'Disable background sync' : 'Enable background sync'}
                onPress={() => setSyncEnabled((enabled) => !enabled)}
              />
            }
          />
        </View>
      </Card>

      <SectionHeader
        title="TreeItem"
        description="TreeItem is exported directly and can be shown without a full TreeView."
      />
      <Card title="Standalone TreeItem" tone="subtle">
        <TreeItem
          node={{ id: 'direct-tree-item', label: 'Direct TreeItem export', meta: 'tsx' }}
          depth={0}
          expandedIds={[]}
          expansionIndicator="chevron"
          onToggleExpand={() => undefined}
          selectedIds={[]}
        />
      </Card>

      <Modal onRequestClose={() => setConfirmOpen(false)} visible={confirmOpen}>
        <View gap="m" p="l">
          <Text weight="semiBold">Delete showcase item?</Text>
          <Text emphasis="muted" variant="bodySmall">
            This is a mock confirmation modal composed from the canonical Modal API.
          </Text>
          <Text emphasis="muted" variant="bodySmall">
            Consumers compose confirmation actions explicitly instead of using a preset wrapper.
          </Text>
          <View direction={{ base: 'column', md: 'row' }} gap="s" justify="flex-end">
            <Button variant="soft" color="neutral" onPress={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button color="danger" onPress={() => setConfirmOpen(false)}>
              Delete
            </Button>
          </View>
        </View>
      </Modal>
    </ScreenSection>
  );
}
