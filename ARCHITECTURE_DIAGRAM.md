# Architecture Diagram - API Testing Template

## System Architecture Overview

```mermaid
graph TB
    subgraph "Test Layer"
        Test[jsonPlaceholder.test.ts<br/>Playwright Tests]
        Fixture[ApiFixture.ts<br/>Playwright Fixtures]
    end
    
    subgraph "Wrapper Layer"
        JPWrapper[JsonPlaceholderWrapper.ts<br/>Domain-Specific Methods]
        LegacyWrapper[RequestsWrapper.ts<br/>Legacy/Stubbed Methods]
    end
    
    subgraph "Service Layer"
        ApiService[ApiService.ts<br/>Endpoint Mapping & Path Resolution]
        Endpoints[apiEndpoints.ts<br/>Endpoint Configuration]
        JPEndpoints[jsonPlaceholderEndpoints.ts<br/>JSONPlaceholder Endpoints]
    end
    
    subgraph "Client Layer"
        ApiClient[ApiClient.ts<br/>HTTP Client Wrapper]
        Axios[Axios<br/>HTTP Library]
    end
    
    subgraph "Configuration"
        Types[types.ts<br/>Type Definitions]
        Config[playwright.config.ts<br/>Base URL & Headers]
    end
    
    Test -->|uses| Fixture
    Fixture -->|provides baseURL| JPWrapper
    Test -->|calls methods| JPWrapper
    JPWrapper -->|calls| ApiService
    LegacyWrapper -->|calls| ApiService
    
    ApiService -->|reads| Endpoints
    Endpoints -->|imports| JPEndpoints
    ApiService -->|calls| ApiClient
    ApiClient -->|uses| Axios
    
    ApiService -.->|uses| Types
    ApiClient -.->|uses| Types
    JPWrapper -.->|uses| Types
    Test -.->|uses| Types
    
    Config -.->|provides| Fixture
    
    style Test fill:#e1f5ff
    style JPWrapper fill:#fff4e1
    style ApiService fill:#e8f5e9
    style ApiClient fill:#fce4ec
    style Types fill:#f3e5f5
```

## Data Flow Diagram

```mermaid
sequenceDiagram
    participant Test as Test File
    participant Wrapper as JsonPlaceholderWrapper
    participant Service as ApiService
    participant Client as ApiClient
    participant API as JSONPlaceholder API
    
    Test->>Wrapper: getPosts()
    Wrapper->>Service: call(GetPosts, undefined, options)
    Service->>Service: resolvePath('/posts')
    Service->>Service: buildHeaders()
    Service->>Client: executeRequest({method, url, headers})
    Client->>Client: test.step('GET request to /posts')
    Client->>API: axios.get(url, {headers})
    API-->>Client: Response<Post[]>
    Client->>Client: expect.soft(status).toBe(200)
    Client-->>Service: Post[]
    Service-->>Wrapper: Post[]
    Wrapper-->>Test: Post[]
    Test->>Test: expect(posts.length > 0)
```

## Class Dependency Graph

```mermaid
classDiagram
    class ApiClient {
        -post(url, data, headers)
        -get(url, queryParams, headers)
        -put(url, data, headers)
        -delete(url, headers)
        +executeRequest(params) Promise~TResponse~
    }
    
    class ApiService {
        -client: ApiClient
        -endpointMap: Record~ApiEndpointName, EndpointPathDefinition~
        -baseUrl: string
        -defaultHeaders: Record~string, string~
        -resolvePath(path, pathParams) string
        -buildHeaders(token?, extraHeaders?) Record~string, string~
        +call~TResponse~(endpointName, token?, options?) Promise~TResponse~
    }
    
    class JsonPlaceholderWrapper {
        -apiService: ApiService
        +getPosts() Promise~Post[]~
        +getPost(postId) Promise~Post~
        +createPost(payload) Promise~Post~
        +updatePost(postId, payload) Promise~Post~
        +getComments(postId) Promise~Comment[]~
        +getUsers() Promise~User[]~
        +getUser(userId) Promise~User~
    }
    
    class RequestsWrapper {
        -apiService: ApiService
        +getUserPermissions() throws Error
        +fetchUser() throws Error
        ... (legacy methods)
    }
    
    class ApiFixture {
        +test: TestType
        +expect: ExpectType
    }
    
    class EndpointPathDefinition {
        +name: ApiEndpointName
        +method: SupportedHTTPMethods
        +path: string
        +pathParams?: string[]
    }
    
    ApiService --> ApiClient : uses
    JsonPlaceholderWrapper --> ApiService : uses
    RequestsWrapper --> ApiService : uses
    ApiService --> EndpointPathDefinition : maps
    ApiFixture --> JsonPlaceholderWrapper : provides baseURL
```

## Pattern Layers

```mermaid
graph LR
    subgraph "Layer 1: HTTP Client"
        A[ApiClient<br/>Single Responsibility:<br/>HTTP Communication]
    end
    
    subgraph "Layer 2: Service"
        B[ApiService<br/>Open/Closed Principle:<br/>Extensible via endpoints]
    end
    
    subgraph "Layer 3: Domain Wrapper"
        C[JsonPlaceholderWrapper<br/>Interface Segregation:<br/>Specific API methods]
    end
    
    subgraph "Layer 4: Tests"
        D[Test Files<br/>Dependency Inversion:<br/>Depends on abstractions]
    end
    
    A -->|provides| B
    B -->|provides| C
    C -->|provides| D
    
    style A fill:#ffebee
    style B fill:#e8f5e9
    style C fill:#e3f2fd
    style D fill:#fff9c4
```

## SOLID Principles Application

```mermaid
mindmap
  root((SOLID Principles))
    Single Responsibility
      ApiClient: HTTP requests only
      ApiService: Endpoint mapping only
      JsonPlaceholderWrapper: Domain methods only
    Open Closed
      Extend via new endpoints
      Add new wrappers without modifying core
    Liskov Substitution
      Wrappers interchangeable
      Same ApiService interface
    Interface Segregation
      Small focused methods
      No fat interfaces
    Dependency Inversion
      Tests depend on abstractions
      Wrappers depend on ApiService abstraction
```

## Request Flow with Error Handling

```mermaid
flowchart TD
    Start[Test calls wrapper method] --> Wrapper[Wrapper calls ApiService.call]
    Wrapper --> Service{ApiService resolves endpoint}
    Service -->|Found| Build[Build URL & Headers]
    Service -->|Not Found| Error1[Throw: Unknown endpoint]
    Build --> Client[ApiClient.executeRequest]
    Client --> Step[Playwright test.step]
    Step --> HTTP{HTTP Request}
    HTTP -->|Success| Validate[Validate status code]
    HTTP -->|AxiosError with response| HandleError[Log error, use response]
    HTTP -->|Network error| NetworkError[Throw Network Error]
    HTTP -->|Other error| OtherError[Throw Unexpected Error]
    HandleError --> Validate
    Validate -->|Match expected| Return[Return response data]
    Validate -->|Mismatch| SoftFail[Soft assertion failure]
    SoftFail --> Return
    Return --> Test[Test receives data]
    Error1 --> Test
    NetworkError --> Test
    OtherError --> Test
    
    style Start fill:#e1f5ff
    style Return fill:#c8e6c9
    style Error1 fill:#ffcdd2
    style NetworkError fill:#ffcdd2
    style OtherError fill:#ffcdd2
```

## File Structure & Imports

```mermaid
graph TD
    subgraph "Core Files"
        A[types.ts<br/>Exports: Types, Enums, Interfaces]
        B[ApiClient.ts<br/>Imports: types, axios, ApiFixture]
        C[ApiService.ts<br/>Imports: ApiClient, types, apiEndpoints]
        D[apiEndpoints.ts<br/>Imports: types, jsonPlaceholderEndpoints]
        E[jsonPlaceholderEndpoints.ts<br/>Imports: types]
    end
    
    subgraph "Wrapper Files"
        F[JsonPlaceholderWrapper.ts<br/>Imports: ApiService, types]
        G[RequestsWrapper.ts<br/>Imports: ApiService, types]
    end
    
    subgraph "Test Files"
        H[ApiFixture.ts<br/>Imports: Playwright, RequestsWrapper]
        I[jsonPlaceholder.test.ts<br/>Imports: ApiFixture, JsonPlaceholderWrapper, types]
    end
    
    subgraph "Config Files"
        J[playwright.config.ts<br/>Configuration]
        K[tsconfig.json<br/>TypeScript config]
        L[package.json<br/>Dependencies]
    end
    
    B --> A
    C --> A
    C --> B
    C --> D
    D --> A
    D --> E
    E --> A
    F --> A
    F --> C
    G --> A
    G --> C
    H --> G
    I --> H
    I --> F
    I --> A
    
    style A fill:#f3e5f5
    style B fill:#ffebee
    style C fill:#e8f5e9
    style F fill:#e3f2fd
    style I fill:#fff9c4
```

## Key Patterns Used

### 1. **Layered Architecture**
- **Separation of Concerns**: Each layer has a single responsibility
- **Abstraction**: Higher layers don't know about lower layer implementation details

### 2. **Dependency Injection**
- `ApiService` receives `baseUrl` and `headers` via constructor
- `JsonPlaceholderWrapper` receives `ApiService` via constructor
- Tests receive `baseURL` via Playwright fixtures

### 3. **Factory Pattern**
- `ApiFixture` creates `RequestsWrapper` instances
- Endpoint configuration acts as a factory for endpoint definitions

### 4. **Strategy Pattern**
- Different HTTP methods handled via switch statement in `ApiClient`
- Different endpoints handled via endpoint map in `ApiService`

### 5. **Template Method Pattern**
- `executeRequest` defines the algorithm (step, try/catch, validate)
- Specific HTTP methods are the variable parts

### 6. **Builder Pattern**
- Options object builds complex requests with path params, query params, headers

## Component Responsibilities

| Component | Responsibility | Depends On |
|-----------|---------------|------------|
| **ApiClient** | HTTP communication, error handling, status validation | Axios, Playwright test |
| **ApiService** | Endpoint mapping, path resolution, header building | ApiClient, Endpoint config |
| **JsonPlaceholderWrapper** | Domain-specific API methods | ApiService |
| **ApiFixture** | Playwright fixture setup | RequestsWrapper |
| **types.ts** | Type definitions | None (foundation) |
| **apiEndpoints.ts** | Endpoint configuration | types, jsonPlaceholderEndpoints |

## Benefits of This Architecture

1. **Testability**: Each layer can be tested independently
2. **Maintainability**: Changes in one layer don't affect others
3. **Extensibility**: Easy to add new endpoints or wrappers
4. **Reusability**: Core components can be reused across projects
5. **Type Safety**: Full TypeScript support throughout
6. **Error Handling**: Centralized error handling in ApiClient
7. **Separation**: Business logic separated from HTTP details

