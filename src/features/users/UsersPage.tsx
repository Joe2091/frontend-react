import { useSearchParams } from 'react-router';
import { ErrorMessage } from '../../shared/ErrorMessage.tsx';
import { Page } from '../../shared/Page.tsx';
import { Pagination } from '../../shared/Pagination.tsx';
import { TextLink } from '../../shared/TextLink.tsx';
import { UserForm } from './UserForm.tsx';
import { USERS_PER_PAGE, useUsers, type User } from './users.api.ts';

export function UsersPage() {
  const [searchParams] = useSearchParams();
  const page = toPageNumber(searchParams.get('page'));

  return (
    <Page title="Users">
      <UserForm />
      <Users page={page} />
    </Page>
  );
}

function Users({ page }: { page: number }) {
  const { data, error, isPlaceholderData, refetch } = useUsers(page);

  const problem = error && <ErrorMessage error={error} onRetry={() => void refetch()} />;
  if (!data) return problem ?? <p role="status">Loading users…</p>;
  if (data.total === 0) return <p>No users yet. Add the first one above.</p>;
  if (data.items.length === 0) {
    return (
      <p>
        There are no users on this page. <TextLink to="?">Go to the first page</TextLink>
      </p>
    );
  }

  return (
    <div aria-busy={isPlaceholderData}>
      {/* When only a refresh fails, the users already loaded stay on screen. */}
      {problem}
      <UserList users={data.items} />
      <Pagination page={page} pageCount={Math.ceil(data.total / USERS_PER_PAGE)} />
    </div>
  );
}

function UserList({ users }: { users: User[] }) {
  return (
    <ul className="divide-y text-sm">
      {users.map((user) => (
        <li
          key={user.id}
          className="flex flex-wrap justify-between gap-x-4 py-3 wrap-anywhere"
        >
          <span>{user.name}</span>
          <span className="text-muted-foreground">{user.email}</span>
        </li>
      ))}
    </ul>
  );
}

/** The address can hold anything, so fall back to the first page. */
function toPageNumber(value: string | null): number {
  const page = Number(value);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}
