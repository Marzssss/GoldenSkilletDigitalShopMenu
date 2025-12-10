# Golden Skillet Digital Menu Board

Enterprise-grade TV digital menu signage system built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

![Golden Skillet](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## Features

✅ **TV & Signage Optimized** - Full-screen 16:9 layout for 1080p & 4K displays  
✅ **Distance Readable** - Typography scaled for 6-15+ ft viewing distance  
✅ **High Contrast** - Dark theme with golden accents for variable lighting  
✅ **Data-Driven** - Strongly typed menu data with easy updates  
✅ **Time-Based Filtering** - Automatic breakfast vs all-day menu switching  
✅ **Promo System** - Scheduled promotional overlays with smooth animations  
✅ **Auto-Refresh** - Configurable refresh to pick up menu changes  
✅ **Premium Animations** - Staggered entrances, subtle glows, rotating features

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
npm start
```

## Display Routes

| Route | Description |
|-------|-------------|
| `/display` | Full-screen TV menu board |
| `/` | Home/admin (placeholder) |

## Configuration

### Display Settings (`lib/displayConfig.ts`)

```typescript
export const DISPLAY_CONFIG = {
    screenId: 'main-display-01',
    refreshIntervalMs: 600000,      // 10 minutes
    promos: {
        enabled: true,
        intervalMs: 300000,         // 5 minutes
        durationMs: 15000,          // 15 seconds
    },
    appVersion: '1.0.0',
};
```

### Time Windows (`lib/timeOfDay.ts`)

```typescript
export const BREAKFAST_UNTIL_HOUR = 11; // 11:00 AM
```

## Menu Data (`data/menu.ts`)

Update the menu by editing the `menu` object:

```typescript
export const menu: Menu = {
    meta: {
        restaurantName: "Golden Skillet",
        tagline: "Smashburgers • Cheesesteaks • Wings",
        // ...
    },
    categories: [
        {
            id: "burgers",
            name: "Burgers",
            items: [
                {
                    id: "smashburger-double",
                    name: "Smashburger (Double)",
                    price: 12.99,
                    tags: ["popular"],
                    timeWindows: ["all-day"],
                },
            ],
        },
    ],
    promos: [
        {
            id: "promo-wings",
            title: "32-Piece Wing Combo",
            subtitle: "$49.99",
            durationSeconds: 10,
            active: true,
        },
    ],
};
```

### Menu Tags

| Tag | Display | Style |
|-----|---------|-------|
| `popular` | ★ POPULAR | Gold badge with glow |
| `spicy` | 🔥 SPICY | Red badge |
| `new` | NEW | Blue badge |
| `chef-special` | CHEF'S PICK | Purple badge |
| `limited` | LIMITED | Orange badge |

### Time Windows

| Value | When Shown |
|-------|------------|
| `breakfast` | Before 11:00 AM |
| `all-day` | All operating hours |

## Deployment

### Vercel (Recommended)

```bash
vercel
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci && npm run build
CMD ["npm", "start"]
EXPOSE 3000
```

### Raspberry Pi / Digital Signage

1. Deploy to Vercel or self-host
2. Set TV browser to kiosk mode pointing to `/display`
3. Configure auto-refresh in system settings

## Project Structure

```
├── app/
│   ├── display/
│   │   └── page.tsx          # TV display route
│   ├── globals.css           # Design system tokens
│   └── layout.tsx            # Root layout with fonts
├── components/
│   ├── layout/
│   │   ├── DisplayShell.tsx  # TV-safe container
│   │   └── VisualPanel.tsx   # Featured item rotator
│   └── menu/
│       ├── MenuBoard.tsx     # Main menu grid
│       ├── MenuCategory.tsx  # Category section
│       ├── MenuHeader.tsx    # Brand header
│       ├── MenuItemRow.tsx   # Individual item
│       ├── MenuBadges.tsx    # Tag badges
│       └── PromoOverlay.tsx  # Promotional slides
├── data/
│   └── menu.ts               # Menu data & types
└── lib/
    ├── displayConfig.ts      # Display settings
    ├── timeOfDay.ts          # Time-based filtering
    └── utils.ts              # Utility functions
```

## Design Specifications

### Typography Scale (1080p)
- Header: 48-80px (clamp)
- Category: 28-48px (clamp)
- Item Name: 24-36px (clamp)
- Description: 16-24px (clamp)

### Color Palette
- Background: `#0D0D0D` (near black)
- Gold Accent: `#FFC107`
- Text: `#F5F5F5` (off-white)
- Muted: `#9E9E9E`

### TV Safe Area
- 3% padding on all sides (configurable)

## Future Enhancements

- [ ] CMS integration for non-developer updates
- [ ] Multi-screen support with different category filters
- [ ] Real-time price updates via WebSocket
- [ ] 3D animated food renders
- [ ] Video background support in VisualPanel

## License

Private - Golden Skillet © 2025
