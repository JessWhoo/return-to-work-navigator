import { createClientFromRequest } from 'npm:@base44/sdk@0.8.78';

// Toggles the calling member's like on a forum post. Members may only edit
// their own posts, so likes on other people's posts go through here. It writes
// only liked_by and likes, always for the signed-in caller.
export default async function(req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const { postId } = await req.json().catch(() => ({}));
    if (typeof postId !== 'string' || !postId) {
      return Response.json({ error: 'Missing postId' }, { status: 400 });
    }

    const posts = base44.asServiceRole.entities.ForumPost;
    const post = await posts.get(postId).catch((e) => (e.status === 404 ? null : Promise.reject(e)));
    if (!post) return Response.json({ error: 'Post not found' }, { status: 404 });

    // Older likes were stored by email; new ones use the member's id.
    const current: string[] = Array.isArray(post.liked_by) ? post.liked_by : [];
    const others = current.filter((v) => v !== user.id && v !== user.email);
    const liked = others.length === current.length;
    const liked_by = liked ? [...others, user.id] : others;

    await posts.update(postId, { liked_by, likes: liked_by.length });
    return Response.json({ liked, likes: liked_by.length });
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 500 });
  }
}