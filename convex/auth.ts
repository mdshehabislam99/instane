import { convexAuth } from "@convex-dev/auth/server";
import Password from "@convex-dev/auth/providers/Password";

const config = convexAuth({
  providers: [
    Password({
      id: "password",
      name: "password",
    }),
  ],
});

export default config;