import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../../material.module';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-menu-vecino',
  imports: [CommonModule, MaterialModule, ReactiveFormsModule],
  templateUrl: './menuVecino.component.html',
  styleUrls: ['./style.scss']
})
export class MenuVecinoComponent {
  constructor(private router: Router) {}

  goToComentarios() {
    this.router.navigate(['/comentarios']);
  }
}