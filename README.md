# API Testing Template

A complete, production-ready API testing template using Playwright, TypeScript, and Axios. This template demonstrates a clean architecture with separation of concerns, following SOLID principles and DRY methodology.

## Project Structure

```
.
├── ApiClient.ts              # Low-level HTTP client wrapper
├── ApiService.ts             # Service layer for API calls
├── RequestsWrapper.ts         # High-level API wrapper (domain-specific)
├── JsonPlaceholderWrapper.ts # Example wrapper for JSONPlaceholder API
├── ApiFixture.ts             # Playwright fixtures setup
├── apiEndpoints.ts           # Endpoint configuration
├── jsonPlaceholderEndpoints.ts # JSONPlaceholder endpoints
├── types.ts                  # TypeScript type definitions
├── jsonPlaceholder.test.ts   # Example test suite
├── playwright.config.ts      # Playwright configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies

```

## Architecture Overview

### Layer 1: ApiClient
- **Responsibility**: Handles raw HTTP requests using Axios
- **Features**: 
  - Error handling with AxiosError
  - Playwright test steps integration
  - Status code validation
  - Support for GET, POST, PUT, DELETE methods

### Layer 2: ApiService
- **Responsibility**: Maps endpoint names to actual API calls
- **Features**:
  - Path parameter resolution (`{param}` → actual values)
  - Query parameter building
  - Header management (including optional Bearer tokens)
  - Endpoint configuration management

### Layer 3: RequestsWrapper / JsonPlaceholderWrapper
- **Responsibility**: Domain-specific API methods
- **Features**:
  - Type-safe method signatures
  - Default status codes
  - Clean, readable API for tests

### Layer 4: Tests
- **Responsibility**: Test scenarios using the wrapper classes
- **Features**:
  - Playwright fixtures integration
  - Clear test descriptions
  - Comprehensive assertions

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run tests in debug mode
npm run test:debug
```

## Example Usage

### Basic Test Structure

```typescript
import { test, expect } from './ApiFixture';
import { JsonPlaceholderWrapper } from './JsonPlaceholderWrapper';
import { StatusCodes } from './types';

test.describe('My API Tests', () => {
  let wrapper: JsonPlaceholderWrapper;

  test.beforeEach(async ({ baseURL }) => {
    wrapper = new JsonPlaceholderWrapper(baseURL!, {});
  });

  test('should get all posts', async () => {
    const posts = await wrapper.getPosts();
    expect(posts.length).toBeGreaterThan(0);
  });
});
```

### Creating Custom Endpoints

1. **Add endpoint to `jsonPlaceholderEndpoints.ts`**:
```typescript
{
  name: ApiEndpointName.MyNewEndpoint,
  method: 'GET',
  path: '/my-endpoint/{param}',
  pathParams: ['param'],
}
```

2. **Add enum value to `types.ts`**:
```typescript
export enum ApiEndpointName {
  MyNewEndpoint = 'MyNewEndpoint',
  // ... other endpoints
}
```

3. **Add method to wrapper**:
```typescript
async getMyData(
  param: string,
  expectedStatus: StatusCodes = StatusCodes.OK,
): Promise<MyDataType> {
  return await this.apiService.call<MyDataType>(
    ApiEndpointName.MyNewEndpoint,
    undefined, // token (optional)
    {
      pathParams: { param },
      expectedStatus,
    }
  );
}
```

## Configuration

### Playwright Config (`playwright.config.ts`)

The base URL and default headers are configured here:

```typescript
use: {
  baseURL: 'https://jsonplaceholder.typicode.com',
  extraHTTPHeaders: {
    'Content-Type': 'application/json',
  },
}
```

### TypeScript Config (`tsconfig.json`)

Strict TypeScript configuration with ES2020 target and CommonJS modules.

## Features

✅ **Type Safety**: Full TypeScript support with strict mode  
✅ **Error Handling**: Comprehensive error handling at all layers  
✅ **Test Reporting**: Built-in Playwright HTML reports  
✅ **Modular Design**: Easy to extend and maintain  
✅ **SOLID Principles**: Clean architecture following best practices  
✅ **DRY**: No code duplication, reusable components  

## JSONPlaceholder API Example

This template uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as a demonstration API. It's a free, fake REST API perfect for testing and prototyping.

### Available Endpoints

- `GET /posts` - Get all posts
- `GET /posts/{id}` - Get a specific post
- `POST /posts` - Create a new post
- `PUT /posts/{id}` - Update a post
- `DELETE /posts/{id}` - Delete a post
- `GET /posts/{id}/comments` - Get comments for a post
- `GET /users` - Get all users
- `GET /users/{id}` - Get a specific user

## Customization

### For Your Own API

1. **Update `playwright.config.ts`** with your API base URL
2. **Create your own endpoints file** (similar to `jsonPlaceholderEndpoints.ts`)
3. **Create your own wrapper class** (similar to `JsonPlaceholderWrapper.ts`)
4. **Update `apiEndpoints.ts`** to import your endpoints
5. **Add authentication** if needed (tokens are already supported)

### Adding Authentication

The template supports Bearer token authentication. Simply pass a token when calling the API:

```typescript
await this.apiService.call<ResponseType>(
  ApiEndpointName.SecureEndpoint,
  'your-token-here',
  { /* options */ }
);
```

## Test Results

All 9 example tests pass successfully:
- ✅ Get all posts
- ✅ Get specific post
- ✅ Create post
- ✅ Update post
- ✅ Get comments
- ✅ Get all users
- ✅ Get specific user
- ✅ Handle non-existent resources
- ✅ Query parameters

## License

MIT


