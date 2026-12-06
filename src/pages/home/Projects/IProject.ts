export interface Project {
    title: string;
    focus: string;
    duration: string;
    impact: string;
    problem: string;
    myWork: string[];
    technologies: string[];
    links: ProjectLink[];
    diagram?: {
        id: "ocr" | "reliable-udp" | "freertos" | "kvstore";
        caption: string;
        note?: string;
    };
}

export interface ProjectLink {
    label: string;
    url: string;
}

export const projects: Project[] = [
    {
        title: "OCR Serverless Backend",
        diagram: {
            id: "ocr",
            caption: "Event-driven AWS OCR pipeline",
            note: "Deployed with AWS CDK and tested locally via Docker Compose + LocalStack under a 50-concurrent-user load test."
        },
        focus: "Backend / Cloud",
        duration: "Jan 2025 - Apr 2025",
        impact: "Architected an asynchronous AWS OCR pipeline for an 8-person engineering project, automating manual form entry with human-in-the-loop verification.",
        problem: "Bank employees manually transcribed scanned forms into a relational database. " +
            "Form layouts varied widely across document types, so the pipeline needed to preserve every original PDF for audit reference, handle both structured and unfamiliar forms, and scale asynchronously under concurrent uploads.",
        myWork: [
            "Led a 3-person backend subteam within an 8-person team, building the FastAPI upload Lambda that converts/compresses incoming files to PDF, stores originals in AWS S3 under per-document IDs, and tracks lifecycle status in AWS RDS (PostgreSQL).",
            "Wired S3 object events to trigger AWS Textract (FORMS + QUERIES) and fan completion notifications through SNS/SQS into a result-processing Lambda.",
            "Implemented bounding-box spatial sorting and regex key matching for simpler, known forms, with an AWS Bedrock (Claude 3) JSON extraction fallback for complex or newly encountered documents in our deployment.",
            "Persisted extracted fields, confidence scores, bounding boxes, and S3 references in PostgreSQL (documents + ocr_results) for Web UI review and user confirmation, validated under 50 simultaneous users."
        ],
        technologies: ["Python", "FastAPI", "AWS Lambda", "AWS S3", "AWS Textract", "AWS Bedrock", "AWS SQS/SNS", "AWS RDS", "PostgreSQL", "AWS CDK"],
        links: [
            { label: "GitHub", url: "https://github.com/CPSC319-2025/Team-3-CCS" }
        ]
    },
    {
        title: "Reliable UDP",
        diagram: {
            id: "reliable-udp",
            caption: "Application-layer reliable transport over POSIX UDP",
            note: "Custom 7-byte header (seqNo, payloadLen, flags) with 1024-byte payloads; currently adding simulated loss/reordering network tests."
        },
        focus: "Networking / Systems",
        duration: "Jun 2025 - Jun 2026",
        impact: "Implemented a reliable file-transfer protocol over UDP in C++ with a three-way handshake, sliding-window flow control, and cumulative ACKs.",
        problem: "Raw UDP offers no connection state, ordering, or loss recovery. " +
            "This project builds TCP-like reliability at the application layer using POSIX sockets: establishing sessions explicitly, bounding in-flight packets, reordering out-of-order arrivals, and recovering from dropped packets or acknowledgements.",
        myWork: [
            "Implemented a compact 3-way handshake state machine (IDLE -> SYN_SENT / SYN_RECV -> CONNECTED) with sequence verification and 1000ms poll()-based handshake retries.",
            "Built modular C++ sender, receiver, and manual binary packet serialization components (7-byte header + 1024-byte payloads across DATA, ACK, SYN, and FIN flags).",
            "Added a 10-slot sliding window with a 500ms window retransmission timer on the sender, paired with a 10-slot receiver reorder buffer (rxBuffer) that suppresses duplicates, drains contiguous chunks to disk, and returns cumulative ACKs."
        ],
        technologies: ["C++", "POSIX Sockets", "UDP", "Sliding Window", "Linux", "Networking"],
        links: [
            { label: "GitHub", url: "https://github.com/raghumanimehta/ReliableUDP" }
        ]
    },
    {
        title: "FreeRTOS Scheduler Extensions",
        diagram: {
            id: "freertos",
            caption: "Real-time scheduling & custom shared-stack memory savings",
            note: "Tested on dual-core Raspberry Pi Pico H using OpenOCD, GDB, Raspberry Pi Debug Probe, and UART execution trace plots."
        },
        focus: "Embedded / Real-Time Systems",
        duration: "Feb 2026 - Apr 2026",
        impact: "Extended the FreeRTOS kernel with deadline-driven dual-core scheduling and a custom shared-stack mechanism that cut peak task-stack RAM by ~90%.",
        problem: "By default, FreeRTOS uses fixed-priority scheduling and gives every task its own permanent stack in RAM, even while paused. " +
            "Supporting deadline scheduling, deadlock-free resource sharing, and runtime stack sharing meant modifying core context-switch, memory, and admission paths inside a 20,000-to-30,000-line kernel.",
        myWork: [
            "Extended FreeRTOS in C with Earliest-Deadline-First (EDF) scheduling, Stack Resource Policy (SRP) resource ceilings, Constant Bandwidth Server (CBS) for aperiodic work, and dual-core Global and Partitioned EDF.",
            "Designed runtime stack sharing inside FreeRTOS's task-based kernel, where textbook stateless-job sharing breaks: tasks sharing a priority level drop private stacks, rebind a shared stack slot with a fresh hardware frame on context switch, and hand off stacks cleanly at job boundaries.",
            "Benchmarked 100 periodic tasks across 4 preemption levels on Raspberry Pi Pico H, reducing peak allocated task-stack RAM from 54.3 KB to 5.6 KB (~90% savings) while verifying timelines with OpenOCD, GDB, and UART traces."
        ],
        technologies: ["C", "FreeRTOS", "Real-Time Systems", "Raspberry Pi Pico H", "RP2040 SMP", "OpenOCD / GDB"],
        links: [
            { label: "GitHub", url: "https://github.com/alberto-escobar/CPSC538G" }
        ]
    },
    {
        title: "KeyValueStore",
        diagram: {
            id: "kvstore",
            caption: "CRC-32 binary WAL wire format & write-ahead durability path",
            note: "Core HashMap CRUD, sync_data() durability ordering, and binary WAL frame encoder are unit-tested; binary deserialization and crash-replay tail truncation are in active development."
        },
        focus: "Systems / Storage",
        duration: "Nov 2026 - Present",
        impact: "Building a crash-resilient key-value store in Rust backed by a custom binary write-ahead log (WAL) with CRC-32 integrity checks.",
        problem: "An in-memory key-value store loses state on crashes and risks silent corruption on torn writes. " +
            "This project implements durable storage internals from scratch in Rust: specifying a compact binary log format, flushing mutations to disk before mutating memory, and designing deterministic startup recovery.",
        myWork: [
            "Implemented CRUD operations (insert, get, update, delete, list) over a Rust HashMap with typed thiserror errors and unit tests covering empty and multi-byte UTF-8 keys and values.",
            "Designed and implemented a little-endian binary WAL frame encoder (2-byte payload length, 1-byte opcode, 2-byte key length, UTF-8 key/value bytes, 4-byte CRC-32/ISO-HDLC checksum via crc32fast) enforcing a 65,535-byte payload limit.",
            "Wired write-ahead persistence using file.sync_data() prior to mutating in-memory state, and currently building binary frame deserialization and startup replay that truncates incomplete trailing frames while halting on CRC corruption."
        ],
        technologies: ["Rust", "Write-Ahead Log", "Binary Serialization", "CRC-32", "Systems Programming"],
        links: [
            { label: "GitHub", url: "https://github.com/raghumanimehta/Rusty-key-val-store" }
        ]
    }
    /*
    ,{
        title: "Rusty File System",
        focus: "Systems / Networking",
        duration: "Dec 2025 - Present",
        impact: "Designing a concurrent TCP file service in Rust, building on earlier file-system experiments.",
        problem: "The goal is to let multiple clients access a shared directory over TCP while the server manages the files. " +
            "Requests can arrive together or target the same file, so the design needs to coordinate file operations without letting a slow client stall everyone else. " +
            "It also needs to keep client-supplied paths inside the shared directory and limit how much disk work runs at once.",
        myWork: [
            "Refocusing earlier custom-storage experiments on a TCP service that uses the host file system for storage.",
            "Designing Tokio connection handling and request framing so multiple clients can share the server without a dedicated thread per connection.",
            "Planning coordination for overlapping file operations, validation of paths within the shared directory, and bounded disk work. The network service is in early development."
        ],
        technologies: ["Rust", "Tokio", "TCP", "File Systems", "Linux"],
        links: [
            { label: "GitHub", url: "https://github.com/raghumanimehta/Rusty-File-System-" }
        ]
    }
    */
];
