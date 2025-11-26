import Navbar from "./Navbar";

export default function Layout({ children }) {
    return (
        <div className="min-h-screen bg-carbon-pattern bg-fixed text-white flex">
            <Navbar />
            <main className="flex-1 ml-64 p-8 overflow-x-hidden">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
