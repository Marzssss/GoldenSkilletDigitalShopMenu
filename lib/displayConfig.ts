export const DISPLAY_CONFIG = {
    // Unique ID for this screen (useful for multi-screen setups later)
    screenId: 'main-display-01',

    // How often to soft-refresh the page/data (in milliseconds)
    // 10 minutes = 10 * 60 * 1000
    refreshIntervalMs: 600000,

    // Promo / Takeover configuration
    promos: {
        enabled: true,
        intervalMs: 300000, // Show a promo every 5 minutes
        durationMs: 15000,  // Show promo for 15 seconds
    },

    // Versioning for audit
    appVersion: '1.0.0',
};
