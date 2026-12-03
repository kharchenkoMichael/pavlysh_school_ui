import { Component } from '@angular/core';

// Сторінка про SchoolBot — авторську розробку вчителя інформатики Михайла
// Харченка (розширення Chrome для перевірки робіт у Classroom + сайт-помічник
// для учнів). Лежить на шкільному сайті, бо сам сервер SchoolBot працює на
// комп'ютері автора і без світла недоступний. Знімки — з тестового курсу,
// імена колег в адмін-панелі приховано.
@Component({
  selector: 'app-schoolbot',
  standalone: true,
  imports: [],
  templateUrl: './schoolbot.component.html',
  styleUrl: './schoolbot.component.scss'
})
export class SchoolbotComponent {}
