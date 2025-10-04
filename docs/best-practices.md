# Frontend Development Best Practices

## Code Organization

### File Structure
```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components
│   └── features/       # Feature-specific components
├── pages/              # Next.js pages
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
├── services/           # API services
└── styles/             # Global styles
```

### Naming Conventions
- **Components**: PascalCase (e.g., `UserProfile`)
- **Files**: kebab-case (e.g., `user-profile.tsx`)
- **Variables**: camelCase (e.g., `userName`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)

## Component Design Principles

### Single Responsibility Principle
Each component should have one reason to change and one responsibility.

```typescript
// Good: Single responsibility
const UserAvatar = ({ user }: { user: User }) => {
  return <img src={user.avatar} alt={user.name} />;
};

// Bad: Multiple responsibilities
const UserProfile = ({ user }: { user: User }) => {
  // Handles avatar, name, email, and actions
  return (
    <div>
      <img src={user.avatar} alt={user.name} />
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <button onClick={handleEdit}>Edit</button>
    </div>
  );
};
```

### Composition over Inheritance
Build complex components by composing simpler ones.

```typescript
// Good: Composition
const Card = ({ children, className }: CardProps) => (
  <div className={`card ${className}`}>{children}</div>
);

const UserCard = ({ user }: { user: User }) => (
  <Card>
    <UserAvatar user={user} />
    <UserInfo user={user} />
  </Card>
);
```

## Performance Best Practices

### Memoization
Use React.memo, useMemo, and useCallback appropriately.

```typescript
// Memoize expensive calculations
const ExpensiveComponent = ({ data }: { data: Data[] }) => {
  const processedData = useMemo(() => {
    return data.map(item => expensiveCalculation(item));
  }, [data]);

  return <div>{/* render processed data */}</div>;
};

// Memoize callback functions
const ParentComponent = () => {
  const [count, setCount] = useState(0);
  
  const handleClick = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  return <ChildComponent onClick={handleClick} />;
};
```

### Lazy Loading
Implement code splitting for better performance.

```typescript
// Lazy load components
const LazyComponent = lazy(() => import('./LazyComponent'));

const App = () => (
  <Suspense fallback={<Loading />}>
    <LazyComponent />
  </Suspense>
);
```

## TypeScript Best Practices

### Type Safety
Define proper types for all data structures.

```typescript
// Define interfaces for API responses
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

// Use generic types for reusable components
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

const List = <T,>({ items, renderItem }: ListProps<T>) => {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{renderItem(item)}</li>
      ))}
    </ul>
  );
};
```

### Strict Type Checking
Enable strict mode in TypeScript configuration.

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true
  }
}
```

## Security Best Practices

### Input Validation
Always validate and sanitize user inputs.

```typescript
// Validate form inputs
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Sanitize HTML content
const sanitizeHtml = (html: string): string => {
  return DOMPurify.sanitize(html);
};
```

### Authentication
Implement secure authentication patterns.

```typescript
// Secure token storage
const useAuth = () => {
  const [token, setToken] = useState<string | null>(null);

  const login = async (credentials: LoginCredentials) => {
    const response = await authService.login(credentials);
    if (response.success) {
      setToken(response.token);
      localStorage.setItem('token', response.token);
    }
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  return { token, login, logout };
};
```

## Testing Best Practices

### Test Structure
Follow the AAA pattern: Arrange, Act, Assert.

```typescript
// Good test structure
describe('UserProfile', () => {
  it('should display user information correctly', () => {
    // Arrange
    const mockUser = { id: 1, name: 'John Doe', email: 'john@example.com' };
    
    // Act
    render(<UserProfile user={mockUser} />);
    
    // Assert
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
  });
});
```

### Mocking
Mock external dependencies appropriately.

```typescript
// Mock API calls
jest.mock('../services/api', () => ({
  fetchUser: jest.fn(),
}));

const mockFetchUser = api.fetchUser as jest.MockedFunction<typeof api.fetchUser>;
```

## Error Handling

### Error Boundaries
Implement error boundaries for graceful error handling.

```typescript
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }

    return this.props.children;
  }
}
```

### API Error Handling
Handle API errors gracefully.

```typescript
const useApi = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async (url: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return { data, error, loading, fetchData };
};
```
