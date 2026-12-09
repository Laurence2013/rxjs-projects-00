/*
desc-00: Emitting only the first 2 values from an interval and logging them. Tag rxjs-combineall
goal:
line-code-added:
*/
const { interval, of } = require('rxjs');
const { take, map, combineAll } = require('rxjs/operators');

const source00$ = interval(1000).pipe(take(5));
const source01$ = of('Stream A', 'Stream B');

source$.subscribe(console.log);
