import {
    FeaturesSection,
    HeroSection,
    SiteHeader,
} from "./components/landing";

const App = () => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-600 antialiased dark:bg-slate-950 dark:text-slate-300">
            <div className="relative mx-auto min-h-screen w-full max-w-6xl">
                <div className="absolute inset-x-0 top-0 px-4 sm:px-6 lg:px-8">
                    <SiteHeader />
                </div>

                <div className="flex items-center justify-center px-8 pt-25 pb-10 sm:min-h-screen ">
                    <main id="top" className="grid w-full max-w-5xl gap-10">
                        <HeroSection />
                        <FeaturesSection />
                    </main>
                </div>
            </div>
        </div>
    );
};

export default App;
