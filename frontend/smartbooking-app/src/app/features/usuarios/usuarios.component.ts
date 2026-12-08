import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsuarioAuth } from '../../core/services/auth.service';
import { UsuariosService } from '../../core/services/usuarios.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuarios.component.html',
})
export class UsuariosComponent implements OnInit {
  usuarios: UsuarioAuth[] = [];
  usuarioForm: FormGroup;
  mensaje = '';
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private usuariosService: UsuariosService
  ) {
    this.usuarioForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      first_name: [''],
      last_name: [''],
      rol: ['USER', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usuariosService.listarUsuarios().subscribe({
      next: (lista) => {
        this.usuarios = lista;
      },
      error: () => {
        this.errorMsg = 'No se pudieron cargar los usuarios.';
      },
    });
  }

  crearUsuario(): void {
    this.mensaje = '';
    this.errorMsg = '';
    if (this.usuarioForm.invalid) {
      this.usuarioForm.markAllAsTouched();
      return;
    }

    this.usuariosService.crearUsuario(this.usuarioForm.value).subscribe({
      next: () => {
        this.mensaje = 'Usuario creado correctamente.';
        this.usuarioForm.reset({ rol: 'USER' });
        this.cargarUsuarios();
      },
      error: () => {
        this.errorMsg = 'No se pudo crear el usuario. Verificá los datos.';
      },
    });
  }

  cambiarRol(usuario: UsuarioAuth, nuevoRol: string): void {
    if (nuevoRol !== 'ADMIN' && nuevoRol !== 'USER') return;
    this.usuariosService.actualizarUsuario(usuario.id, { rol: nuevoRol }).subscribe({
      next: () => {
        this.mensaje = `Rol de ${usuario.username} actualizado a ${nuevoRol}.`;
        this.cargarUsuarios();
      },
      error: () => {
        this.errorMsg = 'No se pudo actualizar el rol.';
      },
    });
  }
}