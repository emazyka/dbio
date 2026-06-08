export default defineAppConfig({
  ui: {
    colors: {
      primary: "emerald",
      neutral: "slate"
    },
    textarea: {
      slots: {
        base: "bg-elevated/50"
      }
    },
    card: {
      slots: {
        root: "ring ring-default"
      }
    }
  }
});
