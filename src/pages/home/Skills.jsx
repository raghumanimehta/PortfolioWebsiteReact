import React from "react";
import "./styles/Skills.css";
import { TechTag } from "./TechTag";

const skillGroups = [
    {
        title: "Languages",
        items: ["C", "C++", "Python", "Rust", "Go", "TypeScript", "JavaScript", "Java", "SQL"]
    },
    {
        title: "Systems & Embedded",
        items: ["Linux", "POSIX", "FreeRTOS", "Pico SDK", "ARM", "Raspberry Pi", "userfaultfd", "AMD SEV-SNP"]
    },
    {
        title: "Networking",
        items: ["TCP/IP", "UDP", "POSIX Sockets", "gRPC"]
    },
    {
        title: "Robotics & Vision",
        items: ["ROS 2", "PyTorch", "OpenCV", "YOLO11", "MobileNetV3", "ResNet", "OMPL", "Camera Calibration", "3D Transforms", "Simulation"]
    },
    {
        title: "Backend & Cloud",
        items: ["FastAPI", "Node.js", "Express", "Spring Boot", "PostgreSQL", "AWS (Lambda, S3, Textract, Bedrock, SQS/SNS, RDS, CDK)"]
    },
    {
        title: "Tools & Debugging",
        items: ["Git", "Docker", "CMake", "GitHub Actions", "GDB", "Valgrind", "OpenOCD", "Raspberry Pi Debug Probe", "Pytest", "JUnit", "Mocha/Chai"]
    },
    {
        title: "AI Tools",
        items: ["Claude Code", "Codex", "GitHub Copilot", "OpenCode", "Antigravity"]
    }
];

export default function Skills() {
    return (
        <section className="skills-section">
            <h2>Technical Skills</h2>

            <div className="skills-panel">
                {skillGroups.map((group) => (
                    <div key={group.title} className="skill-row">
                        <h3>{group.title}</h3>
                        <div className="skills-list">
                            {group.items.map((skill) => (
                                <TechTag key={skill} tech={skill} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
