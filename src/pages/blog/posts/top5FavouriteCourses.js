
const top5FavouriteCourses = {
    metadata: {
        slug: "my-favourite-courses-at-ubc",
        title: "My Favourite Courses at UBC",
        publishedAt: "2026-12-05",
        excerpt: "A growing list of my favourite CS and non-CS courses at UBC—starting with CPSC 213 and CPSC 538G—and how they changed the way I think about problems.",
        tags: ["Computer Science", "UBC", "Courses"],
        readingTime: "3 min read",
        featured: true,
    },
    content: [
        {
            "heading": "Introduction",
            "paragraphs": [
                "2026 is my 5th year at UBC. Of those four and a half years, I have spent four years (8 winter terms and 5 summer terms) taking courses across various departments. The following is a list of my favourite courses that I have taken at UBC. This list will definitely evolve over time as I have about 30 more credits to chew through, but as it stands, I believe it will be quite helpful to younger CS students.",
                "I am going to list 5 CS courses and 3 non-CS courses, in no particular order. Every course on this list has changed the way I think and how I approach problems."
            ]
        },
        {
            "heading": "CPSC 213",
            "paragraphs": [
                "For any CS student, this is the first course that really grounds you in the reality of the hardware you are working with (I am aware CPSC 121 introduces hardware as well). Up until this point, everyone has been talking about programming, recursion, data structures, and so on. This course strips it all down and takes you right to the 1s and 0s. You learn about assembly, computer hardware, the call stack, how memory is laid out, how registers are used, how C works, how pointers work, what the actual difference between pass-by-value and pass-by-reference is, and much more.",
                "The most appealing part of this course for me was learning about programming constructs that we all take for granted. For example, we had to write our own bubble sort in RISC assembly, build a thread pool in C with a custom queue data structure, solve deadlock problems, write a custom `malloc` function, implement and debug reference counting, and so much more.",
                "This course does have a reputation for being hard. However, I strongly believe that it looks scarier than it actually is, and the reputation students give it is definitely not helping its case."
            ]
        },
        {
            "heading": "CPSC 538G",
            "paragraphs": [
                "This course was absolutely amazing. You learn about real-time systems. You might ask: What are real-time systems? I am glad you asked. Unlike a regular general-purpose computer (for example, one running standard Linux), a real-time system is bound by strict timing constraints that it must meet no matter what. For example, modern cars have ABS (anti-lock braking system), which prevents your car's brakes from locking up your tires. This is a safety-critical system that relies on a real-time system where a sensor continuously loops, checking braking metrics and handling faults as they occur. If you used a general-purpose operating system (GPOS) like standard Linux—which juggles background tasks like networking and doesn't guarantee strict timing deadlines—the people in the car would be in trouble (don't get me wrong, Linux does have some real-time capabilities, though they are not as deterministic as a dedicated RTOS like FreeRTOS).",
                "What made this course great was tying together everything I had learned up to that point to schedule tasks and reason about them. In the first half of the term, Dr. Arpan Gujarati taught us the core concepts of real-time scheduling. The second half of the term was led by students giving presentations on research papers about real-time systems. The course concluded with a fun yet challenging project: we had to extend the open-source FreeRTOS codebase to support EDF, SRP, CBS, and multi-core EDF. I am not going to explain these in this blog, but believe me, it was cool as hell."
            ]
        }
    ]
};

export default top5FavouriteCourses;
