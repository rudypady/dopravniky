tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#3B82F6", 
                "background-light": "#F7FAFC",
                "background-dark": "#1A202C", 
                "surface-light": "#FFFFFF",
                "surface-dark": "#2D3748",
                "text-primary-light": "#1A202C",
                "text-primary-dark": "#F7FAFC",
                "text-secondary-light": "#4A5568",
                "text-secondary-dark": "#A0AEC0",
                "border-light": "#E2E8F0",
                "border-dark": "#4A5568",
                "success": "#34D399",
                "danger": "#EF4444"
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.375rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
        },
    },
}
