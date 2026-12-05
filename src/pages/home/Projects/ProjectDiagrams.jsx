import React from "react";

function DiagramArrow({ id, d, dashed = false }) {
    return (
        <path
            d={d}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeDasharray={dashed ? "4 4" : undefined}
            markerEnd={`url(#${id})`}
        />
    );
}

function ArrowDefs({ id }) {
    return (
        <defs>
            <marker
                id={id}
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
            >
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--accent)" />
            </marker>
        </defs>
    );
}

function NodeBox({ x, y, w, h, title, lines = [], accent = false, dashed = false }) {
    return (
        <g>
            <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx="8"
                fill="var(--surface)"
                stroke={accent ? "var(--accent)" : "var(--border)"}
                strokeWidth={accent ? "1.4" : "1.1"}
                strokeDasharray={dashed ? "5 4" : undefined}
            />
            <text
                x={x + 12}
                y={y + 22}
                fill="var(--ink)"
                fontFamily="var(--font-sans)"
                fontSize="12.5"
                fontWeight="700"
            >
                {title}
            </text>
            {lines.map((line, index) => (
                <text
                    key={`${title}-${index}`}
                    x={x + 12}
                    y={y + 40 + index * 16}
                    fill="var(--muted)"
                    fontFamily="var(--font-mono)"
                    fontSize="10.5"
                >
                    {line}
                </text>
            ))}
        </g>
    );
}

function OcrArchitectureDiagram() {
    const markerId = "arrow-ocr";
    return (
        <svg
            className="project-diagram-svg"
            viewBox="0 0 920 306"
            role="img"
            aria-label="OCR serverless AWS pipeline diagram showing Web UI upload, FastAPI Lambda storing PDFs in S3, Textract asynchronous extraction via SNS and SQS, dual-path spatial/regex matching or Bedrock Claude 3 fallback, PostgreSQL RDS persistence, and Web UI confirmation"
        >
            <ArrowDefs id={markerId} />

            {/* Row 1: Upload -> FastAPI -> S3 -> Processing Lambda -> Textract */}
            <NodeBox x={14} y={20} w={132} h={76} title="Web UI / API" lines={["Upload image/PDF", "Auth REST input"]} />
            <DiagramArrow id={markerId} d="M 146 58 L 176 58" />

            <NodeBox x={178} y={20} w={154} h={76} title="Upload Lambda" lines={["FastAPI + doc_id", "PDF convert & zip"]} />
            <DiagramArrow id={markerId} d="M 332 58 L 366 58" />
            <text x="349" y="50" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5">put</text>

            <NodeBox x={368} y={20} w={162} h={76} title="AWS S3 Bucket" lines={["/{user}/{doc_id}/", "Original PDF ref"]} />
            <DiagramArrow id={markerId} d="M 530 58 L 568 58" />
            <text x="549" y="50" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5">event</text>

            <NodeBox x={570} y={20} w={144} h={76} title="Extract Lambda" lines={["Load type queries", "Status -> QUEUED"]} />
            <DiagramArrow id={markerId} d="M 714 58 L 746 58" />

            <NodeBox x={748} y={20} w={158} h={76} title="AWS Textract" lines={["FORMS + QUERIES", "Async job engine"]} />

            {/* Async SNS/SQS Bus connecting Row 1 to Row 2 */}
            <path
                d="M 827 96 L 827 122 L 80 122 L 80 174"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.6"
                markerEnd={`url(#${markerId})`}
            />
            <rect x="348" y="110" width="224" height="22" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
            <text x="460" y="125" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="500">
                AWS SNS -&gt; SQS completion queue
            </text>

            {/* Row 2: Result Lambda -> Dual Path -> RDS -> Web UI Review */}
            <NodeBox x={14} y={176} w={132} h={84} title="Result Lambda" lines={["Poll SQS event", "Fetch OCR blocks", "Route by form"]} />

            {/* Branching connectors */}
            <path d="M 146 206 L 170 206 L 170 178 L 194 178" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
            <path d="M 146 230 L 170 230 L 170 256 L 194 256" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 4" markerEnd={`url(#${markerId})`} />

            <NodeBox x={196} y={148} w={218} h={60} title="Known / Simpler Forms" lines={["Spatial Y/X bbox sort + regex"]} />
            <NodeBox x={196} y={224} w={218} h={60} title="Complex / New Forms" lines={["AWS Bedrock (Claude 3) -> JSON"]} dashed />

            {/* Merge connectors into RDS */}
            <path d="M 414 178 L 434 178 L 434 206 L 454 206" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd={`url(#${markerId})`} />
            <path d="M 414 256 L 434 256 L 434 230 L 454 230" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 4" markerEnd={`url(#${markerId})`} />

            <NodeBox
                x={456}
                y={166}
                w={214}
                h={102}
                title="AWS RDS (PostgreSQL)"
                lines={["documents (id, s3_path)", "ocr_results (val, bbox)", "document_type_props"]}
            />

            <DiagramArrow id={markerId} d="M 670 217 L 714 217" />
            <text x="692" y="208" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5">API</text>

            <NodeBox
                x={716}
                y={166}
                w={190}
                h={102}
                title="Web UI Confirmation"
                lines={["Render fields + S3 PDF", "Bounding-box overlays", "Save -> CONFIRMED"]}
            />
        </svg>
    );
}

function ReliableUdpDiagram() {
    const markerId = "arrow-udp";
    return (
        <svg
            className="project-diagram-svg"
            viewBox="0 0 920 314"
            role="img"
            aria-label="Reliable UDP protocol architecture showing 3-way handshake state machine, sender chunking and 10-slot sliding window, unreliable UDP socket, receiver out-of-order buffer, contiguous file drain, and cumulative ACK feedback loop"
        >
            <ArrowDefs id={markerId} />

            {/* Top Strip: 3-Way Handshake FSM */}
            <rect x="14" y="14" width="892" height="66" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.1" strokeDasharray="5 4" />
            <text x="28" y="39" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
                1. Connection Setup (3-Way Handshake FSM)
            </text>
            <text x="28" y="58" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10.5">
                IDLE -&gt; SYN_SENT / SYN_RECV -&gt; CONNECTED · 1000ms poll retries
            </text>

            <rect x="448" y="28" width="94" height="36" rx="6" fill="var(--subtle)" stroke="var(--border)" />
            <text x="495" y="50" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10.5">SYN (seq=0)</text>
            <DiagramArrow id={markerId} d="M 542 46 L 566 46" />

            <rect x="568" y="28" width="118" height="36" rx="6" fill="var(--subtle)" stroke="var(--border)" />
            <text x="627" y="50" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10.5">SYN-ACK (1)</text>
            <DiagramArrow id={markerId} d="M 686 46 L 710 46" />

            <rect x="712" y="28" width="90" height="36" rx="6" fill="var(--subtle)" stroke="var(--border)" />
            <text x="757" y="50" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10.5">ACK (1)</text>
            <DiagramArrow id={markerId} d="M 802 46 L 822 46" />

            <rect x="824" y="28" width="70" height="36" rx="6" fill="var(--subtle)" stroke="var(--border)" />
            <text x="859" y="50" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">READY</text>

            {/* Sender Group */}
            <rect x="14" y="98" width="308" height="152" rx="8" fill="none" stroke="var(--border)" strokeWidth="1.1" />
            <text x="26" y="118" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                2. SENDER (C++ / POSIX UDP)
            </text>
            <NodeBox x={26} y={130} w={132} h={108} title="Packetizer" lines={["1024 B chunks", "+ 7 B header:", "u32 seqNo", "u16 len | u8 flg"]} />
            <DiagramArrow id={markerId} d="M 158 184 L 178 184" />
            <NodeBox x={180} y={130} w={130} h={108} title="Sliding Window" lines={["W = 10 slots", "500ms timer", "poll() loop", "resend on TO"]} />

            {/* Network Channel */}
            <DiagramArrow id={markerId} d="M 322 184 L 366 184" />
            <text x="344" y="175" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5">DATA</text>

            <rect x="368" y="130" width="184" height="108" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.1" strokeDasharray="5 4" />
            <text x="460" y="156" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="700">
                UDP Socket (:8080)
            </text>
            <text x="460" y="177" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10.5">
                Unreliable transport
            </text>
            <text x="460" y="198" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10">
                loss · reordering
            </text>
            <text x="460" y="216" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10">
                duplicates · FIN flag
            </text>

            <DiagramArrow id={markerId} d="M 552 184 L 596 184" />
            <text x="574" y="175" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5">FIN</text>

            {/* Receiver Group */}
            <rect x="598" y="98" width="308" height="152" rx="8" fill="none" stroke="var(--border)" strokeWidth="1.1" />
            <text x="610" y="118" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                3. RECEIVER (C++ / POSIX UDP)
            </text>
            <NodeBox x={610} y={130} w={136} h={108} title="rxBuffer (W=10)" lines={["seq < exp: dup", "in-win: buffer", "out-win: drop", "order by seqNo"]} />
            <DiagramArrow id={markerId} d="M 746 184 L 766 184" />
            <NodeBox x={768} y={130} w={126} h={108} title="Stream Drain" lines={["Contiguous", "write to disk", "-> output.txt", "FIN -> CLOSED"]} />

            {/* Return Cumulative ACK Feedback Loop */}
            <path
                d="M 678 238 L 678 286 L 245 286 L 245 240"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.6"
                markerEnd={`url(#${markerId})`}
            />
            <rect x="308" y="274" width="304" height="22" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
            <text x="460" y="289" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10.5">
                Cumulative ACK (expectedSeqNo) -&gt; slides window
            </text>
        </svg>
    );
}

function FreeRtosDiagram() {
    const markerId = "arrow-freertos";
    return (
        <svg
            className="project-diagram-svg"
            viewBox="0 0 920 356"
            role="img"
            aria-label="FreeRTOS scheduler extensions overview and before-versus-after stack memory comparison showing 100 tasks dropping from 54.3 KB peak RAM with 100 private stacks to 5.6 KB peak RAM with 4 shared stacks"
        >
            <ArrowDefs id={markerId} />

            {/* Top Strip: Plain-English Scheduler Pipeline */}
            <text x="14" y="20" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
                1. REAL-TIME SCHEDULER EXTENSIONS (EDF · SRP · CBS)
            </text>

            <NodeBox
                x={14}
                y={30}
                w={274}
                h={74}
                title="Admission Check"
                lines={["Checks deadlines before", "admitting new tasks"]}
            />
            <DiagramArrow id={markerId} d="M 288 67 L 318 67" />

            <NodeBox
                x={320}
                y={30}
                w={280}
                h={74}
                title="Deadline + Safe Locking"
                lines={["Runs earliest deadline first", "Prevents lock deadlocks"]}
            />
            <DiagramArrow id={markerId} d="M 600 67 L 630 67" />

            <NodeBox
                x={632}
                y={30}
                w={274}
                h={74}
                title="Dual-Core Dispatch (Pico H)"
                lines={["Global (shared queue) or", "Partitioned (pinned per core)"]}
            />

            {/* Bottom Hero Visual: Before vs After Runtime Stack Sharing */}
            <text x="14" y="132" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
                2. CUSTOM KERNEL STACK SHARING · WHY IT SAVES ~90% RAM
            </text>

            {/* Left Card: Default FreeRTOS (Before) */}
            <rect x="14" y="144" width="414" height="196" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.1" />
            <text x="28" y="168" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="700">
                Default FreeRTOS: 1 private stack per task
            </text>
            <text x="28" y="186" fill="var(--muted)" fontFamily="var(--font-sans)" fontSize="11">
                Paused tasks keep their own stack in memory even while sleeping.
            </text>

            {/* 4 mini task -> stack rows */}
            {[
                { y: 200, task: "Task 1", stack: "Private Stack 1 (512 B)" },
                { y: 226, task: "Task 2", stack: "Private Stack 2 (512 B)" },
                { y: 252, task: "Task 3", stack: "Private Stack 3 (512 B)" },
            ].map((row) => (
                <g key={row.task}>
                    <rect x="28" y={row.y} width="96" height="20" rx="4" fill="var(--subtle)" stroke="var(--border)" />
                    <text x="76" y={row.y + 13.5} textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10">
                        {row.task}
                    </text>
                    <path d={`M 124 ${row.y + 10} L 154 ${row.y + 10}`} fill="none" stroke="var(--muted)" strokeWidth="1.2" />
                    <rect x="156" y={row.y} width="256" height="20" rx="4" fill="var(--subtle)" stroke="var(--border)" />
                    <text x="284" y={row.y + 13.5} textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10">
                        {row.stack}
                    </text>
                </g>
            ))}
            <text x="220" y="288" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10">
                ... repeated for all 100 tasks ...
            </text>

            {/* Before metric pill */}
            <rect x="28" y="300" width="384" height="28" rx="6" fill="var(--subtle)" stroke="var(--border)" />
            <text x="220" y="318" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
                100 tasks  -&gt;  100 stacks  =  54.3 KB peak RAM
            </text>

            {/* Center Transformation Arrow */}
            <DiagramArrow id={markerId} d="M 434 242 L 484 242" />
            <text x="459" y="232" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                -90%
            </text>
            <text x="459" y="260" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5">
                RAM
            </text>

            {/* Right Card: Custom Kernel Stack Sharing (After) */}
            <rect x="492" y="144" width="414" height="196" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.3" />
            <text x="506" y="168" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="700">
                My Kernel Extension: 1 shared stack per priority level
            </text>
            <text x="506" y="186" fill="var(--muted)" fontFamily="var(--font-sans)" fontSize="11">
                Tasks at the same level never overlap, so the kernel swaps stacks between jobs.
            </text>

            {/* Shared level rows */}
            {[
                { y: 200, group: "25 tasks (Level 1)", stack: "Shared Stack A (512 B)" },
                { y: 226, group: "25 tasks (Level 2)", stack: "Shared Stack B (512 B)" },
                { y: 252, group: "50 tasks (Lv 3-4)", stack: "Shared Stacks C & D" },
            ].map((row) => (
                <g key={row.group}>
                    <rect x="506" y={row.y} width="144" height="20" rx="4" fill="var(--subtle)" stroke="var(--border)" />
                    <text x="578" y={row.y + 13.5} textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10">
                        {row.group}
                    </text>
                    <DiagramArrow id={markerId} d={`M 650 ${row.y + 10} L 682 ${row.y + 10}`} />
                    <rect x="684" y={row.y} width="208" height="20" rx="4" fill="color-mix(in srgb, var(--accent) 12%, var(--surface))" stroke="var(--accent)" strokeWidth="1" />
                    <text x="788" y={row.y + 13.5} textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="10">
                        {row.stack}
                    </text>
                </g>
            ))}
            <text x="699" y="288" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-sans)" fontSize="10.5">
                On task switch, kernel rebinds the shared stack &amp; resets the frame cleanly.
            </text>

            {/* After metric pill */}
            <rect x="506" y="300" width="386" height="28" rx="6" fill="color-mix(in srgb, var(--accent) 14%, var(--surface))" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="699" y="318" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
                100 tasks (4 levels)  -&gt;  4 stacks  =  5.6 KB peak RAM
            </text>
        </svg>
    );
}

function KeyValStoreDiagram() {
    const markerId = "arrow-kv";
    const fields = [
        { x: 14, w: 118, range: "0..2", name: "Payload Len", detail: "u16 LE (N)" },
        { x: 132, w: 114, range: "2..3", name: "Op Code", detail: "01|02|03" },
        { x: 246, w: 122, range: "3..5", name: "Key Len", detail: "u16 LE (X)" },
        { x: 368, w: 170, range: "5..5+X", name: "Key Bytes", detail: "UTF-8 (X bytes)" },
        { x: 538, w: 204, range: "5+X..2+N", name: "Value Bytes", detail: "UTF-8 (empty on DEL)" },
        { x: 742, w: 164, range: "2+N..6+N", name: "CRC-32 Checksum", detail: "u32 LE (ISO-HDLC)" },
    ];

    return (
        <svg
            className="project-diagram-svg"
            viewBox="0 0 920 264"
            role="img"
            aria-label="KeyValueStore binary write-ahead log byte layout and durability flow showing length prefix, opcode, key length, UTF-8 key and value, CRC-32 checksum, sync_data write path, and in-memory HashMap"
        >
            <ArrowDefs id={markerId} />

            {/* Top Half: Binary Wire Format */}
            <text x="14" y="24" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                BINARY WAL FRAME FORMAT (LITTLE-ENDIAN · MAX 65,535 B PAYLOAD)
            </text>

            {fields.map((field) => (
                <g key={field.range}>
                    <rect
                        x={field.x}
                        y={36}
                        width={field.w}
                        height={68}
                        fill="var(--surface)"
                        stroke="var(--border)"
                        strokeWidth="1.1"
                    />
                    <text x={field.x + 10} y={53} fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
                        {field.range}
                    </text>
                    <text x={field.x + 10} y={73} fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
                        {field.name}
                    </text>
                    <text x={field.x + 10} y={91} fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10">
                        {field.detail}
                    </text>
                </g>
            ))}

            {/* Checksum coverage bracket */}
            <path d="M 18 110 L 18 118 L 738 118 L 738 110" fill="none" stroke="var(--border)" strokeWidth="1.2" />
            <text x="378" y="132" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10">
                crc32fast checksum covers length header + complete payload
            </text>

            {/* Bottom Half: Write-Ahead & Recovery Flow */}
            <NodeBox x={14} y={154} w={172} h={84} title="KeyValStore API" lines={["insert / update", "delete / get / list", "thiserror results"]} />
            <DiagramArrow id={markerId} d="M 186 196 L 218 196" />

            <NodeBox x={220} y={154} w={188} h={84} title="Binary WAL Encoder" lines={["Validate <= u16::MAX", "Pack LE frame", "Append CRC-32"]} />
            <DiagramArrow id={markerId} d="M 408 196 L 440 196" />

            <NodeBox x={442} y={154} w={184} h={84} title="WAL Append + Sync" lines={["Write before mutate", "file.sync_data()", "Crash-safe ordering"]} />
            <DiagramArrow id={markerId} d="M 626 196 L 664 196" />
            <text x="645" y="187" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5">ok</text>

            <NodeBox x={666} y={154} w={240} h={84} title="In-Memory HashMap" lines={["HashMap<String, String>", "O(1) reads after fsync", "Replay (WIP): CRC + trim tail"]} />
        </svg>
    );
}

const diagramComponents = {
    ocr: OcrArchitectureDiagram,
    "reliable-udp": ReliableUdpDiagram,
    freertos: FreeRtosDiagram,
    kvstore: KeyValStoreDiagram,
};

export default function ProjectDiagram({ id, caption, note }) {
    const DiagramComponent = diagramComponents[id];
    if (!DiagramComponent) return null;

    return (
        <figure className="project-diagram-frame">
            {caption && <figcaption>{caption}</figcaption>}
            <div className="project-diagram-scroll">
                <DiagramComponent />
            </div>
            {note && <p className="project-diagram-note">{note}</p>}
        </figure>
    );
}
