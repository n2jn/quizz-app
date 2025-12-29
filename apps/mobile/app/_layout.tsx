// All import statements remain the same except you need to import `useSession` from your `ctx.tsx` file.

import { Stack } from "expo-router";
import { SplashScreenController } from "./splash";
import { SessionProvider, useSession } from "@/providers/AuthProvider/AuthProvider";
import { GluestackUIProvider } from "@quizz-app/ui";



export default function Root() {
  // Set up the auth context and render your layout inside of it.
  return (
    <GluestackUIProvider>
      <SessionProvider>
        <SplashScreenController />
        <RootNavigator />
      </SessionProvider>
    </GluestackUIProvider>

  );
}
function RootNavigator() {
  const { session } = useSession();

  return (
    <Stack>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="private" />
      </Stack.Protected>

      <Stack.Protected guard={!session}>
        <Stack.Screen name="sign-in" />
      </Stack.Protected>
    </Stack>
  );
}
