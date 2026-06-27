export interface Product {
    id: string;
    name: string;
    subName: string;
    price: string;
    description: string;
    folderPath: string; // Path to folder containing frame-001.jpg to frame-147.jpg
    themeColor: string;
    gradient: string;
    features: string[];
    stats: { label: string; val: string }[];
    section1: { title: string; subtitle: string };
    section2: { title: string; subtitle: string };
    section3: { title: string; subtitle: string };
    section4: { title: string; subtitle: string };
    detailsSection: { title: string; description: string; imageAlt: string; imageSrc: string };
    freshnessSection: { title: string; description: string };
    buyNowSection: {
        price: string;
        unit: string;
        processingParams: string[];
        deliveryPromise: string;
        returnPolicy: string;
    };
}

// Reusing the same image sequence for all since we have 1 video source.
// We differentiate by Theme Color and Text.
export const products: Product[] = [
    {
        id: "velluto",
        name: "Velluto Nero",
        subName: "The Dark Ritual",
        price: "$8.50",
        description: "Espresso - Dark Chocolate - Silk Foam",
        folderPath: "/images", // Points to public/images where frame-001.jpg lives
        themeColor: "#D4AF37", // Gold
        gradient: "linear-gradient(135deg, #1a1a1a 0%, #000000 100%)",
        features: ["Rich Crema", "High Body", "Low Acidity"],
        stats: [{ label: "Intensity", val: "9/10" }, { label: "Roast", val: "Dark" }, { label: "Origin", val: "Italy" }],
        section1: { title: "Velluto Nero.", subtitle: "The Dark Ritual." },
        section2: { title: "Liquid velvet.", subtitle: "A texture so smooth it defies physics. Dark chocolate notes meet a silken foam." },
        section3: { title: "Awaken the senses.", subtitle: "Every sip is a journey into the depths of flavor complexity." },
        section4: { title: "Crafted for the bold.", subtitle: "" },
        detailsSection: {
            title: "The Signature Blend",
            description: "Our Vulluto Nero is the result of 15 years of roasting mastery. We blend high-altitude Arabica with a touch of premium Robusta to create a crema so thick it creates a seal on the cup.",
            imageAlt: "Velluto Nero Details",
            imageSrc: "/images/velluto_beans.png"
        },
        freshnessSection: {
            title: "Roasted to Order",
            description: "We don't believe in warehousing coffee. Every batch of Velluto Nero is roasted in small 5kg batches and shipped within 24 hours of cooling."
        },
        buyNowSection: {
            price: "$8.50",
            unit: "per doppios",
            processingParams: ["Washed Process", "Drum Roasted", "Hand Sorted"],
            deliveryPromise: "Delivered fresh. Grind calibration available on request.",
            returnPolicy: "First cup guarantee."
        }
    },
    {
        id: "gold",
        name: "Gold Arabica",
        subName: "Pure Sunshine",
        price: "$12.00",
        description: "Single Origin - Honey Process - Floral",
        folderPath: "/images",
        themeColor: "#E6C15C",
        gradient: "linear-gradient(135deg, #2b2b2b 0%, #1a1a1a 100%)",
        features: ["100% Arabica", "Honey Process", "Micro Lot"],
        stats: [{ label: "Acidity", val: "Bright" }, { label: "Score", val: "92+" }, { label: "Origin", val: "Ethiopia" }],
        section1: { title: "Gold Arabica.", subtitle: "Pure Sunshine." },
        section2: { title: "Floral brilliance.", subtitle: "Notes of jasmine and bergamot dance on the palate." },
        section3: { title: "Ethically brilliant.", subtitle: "Sourced directly from the Yirgacheffe cooperative." },
        section4: { title: "A morning revelation.", subtitle: "" },
        detailsSection: {
            title: "The Golden Harvest",
            description: "Hand-picked at peak ripeness, these cherries are processed using the 'Honey' method, leaving some mucilage on the bean for a natural sweetness.",
            imageAlt: "Gold Arabica Details",
            imageSrc: "/images/gold_beans.jpg" // Temporary fallback
        },
        freshnessSection: {
            title: "Air Flown",
            description: "From Addis Ababa to your cup in record time. Vitality preservation is our priority."
        },
        buyNowSection: {
            price: "$12.00",
            unit: "per 250g bag",
            processingParams: ["Honey Process", "Light Roast", "Direct Trade"],
            deliveryPromise: "Limited availability due to micro-lot size.",
            returnPolicy: "Savor every drop."
        }
    },
    {
        id: "midnight",
        name: "Midnight Roast",
        subName: "Smoked Oak",
        price: "$9.00",
        description: "Smoky - Heavy Body - Cocoa Finish",
        folderPath: "/images",
        themeColor: "#8D6E63",
        gradient: "linear-gradient(135deg, #1a0f0f 0%, #000000 100%)",
        features: ["Smoked Oak", "Cocoa Finish", "Zero Acidity"],
        stats: [{ label: "Body", val: "Heavy" }, { label: "Roast", val: "French" }, { label: "Origin", val: "Sumatra" }],
        section1: { title: "Midnight Roast.", subtitle: "Into the abyss." },
        section2: { title: "Smoke and mirrors.", subtitle: "A complex interplay of smoked oak and raw cocoa nibs." },
        section3: { title: "For the night owl.", subtitle: "The perfect companion for late-night focus sessions." },
        section4: { title: "Unapologetically dark.", subtitle: "" },
        detailsSection: {
            title: "Volcanic Soil",
            description: "Grown in the volcanic soils of Sumatra, these beans absorb the earth's intensity using the Giling Basah method.",
            imageAlt: "Midnight Roast Details",
            imageSrc: "/images/midnight_beans.jpg" // Temporary fallback
        },
        freshnessSection: {
            title: "Triple Seal",
            description: "Packed in valve-sealed bags with nitrogen flushing to ensure zero oxidation."
        },
        buyNowSection: {
            price: "$9.00",
            unit: "per 340g bag",
            processingParams: ["Wet Hulled", "French Roast", "Shade Grown"],
            deliveryPromise: "Fresh roast guaranteed.",
            returnPolicy: "Boldness guaranteed."
        }
    }
];
