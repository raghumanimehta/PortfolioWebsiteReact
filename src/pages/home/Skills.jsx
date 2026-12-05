import React from "react";
import "./styles/Skills.css";
import { TechTag } from "./TechTag";

const skillGroups = [
    {
        title: "Languages",
        items: ["C", "C++", "Python", "Rust", "TypeScript", "JavaScript", "Java", "SQL"]
    },
    {
        title: "Robotics & Vision",
        items: ["ROS 2", "PyTorch", "OpenCV", "YOLO11", "ResNet", "MobileNetV3", "OMPL", "RRT*", "Motion Planning", "Camera Calibration", "3D Transforms", "Autodesk Fusion"]
    },
    {
        title: "Systems & Embedded",
        items: ["Linux/Unix", "POSIX", "FreeRTOS", "Pico SDK", "ARM", "Raspberry Pi", "TCP/IP", "UDP", "Sockets", "userfaultfd", "Virtual Memory", "Real-Time Scheduling", "Multithreading"]
    },
    {
        title: "Backend & Cloud",
        items: ["gRPC", "FastAPI", "Node.js", "Express", "Spring Boot", "REST API", "PostgreSQL", "AWS Lambda", "AWS S3", "AWS Textract", "AWS Bedrock", "AWS SQS/SNS", "AWS RDS", "AWS CDK", "AWS Amplify"]
    },
    {
        title: "Tools & Debugging",
        items: ["Git", "Docker", "CMake", "GitHub Actions", "CI/CD", "GDB", "Valgrind", "OpenOCD", "Pico Debug Probe", "Pytest", "JUnit", "Mocha/Chai", "Antigravity", "Codex", "Claude Code", "Gemini CLI", "OpenCode", "GitHub Copilot"]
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
