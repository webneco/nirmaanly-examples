// Install the Node SDK from https://www.nirmaanly.com/developers
// Set NIRMAANLY_API_KEY in your server environment.
import Nirmaanly from '@nirmaanly/sdk';
import {writeFile} from 'node:fs/promises';
const api = new Nirmaanly({apiKey:process.env.NIRMAANLY_API_KEY});
const input = {prompt:'Build a bakery menu for Bhopal',language:'en'};
console.log(await api.estimate(input));
// Paid opt-in. Supply a unique operation ID, reusing it only for retries.
if(process.env.NIRMAANLY_BUILD_ID){
 const {job_id}=await api.projects.generate(input,process.env.NIRMAANLY_BUILD_ID);
 console.log({job_id});
 for(let i=0;i<65;i++){
  await new Promise(r=>setTimeout(r,5000));
  const job=await api.jobs.get(job_id);
  if(job.status==='failed')throw Error('Generation failed');
  if(job.status==='succeeded'){
   await writeFile(job_id+'.zip',await api.projects.export(job.project_id),{flag:'wx'});
   break;
  }
  if(i===64)throw Error('Check the saved job ID before retrying');
 }
}
