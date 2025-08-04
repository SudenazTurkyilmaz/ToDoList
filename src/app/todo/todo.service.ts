import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// Görev arayüzü (interface)
interface Task {
  id: number;
  title: string;
  isEditing: boolean; //Görevin düzenleme modunda olup olmadığını belirtir
  completed: boolean;
  editBackup?: string;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  tasks: Task[] = [
    { id: 1, title: 'Ders ', isEditing: false, completed: false },
    { id: 2, title: 'Spor ', isEditing: false, completed: false },
    { id: 3, title: 'Kitap oku', isEditing: false, completed: false },
  ];

  addTask(taskIdCounter: number, newTaskTitle: string) {
    this.tasks.push({
      id: taskIdCounter++,
      title: newTaskTitle.trim(),
      isEditing: false,
      completed: false,
    });
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    console.log('service : ', this.tasks);
  }
  editTask(task: Task) {
    task.isEditing = true;
    task.editBackup = task.title;
  }
  cancelEdit(task: Task) {
    task.title = task.editBackup ?? task.title; // yedek varsa geri yükle
    task.isEditing = false;
  }
  saveTask(task: any) {
    task.isEditing = false;
    delete task.editBackup;
  }
}
