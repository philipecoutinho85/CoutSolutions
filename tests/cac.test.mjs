import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculate, emptyInputs, parseValue, project, validateInputs } from '../src/tools/cac.ts';
const full = { ...emptyInputs, marketing:'6.000,00', sales:'4.000', customers:'20', visitors:'10000', leads:'400', opportunities:'100', revenue:'50000', margin:'60', adSpend:'3000', adRevenue:'18000' };
test('CAC, CPL, conversions, ROAS and contribution-based acquisition ROI', () => {
  const {valid, values} = validateInputs(full); assert.equal(valid,true);
  const r=calculate(values);
  assert.equal(r.cac,500); assert.equal(r.cpl,15); assert.equal(r.visitorLead,.04);
  assert.equal(r.leadCustomer,.05); assert.equal(r.opportunityCustomer,.2); assert.equal(r.leadsPerCustomer,20);
  assert.equal(r.roas,6); assert.equal(r.roi,2); assert.equal(r.total,10000);
  assert.deepEqual(project(values,50),{goal:50,investment:25000,leads:1000,opportunities:250,visitors:25000});
});
test('Brazilian currencies, decimal point, grouping and invalid input are unambiguous', () => {
  for(const [raw,expected] of [['R$ 1.234,56',1234.56],['1234.56',1234.56],['0,50',.5],['1.234',1234],['1.000.000.000.000,00',1e12],['',null]]) assert.equal(parseValue(raw,'money'),expected);
  for(const raw of ['1e8','Infinity','NaN','-2','abc','1,2,3','12.34,56','1,234.56','1.000.000.000.001','12abc','1.2345']) assert.ok(Number.isNaN(parseValue(raw,'money')),raw);
  assert.ok(Number.isNaN(parseValue('3,5','count'))); assert.ok(Number.isNaN(parseValue('101','percent')));
});
test('required blanks differ from zero; zero clients never become zero CAC',()=>{
  assert.equal(validateInputs(emptyInputs).valid,false);
  const checked=validateInputs({...emptyInputs,marketing:'0',sales:'0',customers:'0'});
  assert.equal(checked.valid,true); const r=calculate(checked.values);
  assert.equal(r.cac,null);assert.equal(r.roas,null);assert.equal(r.roi,null);assert.equal(project(checked.values,10),null);
});
test('missing optional values never fabricate rates or projections',()=>{
  const {values}=validateInputs({...emptyInputs,marketing:'100',sales:'0',customers:'2'});
  const r=calculate(values); assert.equal(r.cac,50);assert.equal(r.cpl,null);assert.equal(r.leadsPerCustomer,null);
  assert.deepEqual(project(values,3),{goal:3,investment:150,leads:null,opportunities:null,visitors:null});
});
test('zero customers still allow CPL and visitor conversion',()=>{
  const r=calculate(validateInputs({...full,customers:'0'}).values);
  assert.equal(r.cac,null);assert.equal(r.cpl,15);assert.equal(r.leadCustomer,0);
});
test('inconsistent funnel warns and blocks misleading projection; ad spend is a subset',()=>{
  assert.equal(validateInputs({...full,adSpend:'7000'}).valid,false);
  const {values}=validateInputs({...full,leads:'10'});const r=calculate(values);
  assert.equal(r.coherentFunnel,false);assert.ok(r.warnings.length);assert.equal(project(values,100),null);
});
test('ticket estimates revenue only when revenue absent, including explicit zero',()=>{
  let r=calculate(validateInputs({...full,revenue:'',ticket:'1000'}).values);
  assert.equal(r.revenue,20000);assert.equal(r.revenueEstimated,true);assert.equal(r.roi,.2);
  r=calculate(validateInputs({...full,revenue:'0',ticket:'1000',margin:'0'}).values);
  assert.equal(r.revenue,0);assert.equal(r.revenueEstimated,false);assert.equal(r.roi,-1);
});
test('large accepted values stay finite; counts round up and goals validate',()=>{
  const {values}=validateInputs({...emptyInputs,marketing:'1000000000000',sales:'1000000000000',customers:'3',leads:'10'});
  assert.equal(project(values,2).leads,7);
  assert.ok(Number.isFinite(project(values,1e9).investment));
  for(const goal of [0,-1,1.5,NaN,Infinity,1e9+1]) assert.equal(project(values,goal),null);
});
