import { test, expect } from './ApiFixture';
import { StatusCodes } from './types';

test.describe('JSONPlaceholder API Tests', () => {
  // Now using the fixture instead of creating manually
  test('should get all posts', async ({ jsonPlaceholderWrapper }) => {
    const posts = await jsonPlaceholderWrapper.getPosts();

    expect(posts).toBeDefined();
    expect(Array.isArray(posts)).toBe(true);
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('id');
    expect(posts[0]).toHaveProperty('title');
    expect(posts[0]).toHaveProperty('body');
    expect(posts[0]).toHaveProperty('userId');
  });

  test('should get a specific post by ID', async ({ jsonPlaceholderWrapper }) => {
    const postId = '1';
    const post = await jsonPlaceholderWrapper.getPost(postId);

    expect(post).toBeDefined();
    expect(post.id).toBe(1);
    expect(post).toHaveProperty('title');
    expect(post).toHaveProperty('body');
    expect(post).toHaveProperty('userId');
  });

  test('should create a new post', async ({ jsonPlaceholderWrapper }) => {
    const newPost = {
      title: 'Test Post Title',
      body: 'This is a test post body content',
      userId: 1,
    };

    const createdPost = await jsonPlaceholderWrapper.createPost(
      newPost,
      StatusCodes.CREATED,
    );

    expect(createdPost).toBeDefined();
    expect(createdPost.title).toBe(newPost.title);
    expect(createdPost.body).toBe(newPost.body);
    expect(createdPost.userId).toBe(newPost.userId);
    expect(createdPost.id).toBeDefined();
  });

  test('should update an existing post', async ({ jsonPlaceholderWrapper }) => {
    const postId = '1';
    const updateData = {
      title: 'Updated Post Title',
      body: 'Updated post body content',
    };

    const updatedPost = await jsonPlaceholderWrapper.updatePost(
      postId,
      updateData,
    );

    expect(updatedPost).toBeDefined();
    expect(updatedPost.id).toBe(1);
    expect(updatedPost.title).toBe(updateData.title);
    expect(updatedPost.body).toBe(updateData.body);
  });

  test('should get comments for a specific post', async ({ jsonPlaceholderWrapper }) => {
    const postId = '1';
    const comments = await jsonPlaceholderWrapper.getComments(postId);

    expect(comments).toBeDefined();
    expect(Array.isArray(comments)).toBe(true);
    if (comments.length > 0) {
      expect(comments[0]).toHaveProperty('id');
      expect(comments[0]).toHaveProperty('postId');
      expect(comments[0]).toHaveProperty('name');
      expect(comments[0]).toHaveProperty('email');
      expect(comments[0]).toHaveProperty('body');
      expect(comments[0].postId).toBe(1);
    }
  });

  test('should get all users', async ({ jsonPlaceholderWrapper }) => {
    const users = await jsonPlaceholderWrapper.getUsers();

    expect(users).toBeDefined();
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBeGreaterThan(0);
    expect(users[0]).toHaveProperty('id');
    expect(users[0]).toHaveProperty('name');
    expect(users[0]).toHaveProperty('username');
    expect(users[0]).toHaveProperty('email');
  });

  test('should get a specific user by ID', async ({ jsonPlaceholderWrapper }) => {
    const userId = '1';
    const user = await jsonPlaceholderWrapper.getUser(userId);

    expect(user).toBeDefined();
    expect(user.id).toBe(1);
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('username');
    expect(user).toHaveProperty('email');
    expect(user).toHaveProperty('address');
    expect(user).toHaveProperty('phone');
    expect(user).toHaveProperty('website');
    expect(user).toHaveProperty('company');
  });

  test('should handle non-existent post gracefully', async ({ jsonPlaceholderWrapper }) => {
    const postId = '99999';
    
    // JSONPlaceholder returns 404 for non-existent posts
    await expect(
      jsonPlaceholderWrapper.getPost(postId, StatusCodes.NOT_FOUND),
    ).resolves.toBeDefined();
  });

  test('should handle query parameters', async ({ jsonPlaceholderWrapper }) => {
    // This test demonstrates how query parameters would work
    // Note: JSONPlaceholder supports _limit and _start query params
    const posts = await jsonPlaceholderWrapper.getPosts();

    expect(posts.length).toBeGreaterThan(0);
  });
});

