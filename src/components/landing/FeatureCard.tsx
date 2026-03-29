interface FeatureCardProps {
    title: string;
    description: string;
}

export const FeatureCard = ({ title, description }: FeatureCardProps) => {
    return (
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {title}
            </h2>
            <p className="mt-2 text-sm leading-6">{description}</p>
        </article>
    );
};
