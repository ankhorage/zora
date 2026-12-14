import type { InteractionPolicy } from '@ankhorage/surface';

import type { ZoraButtonLabel } from '../../../../types/button';
import { Button } from '../../../button/public';
import { View } from '../../../layout/public';

type AuthFormSignInActionProps = Readonly<{
  disabled: boolean;
  interactionPolicy: InteractionPolicy | undefined;
  label: ZoraButtonLabel;
  loading: boolean;
  onSignIn: () => Promise<void> | void;
}>;

/*** Render the optional secondary sign-in action shared by account-recovery and sign-up forms. */
export function AuthFormSignInAction({
  disabled,
  interactionPolicy,
  label,
  loading,
  onSignIn,
}: AuthFormSignInActionProps) {
  return (
    <View direction="row" gap="s" wrap="wrap">
      <Button
        color="neutral"
        disabled={disabled || loading}
        interactionPolicy={interactionPolicy}
        size="s"
        variant="ghost"
        onPress={() => {
          void onSignIn();
        }}
      >
        {label}
      </Button>
    </View>
  );
}
