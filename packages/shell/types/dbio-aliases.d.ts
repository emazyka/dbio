declare module "#dbio/profile" {
  import type { DomainProfile } from "@dbio/core";

  const profile: DomainProfile;
  export default profile;
}

declare module "#dbio/demo-seed" {
  import type { DemoSeed } from "@dbio/core";

  const seed: DemoSeed;
  export default seed;
}
