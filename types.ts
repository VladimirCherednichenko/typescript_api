import { AxiosResponse, AxiosError } from 'axios';
import { test as baseTest } from '@playwright/test';

// HTTP Method Types
export type SupportedHTTPMethods = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

// Status Codes Enum
export enum StatusCodes {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500,
}

// API Request Parameters Interface
export interface APIRequestParameters {
  method: SupportedHTTPMethods;
  url: string;
  expectedStatusCode: StatusCodes;
  payload?: object;
  queryParameters?: string;
  headers?: Record<string, string>;
}

// Endpoint Path Definition Interface
export interface EndpointPathDefinition {
  name: ApiEndpointName;
  method: SupportedHTTPMethods;
  path: string;
  pathParams?: string[];
}

// JSONPlaceholder API Endpoint Names
export enum ApiEndpointName {
  GetPosts = 'GetPosts',
  GetPost = 'GetPost',
  CreatePost = 'CreatePost',
  UpdatePost = 'UpdatePost',
  DeletePost = 'DeletePost',
  GetComments = 'GetComments',
  GetUsers = 'GetUsers',
  GetUser = 'GetUser',
}

// JSONPlaceholder Response Types
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface CreatePostPayload {
  title: string;
  body: string;
  userId: number;
}

export interface UpdatePostPayload {
  title?: string;
  body?: string;
}

// Re-export axios types for convenience
export type { AxiosResponse, AxiosError };


