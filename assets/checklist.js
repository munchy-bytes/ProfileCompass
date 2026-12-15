// Checkboxes use the existing numeric version-1 storage format.
// Completed=2, unchecked=0. Legacy partial and excluded states are preserved until a student edits them.
export function syncCheck(el,value){
  el.checked=value===2;
  el.indeterminate=value===1;
  const task=el.closest('.task');if(!task)return;
  task.dataset.status=value??'unanswered';
  const labelId=el.getAttribute('aria-labelledby'),heading=labelId&&document.getElementById(labelId);
  if(heading&&!heading.querySelector('label')){
    const label=document.createElement('label');label.htmlFor=el.id;
    label.append(...heading.childNodes);heading.append(label);
  }
  let note=task.querySelector('.legacy-task-note');const message=value===1?'Previously marked in progress. Tick when complete.':value===3?'Previously marked not applicable; excluded from progress.':'';
  if(message){
    if(!note){note=document.createElement('small');note.className='legacy-task-note';note.id=el.id+'-legacy';task.querySelector('div')?.append(note)}
    note.textContent=message;el.setAttribute('aria-describedby',note.id);
  }else{note?.remove();el.removeAttribute('aria-describedby')}
}
export function syncChecklist(view,state){view.querySelectorAll('input.checklist-check').forEach(el=>{const value=el.dataset.graduation?state.workspace.graduation[el.dataset.graduation]:state.answers[el.dataset.task||el.dataset.advanced];syncCheck(el,value)})}
export function updateCheck(el,answers,id){answers[id]=el.checked?2:0;syncCheck(el,answers[id]);}
