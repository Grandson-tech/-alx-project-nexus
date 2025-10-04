// Advanced TypeScript Types and Patterns
// File: types/advanced-types.ts

// 1. Generic Types
interface ApiResponse<T> {
  data: T;
  status: 'success' | 'error';
  message: string;
  timestamp: string;
}

// 2. Utility Types
type PartialUser = Partial<User>;
type RequiredUser = Required<User>;
type UserEmail = Pick<User, 'email'>;
type UserWithoutId = Omit<User, 'id'>;

// 3. Conditional Types
type NonNullable<T> = T extends null | undefined ? never : T;
type ApiResult<T> = T extends string ? { message: T } : { data: T };

// 4. Mapped Types
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Optional<T> = {
  [P in keyof T]?: T[P];
};

// 5. Template Literal Types
type EventName<T extends string> = `on${Capitalize<T>}`;
type UserEvent = EventName<'click' | 'hover' | 'focus'>; // 'onClick' | 'onHover' | 'onFocus'

// 6. Discriminated Unions
type LoadingState = {
  status: 'loading';
};

type SuccessState<T> = {
  status: 'success';
  data: T;
};

type ErrorState = {
  status: 'error';
  error: string;
};

type AsyncState<T> = LoadingState | SuccessState<T> | ErrorState;

// 7. Function Overloads
function processData(data: string): string;
function processData(data: number): number;
function processData(data: boolean): boolean;
function processData(data: any): any {
  if (typeof data === 'string') {
    return data.toUpperCase();
  }
  if (typeof data === 'number') {
    return data * 2;
  }
  if (typeof data === 'boolean') {
    return !data;
  }
  return data;
}

// 8. Advanced Generic Constraints
interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(arg: T): T {
  console.log(arg.length);
  return arg;
}

// 9. Index Signatures
interface StringDictionary {
  [key: string]: string;
}

interface NumberDictionary {
  [key: string]: number;
  length: number; // OK, length is a number
}

// 10. Intersection Types
interface Person {
  name: string;
  age: number;
}

interface Employee {
  employeeId: string;
  department: string;
}

type EmployeePerson = Person & Employee;

// 11. Type Guards
function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value &&
    'email' in value
  );
}

// 12. Advanced React Types
interface ComponentProps<T = any> {
  data: T;
  onUpdate: (data: T) => void;
  children?: React.ReactNode;
}

interface FormFieldProps<T> {
  name: keyof T;
  value: T[keyof T];
  onChange: (name: keyof T, value: T[keyof T]) => void;
  validation?: (value: T[keyof T]) => string | undefined;
}

// 13. Higher-Order Component Types
type HOC<TProps = {}> = <TComponent extends React.ComponentType<any>>(
  Component: TComponent
) => React.ComponentType<Omit<React.ComponentProps<TComponent>, keyof TProps> & TProps>;

// 14. Event Handler Types
type EventHandler<T = HTMLElement> = (event: React.SyntheticEvent<T>) => void;
type ChangeHandler<T = HTMLInputElement> = (event: React.ChangeEvent<T>) => void;

// 15. API Client Types
interface ApiClient {
  get<T>(url: string): Promise<ApiResponse<T>>;
  post<T>(url: string, data: any): Promise<ApiResponse<T>>;
  put<T>(url: string, data: any): Promise<ApiResponse<T>>;
  delete<T>(url: string): Promise<ApiResponse<T>>;
}

// 16. State Management Types
interface State<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

type StateAction<T> = 
  | { type: 'LOADING' }
  | { type: 'SUCCESS'; payload: T }
  | { type: 'ERROR'; payload: string };

// 17. Form Types
interface FormField<T> {
  value: T;
  error?: string;
  touched: boolean;
}

interface FormState<T> {
  [K in keyof T]: FormField<T[K]>;
}

// 18. Validation Types
type Validator<T> = (value: T) => string | undefined;
type Validators<T> = {
  [K in keyof T]?: Validator<T[K]>[];
};

// 19. Hook Types
type UseState<T> = [T, (value: T | ((prev: T) => T)) => void];
type UseAsync<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
  execute: () => Promise<void>;
};

// 20. Component Props with Generics
interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
  emptyMessage?: string;
}

// Usage Examples
export function GenericList<T>({ items, renderItem, keyExtractor, emptyMessage }: ListProps<T>) {
  if (items.length === 0) {
    return <div>{emptyMessage || 'No items found'}</div>;
  }

  return (
    <ul>
      {items.map((item, index) => (
        <li key={keyExtractor(item)}>
          {renderItem(item, index)}
        </li>
      ))}
    </ul>
  );
}

// Example usage
const users: User[] = [
  { id: 1, name: 'John', email: 'john@example.com', isActive: true },
  { id: 2, name: 'Jane', email: 'jane@example.com', isActive: false },
];

export function UserList() {
  return (
    <GenericList
      items={users}
      keyExtractor={(user) => user.id}
      renderItem={(user) => (
        <div>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <span>{user.isActive ? 'Active' : 'Inactive'}</span>
        </div>
      )}
      emptyMessage="No users found"
    />
  );
}
