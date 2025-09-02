import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import type { UsersType } from './type';
import { useActionState } from 'react';
import type { ActionState } from '../../interfaces';
import type { EditUsersFormValues } from '../../models';
//import type { UserFormValues  } from '../../models';
import { createInitialState } from '../../helpers';

export type UserEditActionState = ActionState<EditUsersFormValues>;

interface Props {
  open: boolean;
  users?: UsersType | null;
  onClose: () => void;
  handleCreateEdit: (
    _: EditUsersFormValues | undefined,
    formData: FormData
  ) => Promise<EditUsersFormValues | undefined>;
}
export const UsersEditDialog = ({ onClose, open, users, handleCreateEdit }: Props) => {
  const initialState = createInitialState<EditUsersFormValues>();

  const [state, submitAction, isPending] = useActionState(
    handleCreateEdit,
    initialState
  );
  
  return (
    <Dialog open={open} onClose={onClose} maxWidth={'sm'} fullWidth>
      <DialogTitle>{users ? 'Editar usuario' : 'Nuevo usuario'}</DialogTitle>
      <Box key={users?.id ?? 'new'} component={'form'} action={submitAction}>
        <DialogContent>
          <TextField
            name="username"
            autoFocus
            margin="dense"
            label="Nombre del usuario"
            fullWidth
            required
            variant="outlined"
            disabled={isPending}
            defaultValue={state?.formData?.username || users?.username || ''}
            error={!!state?.errors?.username}
            helperText={state?.errors?.username}
            sx={{ mb: 2 }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose} color="inherit" disabled={isPending}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isPending}
            startIcon={isPending ? <CircularProgress /> : null}
          >
            {users ? 'Actualizar' : 'Crear'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
