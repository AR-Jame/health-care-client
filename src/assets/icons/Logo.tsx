const Logo = () => {
    return (
        <div className="inline-flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-400/10 ring-1 ring-emerald-400/40">
                <span className="text-xs font-semibold tracking-tight text-emerald-300">H</span>
            </div>
            <span className="text-sm font-semibold tracking-tight text-slate-50">healio</span>
        </div>
    );
};

export default Logo;