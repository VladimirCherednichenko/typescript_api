import { apiEndpoints } from './apiEndpoints';
import { ApiEndpointName, EndpointPathDefinition } from './types';

// JSONPlaceholder API endpoints configuration
export const jsonPlaceholderEndpoints: EndpointPathDefinition[] = [
  {
    name: ApiEndpointName.GetPosts,
    method: 'GET',
    path: '/posts',
  },
  {
    name: ApiEndpointName.GetPost,
    method: 'GET',
    path: '/posts/{postId}',
    pathParams: ['postId'],
  },
  {
    name: ApiEndpointName.CreatePost,
    method: 'POST',
    path: '/posts',
  },
  {
    name: ApiEndpointName.UpdatePost,
    method: 'PUT',
    path: '/posts/{postId}',
    pathParams: ['postId'],
  },
  {
    name: ApiEndpointName.DeletePost,
    method: 'DELETE',
    path: '/posts/{postId}',
    pathParams: ['postId'],
  },
  {
    name: ApiEndpointName.GetComments,
    method: 'GET',
    path: '/posts/{postId}/comments',
    pathParams: ['postId'],
  },
  {
    name: ApiEndpointName.GetUsers,
    method: 'GET',
    path: '/users',
  },
  {
    name: ApiEndpointName.GetUser,
    method: 'GET',
    path: '/users/{userId}',
    pathParams: ['userId'],
  },
];


