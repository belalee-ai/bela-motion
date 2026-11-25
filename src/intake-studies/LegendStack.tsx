import React, {useEffect, useState} from 'react';
import type {DemoProps} from '../DemoMotion';
import {demoFrames} from '../demos/catalog.js';
import {dataLabels, dataValues, numberText} from '../demos/data-motion.js';
import {clamp, rest, retarget} from './motion.js';
import {autoLegendWeights, legendStacks, legendWeight, settleLegend} from './legend-stack.js';

export const LegendStack: React.FC<{p:DemoProps;frame:number;fps:number}> = ({p,frame,fps}) => {
  const live = Boolean(p.native);
  const reduced = Boolean(p.reducedMotion || p.native?.reducedMotion);
  const speed = clamp(p.speed ?? 1,.5,2);
  const period = demoFrames(p,fps);
  const [commands,setCommands] = useState(() => [rest(1),rest(1),rest(1)]);
  useEffect(() => {
    setCommands(previous => previous.map(command => rest(command.target)));
  },[speed,reduced]);
  useEffect(() => {
    if (live) setCommands(previous => {
      const next = previous.map(command => settleLegend(command,frame,fps,period,speed));
      return next.every((command,i) => command === previous[i]) ? previous : next;
    });
  },[frame,fps,period,speed,live]);
  const weights: number[] = live ? commands.map(command => legendWeight(command,frame,fps,period,speed,reduced))
    : autoLegendWeights(frame/fps*speed,reduced);
  const values = dataValues(p);
  const labels = dataLabels(p,3);
  const chart = legendStacks(values,weights);
  const colors = [p.accent ?? '#19716b','#c4874e','#65788f'];
  const left = 106, right = 710, bottom = 352, height = 205;
  const step = (right-left)/chart.rows.length;
  const barWidth = Math.min(68,step*.58);
  const y = (v:number) => bottom-v/chart.maximum*height;
  const toggle = (index:number) => {
    p.native?.onSelect(index);
    setCommands(previous => previous.map((command,i) => i === index
      ? retarget(command,1-command.target,frame,fps/speed,period,reduced) : command));
  };
  const reset = () => {
    p.native?.onSelect(0);
    setCommands(previous => previous.map(command => retarget(command,1,frame,fps/speed,period,reduced)));
  };
  const empty = weights.every(weight => weight < .00001);

  return <div data-legend-stack="" data-series-weights={weights.map(v => v.toFixed(4)).join(',')}
    data-series-total={chart.total.toFixed(4)} style={{position:'absolute',inset:0,fontFamily:'Arial,sans-serif'}}>
    <div style={{position:'absolute',inset:'36px 38px',background:'#fffdfa',borderRadius:18}}/>
    <div style={{position:'absolute',top:62,left:84,width:380,fontSize:28,fontWeight:600,
      letterSpacing:-.6,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',color:'#273f3b'}}>
      {p.title || 'Traffic by channel'}
    </div>
    <div aria-hidden="true" style={{position:'absolute',left:500,top:58,width:154,textAlign:'right',color:'#273f3b'}}>
      <span style={{fontSize:14,color:'#6d7773',marginRight:12}}>Total</span>
      <span style={{fontSize:30,fontVariantNumeric:'tabular-nums'}}>{numberText(chart.total)}</span>
    </div>
    <svg width="800" height="500" aria-hidden="true" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
      {[0,.5,1].map(t => <g key={t}>
        <path d={'M'+left+' '+y(t*chart.maximum)+'H'+right} stroke={t?'#e9e8e1':'#c5cdc6'}/>
        <text x={left-12} y={y(t*chart.maximum)+5} textAnchor="end" fontSize="15" fill="#6d7773">
          {numberText(t*chart.maximum)}
        </text>
      </g>)}
      {chart.rows.map((row,i) => {
        const x = left+step*(i+.5);
        return <g key={i} data-stack-group={i}>
          {row.segments.map((segment:{series:number;value:number;start:number;end:number}) => <rect key={segment.series} data-stack-series={segment.series}
            x={x-barWidth/2} y={y(segment.end)} width={barWidth}
            height={Math.max(0,(segment.end-segment.start)/chart.maximum*height)} fill={colors[segment.series]}/>)}
          <text x={x} y={y(row.total)-12} textAnchor="middle" fontSize="18" fill="#374a44"
            style={{fontVariantNumeric:'tabular-nums'}}>{numberText(row.total)}</text>
          <text x={x} y="380" textAnchor="middle" fontSize="17" fill="#6d7773">{'W'+String(i+1).padStart(2,'0')}</text>
        </g>;
      })}
      {empty && <text x="408" y="234" textAnchor="middle" fontSize="20" fill="#6d7773">Select a channel below</text>}
    </svg>
    <div role="group" aria-label={live?'筛选图表系列，Escape 恢复全部':undefined}
      onKeyDown={event => {if (live && event.key === 'Escape') {event.preventDefault();event.stopPropagation();reset();}}}
      style={{position:'absolute',left:88,top:405,display:'flex',gap:12}}>
      {labels.map((label,i) => {
        const active = live ? commands[i].target === 1 : weights[i] > .5;
        const style:React.CSSProperties = {width:200,height:46,padding:'0 16px',boxSizing:'border-box',
          display:'flex',alignItems:'center',gap:11,borderRadius:10,border:'1px solid '+(active?'#d4dcd5':'#e8e9e4'),
          background:active?'#f0f3ed':'#fffdfa',color:active?'#273f3b':'#888f89',fontSize:18,fontFamily:'inherit',
          textDecoration:active?'none':'line-through',textAlign:'left'};
        const content = <><span aria-hidden="true" style={{flexShrink:0,width:12,height:12,borderRadius:3,
          background:active?colors[i]:'#c9cec7'}}/><span style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{label}</span></>;
        return live ? <button key={i} type="button" data-legend-series={i} aria-label={'显示 '+label}
          aria-pressed={active} onClick={event => {event.stopPropagation();toggle(i);}}
          style={{...style,cursor:'pointer',outlineOffset:3}}>{content}</button>
          : <div key={i} data-legend-series={i} style={style}>{content}</div>;
      })}
    </div>
    {live && <span role="status" aria-live="polite" style={{position:'absolute',width:1,height:1,overflow:'hidden',clipPath:'inset(50%)'}}>
      {commands.filter(command => command.target === 1).length+' 个系列显示'}
    </span>}
  </div>;
};
