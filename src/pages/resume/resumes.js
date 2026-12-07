import systemsInfraPdf from "../../assets/resumes/Mehta_Raghumani_Resume_Systems_Infra.pdf";
import roboticsEmbeddedPdf from "../../assets/resumes/Mehta_Raghumani_Resume_Robotics_Embedded.pdf";
import backendCloudPdf from "../../assets/resumes/Mehta_Raghumani_Resume_Backend_Cloud.pdf";
import networkingPdf from "../../assets/resumes/Mehta_Raghumani_Resume_Networking.pdf";
import generalSwePdf from "../../assets/resumes/Mehta_Raghumani_Resume_General_SWE.pdf";

export const resumes = [
    {
        id: "systems-infra",
        title: "Systems & Infrastructure",
        badge: "Primary Focus",
        focus: "OS · Virtualization · Security · C/C++",
        summary: "Highlights Linux userspace paging at Systopia Lab, FreeRTOS kernel scheduling extensions, and multithreaded C++/Python robotics backend work.",
        highlights: ["Systopia Lab", "FreeRTOS Kernel", "Red Rabbit Robotics", "UBC Sailbot"],
        file: systemsInfraPdf,
        downloadName: "Raghumani_Mehta_Resume_Systems_Infra.pdf",
    },
    {
        id: "robotics-embedded",
        title: "Robotics & Embedded",
        focus: "ROS 2 · PyTorch · OpenCV · FreeRTOS",
        summary: "Focuses on multithreaded robot manipulation, YOLO11/PyTorch vision guardrails, ROS 2 OMPL route planning, and dual-core RP2040 real-time scheduling.",
        highlights: ["Red Rabbit Robotics", "UBC Sailbot", "FreeRTOS on Pico H", "Systopia Lab"],
        file: roboticsEmbeddedPdf,
        downloadName: "Raghumani_Mehta_Resume_Robotics_Embedded.pdf",
    },
    {
        id: "backend-cloud",
        title: "Backend & Cloud",
        focus: "gRPC · FastAPI · AWS · PostgreSQL",
        summary: "Emphasizes gRPC/FastAPI robotics services, CI/CD infrastructure migration, and the asynchronous AWS Textract/Bedrock/RDS serverless OCR backend.",
        highlights: ["OCR Serverless Backend", "Red Rabbit Backend & CI/CD", "Systopia Lab", "UBC Sailbot"],
        file: backendCloudPdf,
        downloadName: "Raghumani_Mehta_Resume_Backend_Cloud.pdf",
    },
    {
        id: "networking",
        title: "Networking & Protocols",
        focus: "POSIX Sockets · UDP/TCP · gRPC · Linux",
        summary: "Centered on Reliable UDP protocol engineering, CPSC 317 Computer Networking TAship, gRPC service communication, and Linux systems work.",
        highlights: ["Reliable UDP", "CPSC 317 & 310 TA", "Red Rabbit gRPC", "Systopia Lab"],
        file: networkingPdf,
        downloadName: "Raghumani_Mehta_Resume_Networking.pdf",
    },
    {
        id: "general-swe",
        title: "General Software Engineering",
        badge: "Generalist Default",
        focus: "Full-Stack · Backend · Testing · Leadership",
        summary: "Broad software engineering overview combining Red Rabbit Robotics, Systopia Lab, UBC Sailbot leadership, UBC CS TAship, and the AWS OCR system.",
        highlights: ["Red Rabbit Robotics", "Systopia Lab", "UBC Sailbot & TA", "OCR System"],
        file: generalSwePdf,
        downloadName: "Raghumani_Mehta_Resume_General_SWE.pdf",
    },
];
