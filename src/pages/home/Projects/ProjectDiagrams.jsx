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
            width="920"
            height="306"
            viewBox="0 0 920 306"
            role="img"
            aria-label="OCR serverless AWS pipeline diagram showing Web UI upload, FastAPI Lambda storing PDFs in S3, Textract asynchronous extraction via SNS and SQS, dual-path spatial/regex matching or Bedrock Claude 3 fallback, PostgreSQL RDS persistence, and Web UI confirmation"
        >
            <ArrowDefs id={markerId} />

            {/* Row 1: Upload -> FastAPI -> S3 -> Processing Lambda -> Textract */}
            <NodeBox x={14} y={20} w={132} h={76} title="Web UI / API" lines={["Upload image/PDF", "Auth REST input"]} />
            <DiagramArrow id={markerId} d="M 146 58 L 176 58" />

            <NodeBox x={178} y={20} w={154} h={76} title="Upload Lambda" lines={["FastAPI + doc IDs", "PDF convert & zip"]} />
            <DiagramArrow id={markerId} d="M 332 58 L 366 58" />
            <text x="349" y="50" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5">put</text>

            <NodeBox x={368} y={20} w={162} h={76} title="AWS S3 Bucket" lines={["Per-document folder", "Original PDF ref"]} />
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
                lines={["Document metadata & refs", "Extracted fields & bboxes", "Form-type query templates"]}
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
            width="920"
            height="314"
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
            <text x="344" y="175" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5">DATA/FIN</text>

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
            <text x="574" y="175" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="9.5">DATA/FIN</text>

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
            <rect x="290" y="274" width="340" height="22" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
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
            width="920"
            height="404"
            viewBox="0 0 920 404"
            role="img"
            aria-label="FreeRTOS scheduler extensions overview and before-versus-after stack memory comparison showing 100 tasks dropping from 54.3 KB peak RAM with 100 private stacks to 5.6 KB peak RAM with 4 shared stacks"
        >
            <ArrowDefs id={markerId} />

            {/* Top Strip: Scheduler Pipeline */}
            <text x="14" y="20" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
                1. REAL-TIME SCHEDULER EXTENSIONS (EDF · SRP · CBS)
            </text>

            <NodeBox
                x={14}
                y={32}
                w={274}
                h={76}
                title="Admission Control"
                lines={["Verifies schedulability", "before admitting new tasks"]}
            />
            <DiagramArrow id={markerId} d="M 288 70 L 318 70" />

            <NodeBox
                x={320}
                y={32}
                w={280}
                h={76}
                title="Deadline + Safe Locking"
                lines={["Earliest deadline first (EDF)", "Resource ceilings prevent deadlock"]}
            />
            <DiagramArrow id={markerId} d="M 600 70 L 630 70" />

            <NodeBox
                x={632}
                y={32}
                w={274}
                h={76}
                title="Dual-Core Dispatch (Pico H)"
                lines={["Global (shared queue) or", "Partitioned (pinned per core)"]}
            />

            {/* Bottom Comparison: Before vs After Stack Sharing */}
            <text x="14" y="138" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
                2. RUNTIME STACK SHARING · HOW IT CUTS PEAK RAM BY ~90%
            </text>

            {/* Left Card: Default FreeRTOS */}
            <rect x="14" y="150" width="410" height="238" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" />
            <text x="30" y="178" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="14" fontWeight="700">
                Default FreeRTOS
            </text>
            <text x="30" y="198" fill="var(--muted)" fontFamily="var(--font-sans)" fontSize="12">
                1 private stack per task, kept in RAM even while idle.
            </text>

            {[
                { y: 216, task: "Task 1", stack: "Private Stack 1 (512 B)" },
                { y: 250, task: "Task 2", stack: "Private Stack 2 (512 B)" },
                { y: 284, task: "Task 3", stack: "Private Stack 3 (512 B)" },
            ].map((row) => (
                <g key={row.task}>
                    <rect x="30" y={row.y} width="94" height="26" rx="5" fill="var(--subtle)" stroke="var(--border)" />
                    <text x="77" y={row.y + 17} textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11">
                        {row.task}
                    </text>
                    <path d={`M 124 ${row.y + 13} L 154 ${row.y + 13}`} fill="none" stroke="var(--muted)" strokeWidth="1.3" />
                    <rect x="156" y={row.y} width="252" height="26" rx="5" fill="var(--subtle)" stroke="var(--border)" />
                    <text x="282" y={row.y + 17} textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11">
                        {row.stack}
                    </text>
                </g>
            ))}
            <text x="219" y="330" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11">
                ... repeated across all 100 tasks ...
            </text>

            {/* Before metric pill */}
            <rect x="30" y="344" width="378" height="32" rx="6" fill="var(--subtle)" stroke="var(--border)" />
            <text x="219" y="364.5" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="600">
                100 stacks = 54.3 KB peak RAM
            </text>

            {/* Center Transformation Arrow */}
            <DiagramArrow id={markerId} d="M 432 268 L 486 268" />
            <text x="459" y="256" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="700">
                -90%
            </text>
            <text x="459" y="286" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="10.5">
                RAM
            </text>

            {/* Right Card: Shared-Stack Kernel Extension */}
            <rect x="494" y="150" width="412" height="238" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x="510" y="178" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="14" fontWeight="700">
                Shared-Stack Extension
            </text>
            <text x="510" y="198" fill="var(--muted)" fontFamily="var(--font-sans)" fontSize="12">
                1 shared stack per preemption level (tasks never overlap).
            </text>

            {[
                { y: 216, group: "Level 1 (25 tasks)", stack: "Shared Stack A (512 B)" },
                { y: 250, group: "Level 2 (25 tasks)", stack: "Shared Stack B (512 B)" },
                { y: 284, group: "Levels 3–4 (50)", stack: "Shared Stacks C & D" },
            ].map((row) => (
                <g key={row.group}>
                    <rect x="510" y={row.y} width="144" height="26" rx="5" fill="var(--subtle)" stroke="var(--border)" />
                    <text x="582" y={row.y + 17} textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11">
                        {row.group}
                    </text>
                    <DiagramArrow id={markerId} d={`M 654 ${row.y + 13} L 684 ${row.y + 13}`} />
                    <rect x="686" y={row.y} width="204" height="26" rx="5" fill="color-mix(in srgb, var(--accent) 12%, var(--surface))" stroke="var(--accent)" strokeWidth="1.1" />
                    <text x="788" y={row.y + 17} textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11">
                        {row.stack}
                    </text>
                </g>
            ))}
            <text x="700" y="330" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-sans)" fontSize="11.5">
                Kernel rebinds and resets the shared stack at job boundaries.
            </text>

            {/* After metric pill */}
            <rect x="510" y="344" width="380" height="32" rx="6" fill="color-mix(in srgb, var(--accent) 14%, var(--surface))" stroke="var(--accent)" strokeWidth="1.2" />
            <text x="700" y="364.5" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="600">
                4 shared stacks = 5.6 KB peak RAM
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
            width="920"
            height="264"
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

function StepBadge({ cx, cy, n }) {
    return (
        <g>
            <circle cx={cx} cy={cy} r="10.5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
            <text
                x={cx}
                y={cy + 3.8}
                textAnchor="middle"
                fill="var(--ink)"
                fontFamily="var(--font-mono)"
                fontSize="11"
                fontWeight="600"
            >
                {n}
            </text>
        </g>
    );
}

function ObliviPageDiagram() {
    const markerId = "arrow-oblivipage";
    return (
        <svg
            className="project-diagram-svg"
            width="920"
            height="430"
            viewBox="0 0 920 430"
            role="img"
            aria-label="ObliviPage workflow matching the research poster: Application execution (mov %rax, (%rbx)) triggers step 1 page fault (addr = 0x1000) to the Userspace userfaultfd handler; step 2 checks if the Active page set (N=4) in Program address space is full, stores a random page to the ORAM page store, and evicts via madvise; step 3 reads content = oram_read(0x1000) into step 4 ioctl(UFFDIO_COPY, content); step 5 Kernel userfaultfd handler installs the page and resumes execution"
        >
            <ArrowDefs id={markerId} />

            {/* ObliviPage (Userspace Library) shaded band */}
            <rect
                x="16"
                y="114"
                width="888"
                height="220"
                fill="color-mix(in srgb, var(--accent) 4.5%, transparent)"
            />

            {/* Layer boundary lines */}
            <line x1="16" y1="114" x2="904" y2="114" stroke="var(--border)" strokeWidth="1.4" strokeDasharray="6 5" />
            <line x1="16" y1="334" x2="904" y2="334" stroke="var(--ink)" strokeWidth="1.8" />

            {/* Layer labels (right-aligned) */}
            <text x="898" y="102" textAnchor="end" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13.5" fontWeight="600">
                Application
            </text>
            <text x="896" y="324" textAnchor="end" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600">
                ObliviPage (Userspace Library)
            </text>
            <text x="898" y="394" textAnchor="end" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="13.5" fontWeight="600">
                Kernel
            </text>

            {/* Application Execution box */}
            <text x="220" y="23" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
                Application execution
            </text>
            <rect x="110" y="31" width="220" height="68" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" />
            <text x="220" y="50" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11">...</text>
            <text x="220" y="69" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="12.5" fontWeight="600">
                mov %rax, (%rbx)
            </text>
            <text x="220" y="88" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11">...</text>

            {/* Program address space visual bar */}
            <text x="454" y="29" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-sans)" fontSize="11">
                ∉ Active page set
            </text>
            <path d="M 462 72 L 462 39" fill="none" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd={`url(#${markerId})`} />

            <text x="612" y="29" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-sans)" fontSize="11">
                ∈ Active page set (N=4)
            </text>
            <path d="M 574 72 L 574 39" fill="none" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd={`url(#${markerId})`} />

            {/* Address space slots */}
            <rect x="430" y="72" width="256" height="22" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
            <rect
                x="446"
                y="72"
                width="32"
                height="22"
                fill="color-mix(in srgb, #e05d5d 26%, var(--surface))"
                stroke="#e05d5d"
                strokeWidth="1.2"
            />
            {[510, 542, 574, 606].map((slotX) => (
                <rect
                    key={slotX}
                    x={slotX}
                    y="72"
                    width="32"
                    height="22"
                    fill="color-mix(in srgb, #4ea86d 24%, var(--surface))"
                    stroke="#4ea86d"
                    strokeWidth="1.2"
                />
            ))}
            <text x="700" y="61" fill="var(--muted)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="500">Program</text>
            <text x="700" y="76" fill="var(--muted)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="500">address</text>
            <text x="700" y="91" fill="var(--muted)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="500">space</text>

            {/* Arrow from Active page set down into Active set full? */}
            <DiagramArrow id={markerId} d="M 558 94 L 558 156" />

            {/* Step 1: Page fault */}
            <line x1="220" y1="99" x2="220" y2="122" stroke="var(--accent)" strokeWidth="1.6" />
            <rect x="144" y="122" width="152" height="42" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="220" y="139" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
                page fault
            </text>
            <text x="220" y="156" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11">
                addr = 0x1000
            </text>
            <StepBadge cx={126} cy={135} n={1} />
            <DiagramArrow id={markerId} d="M 220 164 L 220 184" />

            {/* Userspace userfaultfd handler box */}
            <rect
                x="132"
                y="186"
                width="176"
                height="64"
                rx="6"
                fill="color-mix(in srgb, var(--accent) 14%, var(--surface))"
                stroke="var(--accent)"
                strokeWidth="1.3"
            />
            <text x="220" y="207" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
                Userspace
            </text>
            <text x="220" y="223" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="600">
                userfaultfd
            </text>
            <text x="220" y="239" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
                handler
            </text>

            {/* Step 2: Handler -> Active set full? -> ORAM page store */}
            <DiagramArrow id={markerId} d="M 308 214 L 398 214" />
            <StepBadge cx={353} cy={234} n={2} />

            <rect x="400" y="158" width="286" height="94" rx="6" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.3" strokeDasharray="5 4" />
            <text x="543" y="185" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
                Active set full?
            </text>
            <text x="543" y="208" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11">
                1) Store random page
            </text>
            <text x="543" y="230" textAnchor="middle" fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="11">
                2) Evict page using madvise
            </text>

            <DiagramArrow id={markerId} d="M 686 206 L 748 206" />

            {/* ORAM page store box */}
            <rect
                x="750"
                y="174"
                width="144"
                height="64"
                rx="6"
                fill="color-mix(in srgb, var(--accent) 14%, var(--surface))"
                stroke="var(--accent)"
                strokeWidth="1.3"
            />
            <text x="822" y="203" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
                ORAM page
            </text>
            <text x="822" y="221" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
                store
            </text>

            {/* Step 3: ORAM page store -> content = oram_read(0x1000) -> Step 4 ioctl */}
            <line x1="822" y1="238" x2="822" y2="258" stroke="var(--accent)" strokeWidth="1.6" />
            <rect x="592" y="258" width="286" height="28" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="735" y="276" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
                content = oram_read(0x1000)
            </text>
            <StepBadge cx={576} cy={265} n={3} />
            <path
                d="M 822 286 L 822 304 L 392 304"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.6"
                markerEnd={`url(#${markerId})`}
            />

            {/* Step 4: Userspace handler -> ioctl(UFFDIO_COPY, content) -> Kernel handler */}
            <line x1="220" y1="250" x2="220" y2="290" stroke="var(--accent)" strokeWidth="1.6" />
            <rect x="114" y="290" width="276" height="28" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="252" y="308" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
                ioctl(UFFDIO_COPY, content)
            </text>
            <StepBadge cx={96} cy={297} n={4} />
            <DiagramArrow id={markerId} d="M 220 318 L 220 356" />

            {/* Step 5: Kernel userfaultfd handler */}
            <rect x="110" y="358" width="220" height="54" rx="6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" />
            <text x="220" y="381" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
                Kernel
            </text>
            <text x="220" y="399" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="600">
                userfaultfd handler
            </text>
            <StepBadge cx={346} cy={368} n={5} />

            {/* Return path: resume execution */}
            <path
                d="M 110 385 L 54 385 L 54 65 L 108 65"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.6"
                markerEnd={`url(#${markerId})`}
            />
            <rect x="40" y="156" width="28" height="148" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="4 3" />
            <text
                x="54"
                y="230"
                textAnchor="middle"
                fill="var(--ink)"
                fontFamily="var(--font-sans)"
                fontSize="11"
                fontWeight="600"
                transform="rotate(-90 54 230)"
            >
                resume execution
            </text>
        </svg>
    );
}

const diagramComponents = {
    ocr: OcrArchitectureDiagram,
    "reliable-udp": ReliableUdpDiagram,
    freertos: FreeRtosDiagram,
    kvstore: KeyValStoreDiagram,
    oblivipage: ObliviPageDiagram,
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
            <p className="project-diagram-swipe-hint" aria-hidden="true">Swipe horizontally to inspect full diagram →</p>
            {note && <p className="project-diagram-note">{note}</p>}
        </figure>
    );
}
