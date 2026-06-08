export default defineAppConfig({
  ui: {
    colors: {
      primary: "blue",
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
