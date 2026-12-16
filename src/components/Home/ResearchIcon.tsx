// The three illustrations share the same isometric projection as the memory stack.
const layers = [20, 10, 0];
const wires = [-24, -12, 0, 12, 24];
const network = [
    [10, 23], [10, 51], [33, 10], [33, 37], [33, 64],
    [64, 10], [64, 37], [64, 64], [87, 23], [87, 51],
];

function MemoryStack() {
    return layers.map(offset => (
        <g key={offset} transform={`translate(0 ${offset})`}>
            <path d="M10 24v5l38 19 38-19v-5" fill="var(--ice-shade)" />
            <path d="M10 24v5l38 19v-5" fill="var(--ice)" />
            <path d="m10 24 38-19 38 19-38 19z" fill={offset ? "var(--ice-light)" : "white"} />
            {!offset && (
                <g transform="matrix(1 .5 -1 .5 48 11)" strokeWidth="1.1">
                    <rect width="26" height="26" fill="var(--ice)" />
                    <path d="M0 8.7h26M0 17.3h26M8.7 0v26M17.3 0v26" />
                </g>
            )}
        </g>
    ));
}

function Crossbar() {
    return (
        <>
            <path d="m7 41 41 21 41-21v6L48 68 7 47z" fill="var(--ice)" />
            <path d="m7 41 41-21 41 21-41 21z" fill="var(--ice-light)" />
            <path d="M48 62v6" />
            <g transform="matrix(.75 .38 -.75 .38 48 36)">
                {wires.map(x => <path key={x} d={`M${x} -31v62`} strokeWidth="2.2" />)}
            </g>
            {wires.flatMap(x => wires.map(y => (
                <path key={`${x}-${y}`} d={`M${48 + (x - y) * .75} ${26 + (x + y) * .38}v10`}
                    stroke="var(--ice-shade)" strokeWidth="3.2" />
            )))}
            <g transform="matrix(.75 .38 -.75 .38 48 26)">
                {wires.map(y => <path key={y} d={`M-31 ${y}h62`} strokeWidth="2.2" />)}
            </g>
        </>
    );
}

function NeuralNetwork() {
    return (
        <>
            <path d="M10 23 33 10l31 27 23-14-23-13-31 27-23-14 23 41 31-27 23 14-23 13-31-27-23 14 23-41h31l23 41M10 51l23 13h31l23-41M33 37h31"
                stroke="var(--ice-shade)" strokeWidth="1.35" />
            {network.map(([x, y], index) => (
                <circle key={index} cx={x} cy={y} r="5" fill={index % 3 ? "var(--ice-light)" : "var(--ice)"} />
            ))}
        </>
    );
}

const drawings = { stack: MemoryStack, crossbar: Crossbar, network: NeuralNetwork };

export default function ResearchIcon({ type }: { type: keyof typeof drawings }) {
    const Drawing = drawings[type];
    return (
        <svg aria-hidden="true" viewBox="0 0 96 74" width="96" height="74" fill="none"
            stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <Drawing />
        </svg>
    );
}
