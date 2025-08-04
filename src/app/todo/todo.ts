import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; //(ngIf, ngFor gibi yapılar) için gerekli modül.
import { FormsModule } from '@angular/forms'; //ngModel için gerekiyor. Yani kullanıcıdan veri almak, input bağlamak için kullanılır.
import { TodoService } from './todo.service';

// Görev arayüzü (interface)
interface Task {
  id: number;
  title: string;
  isEditing: boolean; //Görevin düzenleme modunda olup olmadığını belirtir
  completed: boolean;
  editBackup?: string;
}

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.scss'],
})
export class Todo {
  tasks: Task[] = [];
  constructor(private todoService: TodoService) {
    this.tasks = this.todoService.tasks;
  }

  newTaskTitle: string = ''; //yeni görev adı yazılan input
  taskIdCounter: number = 4;

  addTask() {
    if (this.newTaskTitle.trim() !== '') {
      this.taskIdCounter = ++this.taskIdCounter;
      this.todoService.addTask(this.taskIdCounter, this.newTaskTitle);
      this.newTaskTitle = ''; // sıfırlanır
    }
  }

  deleteTask(id: number) {
    this.todoService.deleteTask(id);
    console.log('component : ', this.tasks);
    this.tasks = this.todoService.tasks;
  }

  editTask(task: Task) {
    this.todoService.editTask(task);
  }

  saveTask(task: Task) {
    if (task.title.trim() === '') {
      this.todoService.deleteTask(task.id);
    } else {
      task.isEditing = false;
      task.editBackup = undefined; // yedeği temizle
    }
    this.tasks = this.todoService.tasks;
  }

  cancelEdit(task: Task) {
    this.todoService.cancelEdit(task);
    this.tasks = this.todoService.tasks;
  }
  onCancelMouseDown(event: MouseEvent, task: Task) {
    event.preventDefault(); // inputun blur olmasını engeller
  }
}
