// actions.js - Validates and runs all publishing mutations on the server.
"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { demoTags } from "@/data/topics.js";
import { endDemoSession, getCurrentUser, startDemoSession } from "@/lib/server/session.js";
import { readStore, updateStore } from "@/lib/server/store.js";

const textValue = (formData, name) => String(formData.get(name) ?? "").trim();
const slugify = (value) => value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
const refreshFeed = () => {
    revalidatePath("/");
    revalidatePath("/author/[handle]", "page");
    revalidatePath("/tag/[tag]", "page");
};

export const getDemoSessionAction = async () => ({ user: await getCurrentUser() });

export const updateDemoSessionAction = async (_previous, formData) => {
    try {
        if (textValue(formData, "intent") === "signOut") {
            await endDemoSession();
            revalidatePath("/");
            return { ok: true, user: null, message: "Demo session ended." };
        }
        const user = await startDemoSession(textValue(formData, "userId"));
        revalidatePath("/");
        return { ok: true, user, message: `Now reading as ${user.name}.` };
    } catch (error) {
        return { ok: false, user: null, message: error.message };
    }
};

export const createPostAction = async (_previous, formData) => {
    const author = await getCurrentUser();
    if (!author) return { ok: false, message: "Choose a demo account before publishing." };

    const title = textValue(formData, "title");
    const body = textValue(formData, "body");
    const tag = textValue(formData, "tag").toLowerCase();
    if (title.length < 8 || title.length > 120) return { ok: false, message: "Use a title between 8 and 120 characters." };
    if (body.length < 30 || body.length > 4000) return { ok: false, message: "Write between 30 and 4,000 characters." };
    if (!demoTags.includes(tag)) return { ok: false, message: "Choose one of the available topics." };

    const newPost = await updateStore((state) => {
        const baseSlug = slugify(title) || `fieldnote-${Date.now()}`;
        let slug = baseSlug;
        let suffix = 2;
        while (state.posts.some((post) => post.slug === slug)) slug = `${baseSlug}-${suffix++}`;
        const post = { id: randomUUID(), slug, authorId: author.id, title, body, image: "/covers/reader-note.svg", tags: [tag], createdAt: new Date().toISOString(), likedBy: [] };
        state.posts.push(post);
        return post;
    });
    refreshFeed();
    redirect(`/post/${newPost.slug}`);
};

export const editPostAction = async (postId, _previous, formData) => {
    const author = await getCurrentUser();
    if (!author) return { ok: false, message: "Sign in to a demo account to edit this post." };
    const title = textValue(formData, "title");
    const body = textValue(formData, "body");
    const tag = textValue(formData, "tag").toLowerCase();
    if (title.length < 8 || title.length > 120 || body.length < 30 || body.length > 4000 || !demoTags.includes(tag)) {
        return { ok: false, message: "Check the title, story length, and topic, then try again." };
    }

    const result = await updateStore((state) => {
        const post = state.posts.find((entry) => entry.id === postId);
        if (!post || post.authorId !== author.id) return null;
        post.title = title;
        post.body = body;
        post.tags = [tag];
        post.updatedAt = new Date().toISOString();
        return post.slug;
    });
    if (!result) return { ok: false, message: "You can edit only your own posts." };
    refreshFeed();
    revalidatePath(`/post/${result}`);
    return { ok: true, message: "Your changes are saved." };
};

export const deletePostAction = async (_previous, formData) => {
    const author = await getCurrentUser();
    const postId = textValue(formData, "postId");
    if (!author) return { ok: false, message: "Sign in before deleting a post." };
    const slug = await updateStore((state) => {
        const post = state.posts.find((entry) => entry.id === postId);
        if (!post || post.authorId !== author.id) return null;
        state.posts = state.posts.filter((entry) => entry.id !== postId);
        state.comments = state.comments.filter((comment) => comment.postId !== postId);
        return post.slug;
    });
    if (!slug) return { ok: false, message: "You can delete only your own posts." };
    refreshFeed();
    redirect("/");
};

export const addCommentAction = async (postId, parentId, _previous, formData) => {
    const author = await getCurrentUser();
    const body = textValue(formData, "body");
    if (!author) return { ok: false, message: "Choose a demo account to join the conversation." };
    if (body.length < 2 || body.length > 800) return { ok: false, message: "Comments need 2 to 800 characters." };

    const saved = await updateStore((state) => {
        const postExists = state.posts.some((post) => post.id === postId);
        const parentExists = !parentId || state.comments.some((comment) => comment.id === parentId && comment.postId === postId);
        if (!postExists || !parentExists) return false;
        state.comments.push({ id: randomUUID(), postId, parentId: parentId || null, authorId: author.id, body, createdAt: new Date().toISOString() });
        return true;
    });
    if (!saved) return { ok: false, message: "This post or reply is no longer available." };
    revalidatePath(`/post/[slug]`, "page");
    return { ok: true, message: "Reply added." };
};

export const toggleLikeAction = async (_previous, formData) => {
    const user = await getCurrentUser();
    const postId = textValue(formData, "postId");
    if (!user) return { ok: false, liked: Boolean(_previous?.liked), count: Number(_previous?.count) || 0, message: "Choose a demo account to react." };
    const nextState = await updateStore((state) => {
        const post = state.posts.find((entry) => entry.id === postId);
        if (!post) return null;
        const liked = post.likedBy.includes(user.id);
        post.likedBy = liked ? post.likedBy.filter((id) => id !== user.id) : [...post.likedBy, user.id];
        return { liked: !liked, count: post.likedBy.length };
    });
    if (!nextState) return { ok: false, liked: Boolean(_previous?.liked), count: Number(_previous?.count) || 0, message: "This post is no longer available." };
    revalidatePath("/");
    revalidatePath("/post/[slug]", "page");
    return { ok: true, ...nextState };
};
