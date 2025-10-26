// Storage key
    const STORAGE_KEY = 'tarefas:v1';

    // DOM
    const tasksList = document.getElementById('tasksList');
    const btnNew = document.getElementById('btnNew');
    const modal = document.getElementById('modal');
    const taskForm = document.getElementById('taskForm');
    const taskIdField = document.getElementById('taskId');
    const titleField = document.getElementById('title');
    const descField = document.getElementById('description');
    const prioField = document.getElementById('priority');
    const completedField = document.getElementById('completed');
    const cancelBtn = document.getElementById('cancelBtn');
    const searchInput = document.getElementById('searchInput');
    const filterStatus = document.getElementById('filterStatus');
    const sortBy = document.getElementById('sortBy');

    // App state
    let tarefas = [];

    // Utils
    const uid = ()=> Math.random().toString(36).slice(2,9);

    function load() {
      try{
        tarefas = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      }catch(e){ tarefas = []; }
    }

    function save() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
    }

    function openModal(edit=false){
      modal.classList.add('show');
      document.body.style.overflow = 'hidden';
      if(!edit){ taskForm.reset(); taskIdField.value = '' }
      titleField.focus();
    }
    function closeModal(){
      modal.classList.remove('show');
      document.body.style.overflow = '';
    }

    function render() {
      const q = (searchInput.value||'').toLowerCase().trim();
      let list = tarefas.slice();

      // filter
      const status = filterStatus.value;
      if(status==='active') list = list.filter(t=>!t.completed)
      if(status==='completed') list = list.filter(t=>t.completed)

      // search
      if(q) list = list.filter(t=> (t.title||'').toLowerCase().includes(q) || (t.description||'').toLowerCase().includes(q) )

      // sort
      if(sortBy.value==='prio_desc'){
        const order = {high:3,medium:2,low:1};
        list.sort((a,b)=>order[b.priority]-order[a.priority]);
      } else if(sortBy.value==='prio_asc'){
        const order = {high:3,medium:2,low:1};
        list.sort((a,b)=>order[a.priority]-order[b.priority]);
      } else {
        list.sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt));
      }

      tasksList.innerHTML = '';
      if(list.length===0){ tasksList.innerHTML = '<div class="task"><div class="left"><p class="meta">Nenhuma tarefa encontrada.</p></div></div>'; return }

      list.forEach(t=>{
        const div = document.createElement('div'); div.className='task'+(t.completed? ' completed':'');
        const left = document.createElement('div'); left.className='left';
        const title = document.createElement('h3'); title.className='title'; title.textContent = t.title;
        const meta = document.createElement('p'); meta.className='meta';
        const prioCls = t.priority==='high'? 'prio-high': t.priority==='medium'? 'prio-med':'prio-low';
        meta.innerHTML = `<span class="badge ${prioCls}">${t.priority.toUpperCase()}</span> ${t.description? (t.description.slice(0,120)):''} <br><small class='meta'>Criado: ${new Date(t.createdAt).toLocaleString()}</small>`;
        left.appendChild(title); left.appendChild(meta);

        const actions = document.createElement('div'); actions.className='actions';
        const btnToggle = document.createElement('button'); btnToggle.className='small'; btnToggle.textContent = t.completed? 'Reabrir':'Concluir';
        btnToggle.addEventListener('click', ()=>{ toggleCompleted(t.id) });

        const btnEdit = document.createElement('button'); btnEdit.className='small'; btnEdit.textContent='Editar';
        btnEdit.addEventListener('click', ()=>{ openEdit(t.id) });

        const btnDelete = document.createElement('button'); btnDelete.className='small'; btnDelete.textContent='Deletar';
        btnDelete.addEventListener('click', ()=>{ if(confirm('Deletar esta tarefa?')) deleteTask(t.id) });

        actions.appendChild(btnToggle); actions.appendChild(btnEdit); actions.appendChild(btnDelete);

        div.appendChild(left); div.appendChild(actions);
        tasksList.appendChild(div);
      })
    }

    // CRUD
    function addTask(data){
      const task = {
        id: uid(),
        title: data.title,
        description: data.description||'',
        priority: data.priority||'medium',
        completed: !!data.completed,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      tarefas.unshift(task);
      save(); render();
      sendToServer(task,'create');
    }

    function updateTask(id, updates){
      const idx = tarefas.findIndex(t=>t.id===id); if(idx===-1) return;
      tarefas[idx] = {...tarefas[idx], ...updates, updatedAt: new Date().toISOString() };
      save(); render();
      sendToServer(tarefas[idx],'update');
    }

    function deleteTask(id){
      tarefas = tarefas.filter(t=>t.id!==id);
      save(); render();
      // optional: notify backend
      sendDeleteToServer(id);
    }

    function toggleCompleted(id){
      const t = tarefas.find(x=>x.id===id); if(!t) return;
      updateTask(id,{completed: !t.completed});
    }

    function openEdit(id){
      const t = tarefas.find(x=>x.id===id); if(!t) return;
      taskIdField.value = t.id;
      titleField.value = t.title;
      descField.value = t.description;
      prioField.value = t.priority;
      completedField.checked = !!t.completed;
      openModal(true);
    }

    // Networking: send POST to given route on create/update
    const API_URL = 'http://localhost:3000/tarefas';

    async function sendToServer(task, action='create'){
      // We use mode: 'cors' and common headers. NOTE: server must allow CORS (Access-Control-Allow-Origin)!
      try{
        const payload = { action, task };
        const res = await fetch(API_URL, {
          method: 'POST',
          mode: 'cors',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-Requested-With': 'XMLHttpRequest'
            // Do NOT set Access-Control-Allow-Origin from client — it's a response header from server.
          },
          body: JSON.stringify(payload)
        });
        if(!res.ok){
          console.warn('Erro ao enviar ao servidor:', res.status);
        } else {
          // optional: read response
          // const data = await res.json();
          console.log('Servidor respondeu OK');
        }
      }catch(err){
        console.warn('Falha ao conectar ao servidor:', err.message);
      }
    }

    async function sendDeleteToServer(id){
      try{
        const res = await fetch(API_URL, {
          method: 'POST',
          mode: 'cors',
          headers:{'Content-Type':'application/json','Accept':'application/json','X-Requested-With':'XMLHttpRequest'},
          body: JSON.stringify({ action:'delete', id })
        });
        if(!res.ok) console.warn('Erro delete servidor',res.status);
      }catch(e){ console.warn('Erro delete', e.message) }
    }

    // Events
    btnNew.addEventListener('click', ()=> openModal(false));
    cancelBtn.addEventListener('click', ()=> closeModal());
    modal.addEventListener('click', (e)=>{ if(e.target===modal) closeModal() });

    taskForm.addEventListener('submit',(e)=>{
      e.preventDefault();
      const payload = { title: titleField.value.trim(), description: descField.value.trim(), priority: prioField.value, completed: completedField.checked };
      const id = taskIdField.value;
      if(!payload.title){ alert('Título é obrigatório'); return }
      if(id){ updateTask(id, payload) } else { addTask(payload) }
      closeModal();
    });

    searchInput.addEventListener('input', render);
    filterStatus.addEventListener('change', render);
    sortBy.addEventListener('change', render);

    // init
    load(); render();

    // expose for debugging (optional)
    window.__tarefas = { get: ()=>tarefas, save, load };