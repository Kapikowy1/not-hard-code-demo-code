

export const scrollById = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    try {
        el.scrollIntoView({
            behavior: "smooth",
            block: "center",
        });
    } catch {
        el.scrollIntoView();
    }
};
