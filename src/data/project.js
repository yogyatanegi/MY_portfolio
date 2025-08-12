import project1 from '../assets/images/OS.png';
import project2 from '../assets/images/circle.png';
import project3 from '../assets/images/Debugger1.png';
// import project4 from '../assets/images/gameTime.png';
// import project5 from '../assets/images/qrcode.png';
const projects = [
    {
        title: "Process Scheduler",
        features: "Interactive Scheduling Simulator",
        bg: project1,
        github: "https://github.com/yogyatanegi/Schedular",
        description: "An interactive simulator to visualize and compare CPU scheduling algorithms like FCFS, SJN, Priority, and Round Robin. Users can input process data, select algorithms, and observe scheduling in real-time through Gantt charts and process states. Ideal for learning and analyzing CPU scheduling behavior.",
        tech_stack: "React, JavaScript, Backend API, CSS",
        live_demo: "https://yogyatanegi.github.io/Schedular/",
        status: "Completed",
        type: "Web Application",
        video_demo: "",
        
    },
    {
        title: "Pomolectron",
        features: "Collaborate with Passion",
        bg: project2,
        github: "https://github.com/yogyatanegi/pomolectron?tab=readme-ov-file",
        description: "Pomolectron is a lightweight, open-source Pomodoro timer that lives in your system tray/menubar so you can stay focused without leaving your workflow. It provides configurable Pomodoro, short break, and long break timers, sends native system notifications when time is up, and works cross-platform (Windows, macOS, Linux). Ideal for developers and knowledge workers who want a simple, distraction-free way to manage focused work sessions.",
        tech_stack: "React, TypeScript, Appwrite Cloud, CSS",
        live_demo: "https://social-networking-site-zeta.vercel.app/",
        status: "In Progress",
        type: "Web Application",
        video_demo: "",
    },
    {
        title: "AI-Debugger",
        features: "One Click Debugging",
        bg: project3,
        github: "https://github.com/ujjwalkathait/AI-Asissted_Debugging_tool",
        description: "An AI-powered debugging tool that analyzes code, detects bugs, and suggests intelligent fixes. It supports multiple programming languages and integrates with popular IDEs, helping developers debug faster and write cleaner code with less effort.",
        tech_stack: "HTML, CSS, JavaScript, C/C++, LEX, YACC",
        live_demo: "https://github.com/ujjwalkathait/AI-Asissted_Debugging_tool",
        status: "Completed",
        type: "Web Application",
        video_demo: "",
    },
];

export default projects;