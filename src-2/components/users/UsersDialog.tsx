import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  TextField,
} from '@mui/material';
import type { UsersType } from './type';
import { useActionState, useState } from 'react';
import type { ActionState } from '../../interfaces';
//import type { ListUsersFormValues } from '../../models';
import type { UserFormValues  } from '../../models';
import { createInitialState } from '../../helpers';
import { 
  Visibility as VisibilityIcon ,
  VisibilityOff as VisibilityOffIcon
} from '@mui/icons-material';

export type UsersActionState = ActionState<UserFormValues>;

interface Props {
  open: boolean;
  users?: UsersType | null;
  onClose: () => void;
  handleCreateEdit: (
    _: UsersActionState | undefined,
    formData: FormData
  ) => Promise<UsersActionState | undefined>;
}
export const UsersDialog = ({ onClose, open, users, handleCreateEdit }: Props) => {
  const initialState = createInitialState<UserFormValues>();

  const [state, submitAction, isPending] = useActionState(
    handleCreateEdit,
    initialState
  );
  const [showPasswd, setShowPasswd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false)
  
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
          <TextField
              name="password"
              margin="dense"
              required
              fullWidth
              variant="outlined"
              label="Password"
              type= {(showPasswd) ? "text":"password"}
              disabled={isPending}
              defaultValue={state?.formData?.password}
              error={!!state?.errors?.password}
              helperText={state?.errors?.password}
              sx={{ mb: 2 }}
              InputProps={{ 
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton size="small" onClick={() => setShowPasswd(!showPasswd)}>
                              {showPasswd ? <VisibilityOffIcon /> : <VisibilityIcon />  }
                            
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
            />
            <TextField
              name="confirmPassword"
              margin="dense"
              required
              fullWidth
              label="Repetir password"
              type= {(showConfirm) ? "text":"password"}
              disabled={isPending}
              defaultValue={state?.formData?.confirmPassword}
              error={!!state?.errors?.confirmPassword}
              helperText={state?.errors?.confirmPassword}
              InputProps={{ 
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton size="small" onClick={() => setShowConfirm(!showConfirm)}>
                            {showPasswd ? <VisibilityOffIcon /> : <VisibilityIcon />  }
                          
                        </IconButton>
                      </InputAdornment>
                    )
                }}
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
