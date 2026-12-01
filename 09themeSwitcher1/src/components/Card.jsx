import ThemeBtn from "./ThemeBtn";
import BackgroundThemeBtn from "./BackgroundThemeBtn";

export default function Card() {
    return (
        <div className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-900">


            {/* Header */}
            <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-6 text-white">
                <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/10"></div>
                <div className="absolute -bottom-12 right-16 h-24 w-24 rounded-full bg-white/10"></div>

                {/* Two toggle buttons */}
                <span className="relative z-10 mb-5 flex flex-wrap items-start justify-between gap-3">
                    <BackgroundThemeBtn />
                    <ThemeBtn />
                </span>

                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold tracking-wider">
                    DEVELOPER IN PROGRESS
                </span>

                <div className="mt-5 flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/20 text-3xl font-black shadow-lg backdrop-blur">
                        I
                    </div>

                    <div>
                        <h2 className="text-2xl font-extrabold tracking-tight">
                            Ideal
                        </h2>
                        <p className="mt-1 text-sm text-white/80">
                            Chemical Engineer × Developer
                        </p>
                    </div>
                </div>

                <p className="mt-5 max-w-xs text-sm leading-6 text-white/90">
                    Turning curiosity into code, one problem at a time.
                </p>
            </div>

            {/* Main content */}
            <div className="p-6">

                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        My Current Quest
                    </h3>
                    <span className="text-2xl">🚀</span>
                </div>

                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                    Building my development skills, mastering DSA, and preparing
                    for exciting tech opportunities.
                </p>

                {/* Skill tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-lg bg-blue-100 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        C++
                    </span>
                    <span className="rounded-lg bg-cyan-100 px-3 py-1.5 text-xs font-semibold text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300">
                        React
                    </span>
                    <span className="rounded-lg bg-purple-100 px-3 py-1.5 text-xs font-semibold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                        Tailwind CSS
                    </span>
                    <span className="rounded-lg bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700 dark:bg-green-950 dark:text-green-300">
                        DSA
                    </span>
                </div>

                {/* Interests */}
                <div className="mt-6 border-t border-gray-200 pt-5 dark:border-gray-700">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Outside the Code
                    </h3>

                    <div className="mt-4 grid grid-cols-3 gap-3">
                        <div className="rounded-xl bg-gray-50 p-3 text-center dark:bg-gray-800">
                            <div className="text-2xl">♟️</div>
                            <p className="mt-2 text-xs font-semibold text-gray-700 dark:text-gray-200">
                                Chess
                            </p>
                        </div>

                        <div className="rounded-xl bg-gray-50 p-3 text-center dark:bg-gray-800">
                            <div className="text-2xl">🧩</div>
                            <p className="mt-2 text-xs font-semibold text-gray-700 dark:text-gray-200">
                                DSA
                            </p>
                        </div>

                        <div className="rounded-xl bg-gray-50 p-3 text-center dark:bg-gray-800">
                            <div className="text-2xl">🎮</div>
                            <p className="mt-2 text-xs font-semibold text-gray-700 dark:text-gray-200">
                                Gaming
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-6 flex items-center justify-between rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                    <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            PERSONAL MOTTO
                        </p>
                        <p className="mt-1 text-sm font-bold text-indigo-700 dark:text-indigo-300">
                            Learn. Build. Improve.
                        </p>
                    </div>
                    <span className="text-2xl">⚡</span>
                </div>

            </div>
        </div>
    );
}