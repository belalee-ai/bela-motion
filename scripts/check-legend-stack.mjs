import assert from 'node:assert/strict';
import {demoById,demoDefaults,demoFrames} from '../src/demos/catalog.js';
import {dataValues,validateValues} from '../src/demos/data-motion.js';
import {autoLegendWeights,legendStacks,legendWeight,settleLegend} from '../src/intake-studies/legend-stack.js';
import {rest,retarget,springAt} from '../src/intake-studies/motion.js';

const defaults = demoDefaults('demo-legend-stack');
assert.equal(demoById(defaults.demo).code,'297');
assert.equal(demoById(defaults.demo).trigger,'点击');
assert.deepEqual(defaults.images,[]);
assert.equal(validateValues('legend-stack',[0,0,0]),'');
for(const values of [[1,2],[1,2,3,4],[-1,2,3],Array(21).fill(1)]) assert(validateValues('legend-stack',values));
const values=dataValues(defaults);
const all=legendStacks(values,[1,1,1]),filtered=legendStacks(values,[1,0,1]);
assert.equal(all.total,422);
assert.equal(filtered.total,223);
assert.equal(all.maximum,126);
assert.equal(filtered.maximum,126,'filtering preserves the scale, not just a full-height replacement');
assert.equal(filtered.rows[0].segments[2].start,24,'the retained series fills the removed segment');
assert.equal(filtered.rows[0].segments[1].start,filtered.rows[0].segments[1].end);
assert.equal(legendStacks(values,[0,0,0]).total,0);
assert.equal(legendStacks([0,0,0],[1,1,1]).maximum,1);

for(const fps of [25,30,60]) for(const speed of [.5,1,2]) {
  const period=demoFrames({...defaults,speed},fps);
  const samples=Array.from({length:period},(_,frame)=>autoLegendWeights(frame/fps*speed));
  assert.deepEqual(samples[0],samples.at(-1));
  assert(samples.some(w=>w[0]===0&&w[1]===0&&w[2]===1));
  assert(samples.some(w=>w[0]===1&&w[1]===0&&w[2]===1));
  for(const weights of samples){
    assert(weights.every(w=>w>=0&&w<=1));
    const state=legendStacks(values,weights);
    for(const row of state.rows){
      assert(row.segments[0].start===0);
      assert.equal(row.segments[1].start,row.segments[0].end);
      assert.equal(row.segments[2].start,row.segments[1].end);
      assert.equal(row.total,row.segments[2].end);
    }
  }
  let command=retarget(rest(1),0,period-3,fps/speed,period);
  const frame=2;
  const before=springAt(command,frame,fps/speed,period);
  command=retarget(command,1,frame,fps/speed,period);
  const after=springAt(command,frame,fps/speed,period);
  assert(Math.abs(before.position-after.position)<1e-9);
  assert(Math.abs(before.velocity-after.velocity)<1e-9,'rapid reversal must retain velocity');
  const settledAt=(frame+Math.ceil(1.7*fps/speed))%period;
  command=settleLegend(command,settledAt,fps,period,speed);
  assert.equal(legendWeight(command,settledAt,fps,period,speed),1);
  assert.equal(legendWeight(command,(settledAt+period-1)%period,fps,period,speed),1);
}
assert.deepEqual(autoLegendWeights(0,true),autoLegendWeights(7,true));
assert.equal(legendWeight(retarget(rest(1),0,0,60,480,true),0,60,480,1,true),0);
console.log('PASS 297: exact stack boundaries and totals, fixed zero scale, empty/zero data, three distinct filter states, frame/speed seams, reduced motion and continuous live reversals across wrap.');
