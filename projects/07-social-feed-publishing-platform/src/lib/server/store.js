// store.js - Reads and writes the local demo database on the server only.
import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { starterState } from "@/data/seed.js";

// Vercel functions can write only to temporary storage, which is local to one instance.
const storeDirectory = process.env.VERCEL
    ? path.join(tmpdir(), "fieldnote-social")
    : path.join(process.cwd(), ".data");
const storePath = path.join(storeDirectory, "social.json");
let writeQueue = Promise.resolve();

const readFileState = async () => {
    try {
        return JSON.parse(await readFile(storePath, "utf8"));
    } catch (error) {
        if (error.code !== "ENOENT") throw error;
        return structuredClone(starterState);
    }
};

const writeFileState = async (nextState) => {
    await mkdir(storeDirectory, { recursive: true });
    const temporaryPath = `${storePath}.${process.pid}.tmp`;
    await writeFile(temporaryPath, `${JSON.stringify(nextState, null, 2)}\n`, "utf8");
    await rename(temporaryPath, storePath);
};

export const readStore = async () => {
    const state = await readFileState();
    if (!(await fileExists())) await writeStore(state);
    return state;
};

export const writeStore = async (nextState) => {
    writeQueue = writeQueue.catch(() => undefined).then(async () => {
        await writeFileState(nextState);
    });
    await writeQueue;
};

const fileExists = async () => {
    try {
        await readFile(storePath);
        return true;
    } catch (error) {
        if (error.code === "ENOENT") return false;
        throw error;
    }
};

export const updateStore = (changeState) => {
    let result;
    writeQueue = writeQueue.catch(() => undefined).then(async () => {
        const nextState = await readFileState();
        result = changeState(nextState);
        await writeFileState(nextState);
    });
    return writeQueue.then(() => result);
};

export const getUsers = async () => {
    const { demoUsers } = await import("@/data/seed.js");
    return structuredClone(demoUsers);
};

export const getFeed = async ({ tag, authorId, limit } = {}) => {
    const [{ posts }, { demoUsers }] = await Promise.all([readStore(), import("@/data/seed.js")]);
    return posts
        .filter((post) => (!tag || post.tags.includes(tag)) && (!authorId || post.authorId === authorId))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, limit ?? posts.length)
        .map((post) => ({ ...post, author: demoUsers.find((user) => user.id === post.authorId) }));
};

export const getPost = async (slug) => {
    const state = await readStore();
    const { demoUsers } = await import("@/data/seed.js");
    const post = state.posts.find((item) => item.slug === slug);
    if (!post) return null;
    return { ...post, author: demoUsers.find((user) => user.id === post.authorId), comments: state.comments.filter((item) => item.postId === post.id) };
};

export const getAuthorStats = async (handle) => {
    const { demoUsers } = await import("@/data/seed.js");
    const state = await readStore();
    const author = demoUsers.find((user) => user.handle === handle);
    return author ? { postCount: state.posts.filter((post) => post.authorId === author.id).length, commentCount: state.comments.filter((comment) => comment.authorId === author.id).length } : { postCount: 0, commentCount: 0 };
};
