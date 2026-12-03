import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '10s',
  thresholds: {
    checks: ['rate==1.0'],
    http_req_failed: ['rate==0.0'],
    http_req_duration: ['p(95)<1500'],
  },
};

export default function () {
  const res = http.get('https://ghggtygt4-boop.github.io/000/taxi.html');

  check(res, {
    'статус ответа 200 OK': (r) => r.status === 200,
    'тип контента text/html': (r) =>
      (r.headers['Content-Type'] || r.headers['content-type'] || '').includes('text/html'),
    'есть заголовок Калькулятор стоимости поездки на такси': (r) =>
      r.body.includes('Калькулятор стоимости поездки на такси'),
    'есть поле ввода distance': (r) =>
      r.body.includes('id="distance"'),
    'есть кнопка Рассчитать стоимость поездки': (r) =>
      r.body.includes('Рассчитать стоимость поездки'),
  });

  sleep(1);
}
