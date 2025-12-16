import { ApiService } from './ApiService';
import { ApiEndpointName, StatusCodes, Post, Comment, User, CreatePostPayload, UpdatePostPayload } from './types';

export class JsonPlaceholderWrapper {
  private apiService: ApiService;

  constructor(baseUrl: string, headers: Record<string, string> = {}) {
    this.apiService = new ApiService(baseUrl, headers);
  }

  /**
   * Get all posts
   */
  async getPosts(
    expectedStatus: StatusCodes = StatusCodes.OK,
  ): Promise<Post[]> {
    return await this.apiService.call<Post[]>(ApiEndpointName.GetPosts, undefined, {
      expectedStatus,
    });
  }

  /**
   * Get a specific post by ID
   */
  async getPost(
    postId: string,
    expectedStatus: StatusCodes = StatusCodes.OK,
  ): Promise<Post> {
    return await this.apiService.call<Post>(ApiEndpointName.GetPost, undefined, {
      pathParams: { postId },
      expectedStatus,
    });
  }

  /**
   * Create a new post
   */
  async createPost(
    payload: CreatePostPayload,
    expectedStatus: StatusCodes = StatusCodes.CREATED,
  ): Promise<Post> {
    return await this.apiService.call<Post>(ApiEndpointName.CreatePost, undefined, {
      payload,
      expectedStatus,
    });
  }

  /**
   * Update an existing post
   */
  async updatePost(
    postId: string,
    payload: UpdatePostPayload,
    expectedStatus: StatusCodes = StatusCodes.OK,
  ): Promise<Post> {
    return await this.apiService.call<Post>(ApiEndpointName.UpdatePost, undefined, {
      pathParams: { postId },
      payload,
      expectedStatus,
    });
  }

  /**
   * Get comments for a specific post
   */
  async getComments(
    postId: string,
    expectedStatus: StatusCodes = StatusCodes.OK,
  ): Promise<Comment[]> {
    return await this.apiService.call<Comment[]>(ApiEndpointName.GetComments, undefined, {
      pathParams: { postId },
      expectedStatus,
    });
  }

  /**
   * Get all users
   */
  async getUsers(
    expectedStatus: StatusCodes = StatusCodes.OK,
  ): Promise<User[]> {
    return await this.apiService.call<User[]>(ApiEndpointName.GetUsers, undefined, {
      expectedStatus,
    });
  }

  /**
   * Get a specific user by ID
   */
  async getUser(
    userId: string,
    expectedStatus: StatusCodes = StatusCodes.OK,
  ): Promise<User> {
    return await this.apiService.call<User>(ApiEndpointName.GetUser, undefined, {
      pathParams: { userId },
      expectedStatus,
    });
  }
}


