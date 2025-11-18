# SanPetrol Design System

## Typography Scale

### Headlines
- **H1 (Hero)**: `text-6xl md:text-7xl` (60px/72px) - `font-bold` - `leading-[1.08]` - `tracking-tight`
- **H2 (Section)**: `text-4xl md:text-5xl` (36px/48px) - `font-bold` - `leading-tight`
- **H3 (Subsection)**: `text-2xl md:text-3xl` (24px/30px) - `font-bold`
- **H4 (Card Title)**: `text-xl` (20px) - `font-bold`

### Body Text
- **Large**: `text-lg` (18px) - `leading-relaxed`
- **Base**: `text-base` (16px) - `leading-relaxed`
- **Small**: `text-sm` (14px) - `leading-relaxed`
- **Extra Small**: `text-xs` (12px) - `leading-normal`

### Labels/Badges
- `text-xs` - `font-semibold` - `uppercase` - `tracking-wider`

## Spacing Scale

### Section Padding
- Desktop: `py-24 md:py-32` (96px/128px)
- Container: `px-6 md:px-12` with `max-w-[1400px]`

### Component Spacing
- Between sections: `mb-16` (64px)
- Between cards: `gap-6` (24px)
- Card padding: `p-8` (32px)
- Card gap internal: `gap-4` (16px)

### Micro Spacing
- Icon + Text: `gap-2` (8px)
- Buttons gap: `gap-3` (12px)
- Stacked elements: `space-y-4` (16px)

## Colors

### Brand
- Primary: `#009ba8` (header-accent)
- Primary Dark: `#007d87` (header-accent-dark)
- Primary Light: `#00b8c7` (header-accent-light)

### Neutrals
- Text Primary: `text-gray-900`
- Text Secondary: `text-gray-600`
- Border: `border-gray-200`
- Background: `bg-white` / `bg-gray-50`

## Components

### Buttons
**Primary CTA**:
```
border-2 border-header-accent bg-header-accent
px-8 py-3.5
text-sm font-semibold uppercase tracking-wider
text-white
hover:bg-header-accent-dark hover:border-header-accent-dark
```

**Secondary**:
```
border-2 border-gray-300 bg-white
px-8 py-3.5
text-sm font-semibold uppercase tracking-wider
text-gray-900
hover:border-gray-900 hover:bg-gray-50
```

### Badges
```
border-l-2 border-header-accent bg-gray-50
px-4 py-2
text-xs font-semibold uppercase tracking-wider
```

### Cards
```
border border-gray-200 bg-white
p-8
hover:border-header-accent hover:shadow-xl
```

**With top accent**:
```
absolute left-0 top-0 h-1 w-full bg-gray-100
group-hover:bg-header-accent
```

### Icon Containers
```
h-14 w-14
border border-header-accent/20 bg-header-accent/5
```

## Border Radius
- **None**: Enterprise design uses NO rounded corners
- All buttons, cards, and containers use straight edges
- Exception: None (all rectangular)

## Shadows
- Card hover: `shadow-xl`
- Header: `shadow-sm`

## Transitions
- All: `transition-all duration-200`
- Hover effects: `duration-300`
