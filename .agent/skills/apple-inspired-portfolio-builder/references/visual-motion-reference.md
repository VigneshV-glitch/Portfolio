# Portfolio visual and motion reference

This reference supports the `apple-inspired-portfolio-builder` skill. It is a practical design checklist, not a rigid template.

## Visual signature

- One strong focal point per viewport.
- Intentional contrast between quiet space and expressive content.
- Large typography balanced by concise supporting copy.
- Strong art direction for project imagery.
- A limited palette with a clear accent strategy.
- Glass surfaces used selectively to communicate layering.
- Consistent radii, spacing, borders, and interaction states.

## Glass surface recipe

A glass surface generally combines:
- A translucent background.
- `backdrop-filter: blur(...)` with a modest blur amount.
- A subtle border.
- A restrained highlight.
- Adequate foreground contrast.

Always test against the actual background behind the surface. A glass recipe that looks good over one gradient may fail over a photograph.

## Motion hierarchy

1. **Primary motion:** hero or featured project storytelling.
2. **Secondary motion:** section entrance and media transitions.
3. **Micro motion:** button, navigation, and card feedback.

Do not give all three levels equal intensity. The primary motion should remain the most noticeable.

## Interaction checklist

- Every interactive element has hover, focus-visible, active, and disabled states as applicable.
- Keyboard users can reach and operate navigation and controls.
- Touch users are not dependent on hover.
- Motion respects reduced-motion preferences.
- No animation blocks access to content.
- Scroll interactions do not fight native scrolling.
- Effects remain subtle enough to preserve content hierarchy.

## Suggested CSS token starting point

Adapt these values to the project's brand and existing design system.

```css
:root {
  --surface-glass: rgba(255, 255, 255, 0.08);
  --surface-glass-border: rgba(255, 255, 255, 0.16);
  --text-primary: #f5f5f7;
  --text-secondary: rgba(245, 245, 247, 0.72);
  --motion-fast: 160ms;
  --motion-standard: 260ms;
  --motion-reveal: 520ms;
  --ease-standard: cubic-bezier(0.22, 1, 0.36, 1);
}

.glass-surface {
  background: var(--surface-glass);
  border: 1px solid var(--surface-glass-border);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%);
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

These are starting tokens only. Do not paste them blindly over an existing design system.
