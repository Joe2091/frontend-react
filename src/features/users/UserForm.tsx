import type { SubmitEvent } from 'react';
import { ApiError } from '../../api/errors.ts';
import { ErrorMessage } from '../../shared/ErrorMessage.tsx';
import { TextField } from '../../shared/TextField.tsx';
import { Button } from '../../shared/ui/button.tsx';
import { useCreateUser } from './users.api.ts';

export function UserForm() {
  const createUser = useCreateUser();
  const { error, data: added, isPending } = createUser;
  const fieldErrors = error instanceof ApiError ? error.fieldErrors : {};
  // Errors for a field are shown beside it; anything else goes above the button.
  const hasFieldErrors = Object.keys(fieldErrors).length > 0;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    createUser.mutate(
      { name: values.get('name') as string, email: values.get('email') as string },
      {
        onSuccess: () => {
          form.reset();
        },
      },
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid items-start gap-4 sm:grid-cols-2">
        <TextField
          label="Name"
          name="name"
          autoComplete="off"
          required
          maxLength={100}
          error={fieldErrors.name}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="off"
          required
          maxLength={254}
          error={fieldErrors.email}
        />
      </div>
      {error && !hasFieldErrors && <ErrorMessage error={error} />}
      <div className="flex items-center gap-4 text-sm">
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Adding…' : 'Add user'}
        </Button>
        <span role="status">{added && `Added ${added.name}`}</span>
      </div>
    </form>
  );
}
