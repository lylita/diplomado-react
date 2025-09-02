import { Box } from "@mui/material"
import { UsersEditDialog,UsersDialog, UsersFilter, UsersHeader, UsersTabla, type UsersActionState } from "../../components"
import { useEffect, useState } from "react"
import type { UsersFilterStatusType, UsersType } from "../../components/users/type"
import type { GridPaginationModel, GridSortModel } from "@mui/x-data-grid"
import { useAlert, useAxios } from "../../hooks"
import { errorHelper, hanleZodError } from "../../helpers"
import { schemaUser } from "../../models"
import { schemaEditUser } from "../../models"
import type { UserEditActionState } from "../../components/users/UsersEditDialog"

export const UsersPage = () => {
  const { showAlert} = useAlert();
  const axios = useAxios();

  const [filterStatus, setFilterStatus] = useState<UsersFilterStatusType>('all')
  const [search, setSearch] = useState('');
  const [manyUsers, setManyUsers] = useState<UsersType[]>([])
   const [total, setTotal] = useState(0);
   const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
      page:1, 
      pageSize:10
    }); 
    const [sortModel, setSortModel] = useState<GridSortModel>([])
    const [openDialog, setOpenDialog] = useState(false);
    const [users, setUsers] = useState <UsersType | null>(null)
    
    
    useEffect(() => {
      ListUsersApi();
      
    }, [search, filterStatus, paginationModel, sortModel]);
    
    const ListUsersApi = async() => {
      try{
        const orderBy = sortModel[0]?.field;
        const orderDir = sortModel[0]?.sort;
        const response = await axios.get('/users', {
          params:{
            page : paginationModel.page+1,
            limit : paginationModel.pageSize,
            orderBy,
            orderDir,
            status: filterStatus === 'all' ? undefined : filterStatus,
            search: search , 

          }
        });
        setManyUsers(response.data.data);
        setTotal(response.data.total);
      }
      catch(error){
        showAlert(errorHelper(error),'error');
      }
    }
  //dialogs
const handlerCloseDialog = () => {
  setOpenDialog(false);
  setUsers (null);
}
const handleOpenCreateDialog = () => {
  setOpenDialog(true);
  setUsers(null);

}
const handleOpenEditDialog = (users: UsersType) => {
  setOpenDialog(true);
  setUsers(users);
}

//handleres

const handleEdit = async( _: UserEditActionState | undefined, formData: FormData) => {
  const rawData ={
    username: formData.get('username') as string,
  }
  try{
      
      schemaEditUser.parse(rawData);
      if(users?.id){
        await axios.put(`/users/${users.id}`, rawData);
        showAlert('Usuario modificado ','success');
      }
      ListUsersApi();
      handlerCloseDialog();
      
  }
  catch(error){
    const err = hanleZodError<UsersType>(error, rawData);
    showAlert(err.message,'error');
    return err;
  }
}

const handleCreate = async( _: UsersActionState | undefined, formData: FormData) => {
  const rawData ={
    username: formData.get('username') as string,
    password: formData.get('password') as string,
    confirmPassword: formData.get('confirmPassword') as string,
  }
  try{
      
      schemaUser.parse(rawData);
      if(users?.id){
        await axios.put(`/users/${users.id}`, rawData);
        showAlert('Usuario modificado ','success');
      }else {
        await axios.post('/users', rawData);
        showAlert('Usuario creado ','success');
      }
      ListUsersApi();
      handlerCloseDialog();
      
  }
  catch(error){
    const err = hanleZodError<UsersType>(error, rawData);
    showAlert(err.message,'error');
    return err;
  }
}
const handleDelete = async(id: number) => {
  try{
    const confirmed =  window.confirm('¿Estás seguro de que deseas eliminar este usuario?');
    if(!confirmed) return;
    await axios.delete(`/users/${id}`);
    showAlert('Usuario eliminado','success');
    ListUsersApi();
  }
  catch(error){
    showAlert(errorHelper(error),'error');
  }
}

const handleStatus = async(id: number, status: string) => {
  try{
    const confirmed =  window.confirm('¿Estás seguro de que cambiar de estado?');
    if(!confirmed) return;
    const value= (status=='active')?'inactive':'active';
    await axios.patch(`/users/${id}`,{status:value});
    showAlert('Usuario modificado','success');
    ListUsersApi();
  }catch(error){
     showAlert(errorHelper(error),'error');
  }
}

//---------------    
return(
  <Box sx={{ width: '100%' }}>
    {/* Header con titulo y boton agregar */}
    <UsersHeader handleOpenCreateDialog ={handleOpenCreateDialog} /> 
    {/* Barra de herramientas con filtros y busquedas */}
    <UsersFilter 
        filterStatus = {filterStatus} 
        setFilterStatus ={setFilterStatus} 
        setSearch ={setSearch}
        >
    </UsersFilter> 
    {/* Tabla */}
    <UsersTabla 
      users ={manyUsers} 
      rowCount={total} 
      setPaginationModel={setPaginationModel} 
      paginationModel={paginationModel} 
      setSortModel={setSortModel}
      sortModel={sortModel}
      handleDelete={handleDelete}
      handleStatus={handleStatus }
      handleOpenEditDialog={handleOpenEditDialog}
       
      />

    

    {/* Dialog */}
    <UsersDialog open={openDialog} 
      users = {users} 
      onClose = {handlerCloseDialog}
      handleCreateEdit = {handleCreate}
      />
      <UsersEditDialog 
      open={openDialog} 
      users = {users} 
      onClose = {handlerCloseDialog}
      handleCreateEdit = { handleEdit }
     />
      
  </Box>
)

}


