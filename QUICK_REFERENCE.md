# Quick Reference - Architecture Flow

## Simple Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    TEST LAYER                                │
│  jsonPlaceholder.test.ts                                     │
│  └─> Calls wrapper methods                                   │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                  WRAPPER LAYER                              │
│  JsonPlaceholderWrapper.ts                                  │
│  └─> Domain-specific methods (getPosts, getPost, etc.)     │
│  └─> Calls ApiService.call()                                │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                  SERVICE LAYER                              │
│  ApiService.ts                                              │
│  ├─> Maps endpoint names to definitions                     │
│  ├─> Resolves path parameters ({postId} → "1")             │
│  ├─> Builds query parameters                                │
│  ├─> Builds headers (with optional Bearer token)            │
│  └─> Calls ApiClient.executeRequest()                        │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                  CLIENT LAYER                               │
│  ApiClient.ts                                               │
│  ├─> Wraps Axios HTTP calls                                 │
│  ├─> Handles errors (AxiosError)                           │
│  ├─> Creates Playwright test.step()                        │
│  ├─> Validates status codes                                 │
│  └─> Returns response data                                  │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    HTTP LAYER                               │
│  Axios → JSONPlaceholder API                                │
└─────────────────────────────────────────────────────────────┘
```

## Request Example Flow

```
Test: getPosts()
  │
  ├─> JsonPlaceholderWrapper.getPosts()
  │     │
  │     └─> ApiService.call(GetPosts, undefined, {expectedStatus: 200})
  │           │
  │           ├─> Lookup endpoint: GetPosts → {method: 'GET', path: '/posts'}
  │           ├─> Resolve path: '/posts' (no params)
  │           ├─> Build URL: 'https://jsonplaceholder.typicode.com/posts'
  │           ├─> Build headers: {Content-Type: 'application/json'}
  │           │
  │           └─> ApiClient.executeRequest({
  │                 method: 'GET',
  │                 url: 'https://jsonplaceholder.typicode.com/posts',
  │                 expectedStatusCode: 200,
  │                 headers: {...}
  │               })
  │                 │
  │                 ├─> test.step('GET request to /posts')
  │                 ├─> axios.get(url, {headers})
  │                 ├─> Handle response/errors
  │                 ├─> expect.soft(status).toBe(200)
  │                 └─> Return response.data
  │
  └─> Return Post[]
```

## Pattern Relationships

```
┌──────────────┐
│   SOLID      │
│  Principles  │
└──────┬───────┘
       │
       ├─> Single Responsibility
       │   ├─> ApiClient: HTTP only
       │   ├─> ApiService: Mapping only
       │   └─> Wrapper: Domain methods only
       │
       ├─> Open/Closed
       │   └─> Extend via new endpoints (no modification)
       │
       ├─> Liskov Substitution
       │   └─> Wrappers interchangeable
       │
       ├─> Interface Segregation
       │   └─> Small, focused methods
       │
       └─> Dependency Inversion
           └─> Tests depend on abstractions
```

## Key Design Patterns

1. **Layered Architecture** - Separation of concerns across 4 layers
2. **Dependency Injection** - Constructor injection throughout
3. **Factory Pattern** - Endpoint configuration creates endpoint objects
4. **Strategy Pattern** - HTTP methods handled via switch
5. **Template Method** - executeRequest defines algorithm skeleton
6. **Builder Pattern** - Options object builds complex requests

## File Dependencies

```
types.ts (foundation)
    ↑
    ├─> ApiClient.ts
    ├─> ApiService.ts
    ├─> JsonPlaceholderWrapper.ts
    ├─> apiEndpoints.ts
    └─> jsonPlaceholder.test.ts

jsonPlaceholderEndpoints.ts
    ↑
    └─> apiEndpoints.ts
            ↑
            └─> ApiService.ts
                    ↑
                    └─> JsonPlaceholderWrapper.ts
                            ↑
                            └─> jsonPlaceholder.test.ts
```

