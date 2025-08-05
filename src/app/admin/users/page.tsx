
"use client";

import React, { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Users,
  Search,
  List,
  UserPlus,
  X,
  Edit,
  Trash2,
} from 'lucide-react';
import { users } from '@/data/users';
import RoleBadge from '@/components/admin/role-badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import UserNewModal from '@/components/admin/user-new-modal';
import UserEditModal from '@/components/admin/user-edit-modal';
import UserDeleteAlert from '@/components/admin/user-delete-alert';

const AdminUsersPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');

    const filteredUsers = useMemo(() => {
        return users.filter(user => {
            const searchMatch = searchTerm === '' ||
                                user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                user.dni.includes(searchTerm);
            const roleMatch = roleFilter === 'all' || user.role === roleFilter;
            return searchMatch && roleMatch;
        });
    }, [searchTerm, roleFilter]);

    const handleClearFilters = () => {
        setSearchTerm('');
        setRoleFilter('all');
    }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <Users className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>
        </div>
        <UserNewModal>
            <Button>
                <UserPlus className="mr-2 h-4 w-4" />
                Nuevo Usuario
            </Button>
        </UserNewModal>
      </div>

      {/* Filter and Search Section */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-grow w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
                placeholder="Buscar por nombre o DNI..." 
                className="pl-10" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Todos los roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los roles</SelectItem>
              <SelectItem value="Administrador">Administrador</SelectItem>
              <SelectItem value="Secretaria">Secretaria</SelectItem>
              <SelectItem value="Odontólogo">Odontólogo</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleClearFilters}>
            <X className="mr-2 h-4 w-4" />
            Limpiar
          </Button>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader className="bg-primary py-3">
          <CardTitle className="text-lg text-primary-foreground flex items-center gap-2">
            <List className="h-5 w-5" />
            Lista de Usuarios ({filteredUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nombre Completo</TableHead>
                <TableHead>DNI</TableHead>
                <TableHead>Correo</TableHead>
                <TableHead>Teléfono</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Fecha Nacimiento</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user, index) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={user.avatarUrl} alt={user.fullName} />
                        <AvatarFallback>{user.fullName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-foreground">{user.fullName}</p>
                        <p className="text-xs text-muted-foreground">{user.address}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.dni}</TableCell>
                  <TableCell className="text-primary hover:underline cursor-pointer">{user.email}</TableCell>
                  <TableCell className="text-muted-foreground">{user.phone}</TableCell>
                  <TableCell>
                    <RoleBadge role={user.role} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.birthDate}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <UserEditModal user={user}>
                        <Button variant="outline" size="icon" className="h-8 w-8 text-blue-600 border-blue-600 hover:bg-blue-100 hover:text-blue-700">
                           <Edit className="h-4 w-4" />
                        </Button>
                    </UserEditModal>
                    <UserDeleteAlert userId={user.id}>
                        <Button variant="outline" size="icon" className="h-8 w-8 text-red-600 border-red-600 hover:bg-red-100 hover:text-red-700">
                           <Trash2 className="h-4 w-4" />
                        </Button>
                    </UserDeleteAlert>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminUsersPage;
