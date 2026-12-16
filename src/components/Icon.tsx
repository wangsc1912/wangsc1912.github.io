const paths = {
    arrow: "M4 12h16m-6-6 6 6-6 6",
    external: "M5 19 19 5M7 5h12v12",
    mail: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 2 10 7L22 7",
    search: "M18.5 10.5a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2.2 5.8L22 22",
    menu: "M3 5h18M3 12h18M3 19h18",
    close: "M5 5 19 19M19 5 5 19",
    university: "M2 8 12 3l10 5H2Zm3 3v6m4.7-6v6m4.6-6v6m4.7-6v6M3 20h18",
    people: "M15 20v-1.8a4.2 4.2 0 0 0-4.2-4.2H6.2A4.2 4.2 0 0 0 2 18.2V20M12 7.2a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM16 4a3.5 3.5 0 0 1 0 6.6M18 14.2a4 4 0 0 1 3.5 4V20",
    code: "m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18",
};

export default function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={paths[name]} />
        </svg>
    );
}
