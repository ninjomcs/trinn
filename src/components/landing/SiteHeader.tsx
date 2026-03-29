import trinnLogo from "../../assets/trinn_logo.png";

export const SiteHeader = () => {
    return (
        <header className="flex flex-wrap items-center justify-between gap-3 bg-slate-50/85 py-4 backdrop-blur dark:bg-slate-950/80">
            <a
                className="inline-flex items-center gap-2 text-slate-900 dark:text-slate-100"
                aria-label="Trinn home"
            >
                <img src={trinnLogo} alt="Trinn logo" className="h-15 w-auto" />
            </a>
        </header>
    );
};
