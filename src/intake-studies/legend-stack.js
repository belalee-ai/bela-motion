import {clamp, mod, rest, springAt} from './motion.js';

const cues = [
  [0, [1,1,1]], [.7, [1,1,1]], [1.7, [1,0,1]], [2.8, [1,0,1]],
  [3.8, [0,0,1]], [4.8, [0,0,1]], [6.35, [1,1,1]], [8, [1,1,1]],
];

export function autoLegendWeights(time, reduced = false) {
  if (reduced) return [1,0,1];
  const local = mod(time, 8);
  const i = cues.findIndex(([at]) => at > local);
  const [start, from] = cues[i-1];
  const [end, to] = cues[i];
  const u = (local-start)/(end-start);
  const q = u*u*u*(10+u*(-15+6*u));
  return from.map((value,j) => value+(to[j]-value)*q);
}

export function legendWeight(command, frame, fps, period, speed, reduced = false) {
  if (reduced || mod(frame-command.frame,period)*speed/fps >= 1.5) return command.target;
  return clamp(springAt(command,frame,fps/speed,period).position);
}

export function settleLegend(command, frame, fps, period, speed) {
  if (command.from === command.target && command.velocity === 0) return command;
  if (mod(frame-command.frame,period)*speed/fps < 1.5) return command;
  return {...rest(command.target),frame};
}

// Values are grouped by period, with three stable series identities per row.
// Every segment shares an exact boundary with the next one, including in flight.
export function legendStacks(values, weights) {
  const groups = Array.from({length:values.length/3},(_,i) => values.slice(i*3,i*3+3));
  const maximum = Math.max(1,...groups.map(row => row.reduce((a,b) => a+b,0)));
  const rows = groups.map(row => {
    let total = 0;
    const segments = row.map((value,j) => {
      const start = total;
      total += value*clamp(weights[j]);
      return {series:j,value,start,end:total};
    });
    return {segments,total};
  });
  return {rows,maximum,total:rows.reduce((sum,row) => sum+row.total,0)};
}
