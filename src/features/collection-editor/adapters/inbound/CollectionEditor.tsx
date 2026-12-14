import React from 'react';

import type { CollectionEditorProps } from '../../../../types/collection-editor';
import { Button } from '../../../button/public';
import { IconButton } from '../../../button/public';
import { Card } from '../../../card/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../typography/public';

function CollectionEditorInner<TItem>({
  themeId: _themeId,
  mode: _mode,
  title,
  description,
  items,
  renderItem,
  onAdd,
  onRemove,
  onMove,
  addLabel = 'Add Item',
  emptyLabel = 'No items yet.',
  disabled,
  testID,
  interactionPolicy,
}: CollectionEditorProps<TItem>) {
  const isEmpty = items.length === 0;

  return (
    <Card
      compact
      actions={
        onAdd ? (
          <Button
            disabled={disabled}
            interactionPolicy={interactionPolicy}
            size="s"
            variant="soft"
            onPress={onAdd}
          >
            {addLabel}
          </Button>
        ) : null
      }
      description={description}
      interactionPolicy={interactionPolicy}
      testID={testID}
      title={title}
    >
      <View gap="s">
        {isEmpty ? (
          <View py="m">
            <Text align="center" emphasis="muted">
              {emptyLabel}
            </Text>
          </View>
        ) : (
          items.map((item, index) => (
            <View bg="subtle" borderColor="border" borderWidth={1} key={index} p="s" radius="m">
              <View align="center" direction="row" gap="m">
                <View flex={1}>
                  {renderItem({
                    item,
                    index,
                    remove: () => onRemove?.(index),
                    moveUp: () => onMove?.(index, index - 1),
                    moveDown: () => onMove?.(index, index + 1),
                    canMoveUp: index > 0,
                    canMoveDown: index < items.length - 1,
                  })}
                </View>
                <View direction="row" gap="xs">
                  {onMove ? (
                    <>
                      <IconButton
                        disabled={disabled ?? index === 0}
                        icon={{ name: 'arrow-up-outline' }}
                        interactionPolicy={interactionPolicy}
                        label="Move Up"
                        size="s"
                        variant="ghost"
                        onPress={() => onMove(index, index - 1)}
                      />
                      <IconButton
                        disabled={disabled ?? index === items.length - 1}
                        icon={{ name: 'arrow-down-outline' }}
                        interactionPolicy={interactionPolicy}
                        label="Move Down"
                        size="s"
                        variant="ghost"
                        onPress={() => onMove(index, index + 1)}
                      />
                    </>
                  ) : null}
                  {onRemove ? (
                    <IconButton
                      color="danger"
                      disabled={disabled}
                      icon={{ name: 'trash-outline' }}
                      interactionPolicy={interactionPolicy}
                      label="Remove"
                      size="s"
                      variant="ghost"
                      onPress={() => onRemove(index)}
                    />
                  ) : null}
                </View>
              </View>
            </View>
          ))
        )}
      </View>
    </Card>
  );
}

/***
 * Editor pattern for adding, removing, and reordering a collection of items.
 *
 
 */
export const CollectionEditor = withZoraThemeScope(CollectionEditorInner);
