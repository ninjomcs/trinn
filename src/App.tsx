import { FeaturesSection, HeroSection } from "./components/landing";

const App = () => {
    return (
        <div className="flex min-h-[calc(100svh-7rem)] items-center justify-center">
            <main id="top" className="grid w-full max-w-5xl gap-10">
                <HeroSection />
                <FeaturesSection />
            </main>
        </div>
    );
};

export default App;
