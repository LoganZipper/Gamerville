import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.scss'
})
export class Modal {
  @Input() isOpen: boolean = false;
  @Input() content: string = "Test";
  @Output() click = new EventEmitter<void>();

  close() {
    this.isOpen = false;
  }
}
