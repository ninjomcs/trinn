import { FeatureCard } from "./FeatureCard";

const features = [
    {
        title: "Easily create digestible workflows",
        description:
            "Break complex tasks into short steps with clean structure and readable flow.",
    },
    {
        title: "Share with friends and colleagues",
        description:
            "Send one link and keep everyone aligned on the same process.",
    },
    {
        title: "No registration or login required, ever",
        description:
            "Start immediately without friction so ideas can move at the speed of your work.",
    },
];

export const FeaturesSection = () => {
    return (
        <section
            id="features"
            aria-label="Key features"
            className="grid gap-4 md:grid-cols-3"
        >
            {features.map((feature) => (
                <FeatureCard
                    key={feature.title}
                    title={feature.title}
                    description={feature.description}
                />
            ))}
        </section>
    );
};
