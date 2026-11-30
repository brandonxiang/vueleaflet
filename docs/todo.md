# Maintenance Checklist

Use this checklist when changing components, examples, or build tooling. See the [roadmap](leaflet-component-roadmap.md) for planned scope.

## Component changes

- [ ] Verify the component creates the right Leaflet instance and attaches it to the nearest compatible parent.
- [ ] Test supported prop updates, event forwarding, and cleanup of layers, controls, and listeners on unmount.
- [ ] Keep public exports and compatibility aliases intact unless the change is intentionally breaking.
- [ ] Update the [component reference](components.md) and its [bilingual website counterpart](../examples/api-reference.ts). Add or update an example for new user-facing behavior.

## Website changes

- [ ] Update English and Simplified Chinese copy together, including accessible labels.
- [ ] Check narrow screens and confirm the example still runs and its source can be copied.
- [ ] If changing the Vapor demo, verify its separate entry and keep the regular Virtual DOM examples unaffected.

## Verification

Run the checks relevant to the change from the repository root:

```bash
vp check           # Formatting and lint
vp test run        # Unit and component tests
vpr build:example  # Website, including /vapor/
vpr check:dist     # Library bundle and declarations
```

For releases, follow the [release workflow](release.md).
