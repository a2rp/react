// seed.js - Supplies fictional people, stories, and replies for the local demo.
import { demoTags } from "./topics";
export const demoUsers = [
    { id: "maya", handle: "maya-chen", name: "Maya Chen", role: "Product designer", avatar: "/portraits/maya.svg", bio: "Designing calmer tools for teams that care about the details." },
    { id: "noah", handle: "noah-williams", name: "Noah Williams", role: "Frontend engineer", avatar: "/portraits/noah.svg", bio: "Making interfaces feel clear, quick, and a little more human." },
    { id: "amina", handle: "amina-rahman", name: "Amina Rahman", role: "Writer and researcher", avatar: "/portraits/amina.svg", bio: "Collecting useful questions about the way we work together." },
    { id: "leo", handle: "leo-martin", name: "Leo Martin", role: "Community host", avatar: "/portraits/leo.svg", bio: "Helping small creative communities find their rhythm." },
];

export { demoTags } from "./topics";

export const starterState = {
    posts: [
        { id: "post-clarity", slug: "make-room-for-clarity", authorId: "maya", title: "Make room for clarity before you add another feature", body: "A useful interface rarely starts with a longer checklist. It starts by noticing where a person hesitates, what they already understand, and which next step would feel obvious.\n\nThis week our team removed two settings and rewrote one sentence. Support questions dropped, and people finished the setup without asking for a call. Small edits can carry a lot of care.", image: "/covers/clarity.svg", tags: ["design", "process"], createdAt: "2026-12-31T08:15:00.000Z", likedBy: ["noah", "amina"] },
        { id: "post-boundaries", slug: "good-boundaries-in-ui", authorId: "noah", title: "Good boundaries make a UI easier to change", body: "Component boundaries are most useful when they follow a real responsibility. A small, named piece can own its state and give the parent a narrow interface. That makes the next change easier to understand and safer to review.\n\nI have been looking for the seams that tell the story of the product, not for the smallest possible files.", image: "/covers/boundaries.svg", tags: ["engineering", "design"], createdAt: "2026-12-30T14:40:00.000Z", likedBy: ["maya"] },
        { id: "post-notes", slug: "notes-that-help-people-think", authorId: "amina", title: "Notes should help people think, not just remember", body: "A note becomes useful when it keeps the question beside the answer. I now capture the decision, the reason it made sense at the time, and what evidence would change my mind.\n\nThat tiny habit makes a handoff more generous and a later review much less mysterious.", image: "/covers/notes.svg", tags: ["writing", "process"], createdAt: "2026-12-29T10:05:00.000Z", likedBy: ["leo", "maya", "noah"] },
        { id: "post-welcome", slug: "a-better-first-ten-minutes", authorId: "leo", title: "A better first ten minutes for a new community", body: "A welcome page is not a tour of every channel. It is a warm hello, one small thing to try, and a real person who can answer a question.\n\nWe made our first prompt optional and gave newcomers a quiet way to say what brought them here. The room got friendlier almost immediately.", image: "/covers/welcome.svg", tags: ["community", "design"], createdAt: "2026-12-28T17:30:00.000Z", likedBy: ["amina"] },
    ],
    comments: [
        { id: "comment-1", postId: "post-clarity", parentId: null, authorId: "noah", body: "That last line is a great reminder. The smaller change can be the more thoughtful one.", createdAt: "2026-12-31T09:05:00.000Z" },
        { id: "comment-2", postId: "post-clarity", parentId: "comment-1", authorId: "maya", body: "Exactly. We tried the simpler copy with three people first.", createdAt: "2026-12-31T09:22:00.000Z" },
        { id: "comment-3", postId: "post-boundaries", parentId: null, authorId: "amina", body: "Following the product's responsibility is a helpful way to decide where a component belongs.", createdAt: "2026-12-30T15:14:00.000Z" },
        { id: "comment-4", postId: "post-notes", parentId: null, authorId: "leo", body: "Keeping the original question beside the decision would save us so much archaeology.", createdAt: "2026-12-29T11:32:00.000Z" },
        { id: "comment-5", postId: "post-notes", parentId: "comment-4", authorId: "amina", body: "That is exactly what I was hoping for. I added it to our next retro.", createdAt: "2026-12-29T12:01:00.000Z" },
    ],
};

export const findUser = (users, userId) => users.find((user) => user.id === userId);
