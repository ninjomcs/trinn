import { FeaturesSection, HeroSection } from "./components/landing";

const App = () => {
    return (
        <div className="flex flex-1 items-center justify-center py-4 sm:py-6">
            <main id="top" className="grid w-full max-w-5xl gap-10">
                <HeroSection />
                <FeaturesSection />
            </main>
        </div>
    );
};

export default App;
