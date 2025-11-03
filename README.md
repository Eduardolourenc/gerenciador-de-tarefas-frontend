CODE REVIEW - Frontend 

Resumo 
Interface web completa para gerenciar tarefas com modal de edição, filtros, ordenação, busca em tempo real e persistência local via localStorage. 

Avaliação 

Funcionalidade (2 pts) 

O código funciona conforme o esperado 
Todas as funcionalidades principais foram implementadas 
Não há erros ou travamentos 

Comentário: 
Todas funcionalidades implementadas: 

CRUD completo (criar, editar, deletar, concluir) 

Modal para nova tarefa/edição 

Filtros por status (todas/ativas/concluídas) 

Ordenação (data, prioridade alta/baixa) 

Busca em tempo real 

Persistência com localStorage 

Sincronização com backend 

Único detalhe: Nome do arquivo com erro de digitação (scripst.js) 
Pontuação: 2/2 

Nomenclatura e Legibilidade (2 pts) 

Variáveis e funções com nomes claros e descritivos 
Código legível e bem indentado 
Comentários úteis e padronização visual 

Comentário: 
Código muito bem organizado: 

Funções descritivas: addTask, updateTask, deleteTask, toggleCompleted, openModal, closeModal 

Constantes claras: STORAGE_KEY, API_URL 

Comentários separando seções (DOM, Utils, CRUD, Events) 

Boa indentação 

Pontuação: 2/2 

Separação de Responsabilidades (2 pts) 

Código modularizado e bem organizado 
Segue padrão de arquitetura (camadas, MVC, etc.) 
Evita duplicação de código 

Comentário: 
Bem estruturado em seções: 

Elementos do DOM declarados no topo 

Funções de utilidade (uid, load, save) 

Funções de UI (openModal, closeModal, render) 

Funções de CRUD separadas 

Networking isolado 

Event listeners no final 

Pontuação: 2/2 

Validações (1 pt) 

Entradas e campos validados corretamente 
Regras de negócio bem aplicadas 

Comentário: 
Validações implementadas: 

Campo título obrigatório (required + alert) 

Trim nos campos antes de salvar 

Verificação de título vazio 

Validação antes de editar/deletar (verifica se tarefa existe) 

Pontuação: 1/1 

Tratamento de Erros e Exceções (1 pt) 

Uso adequado de try/catch 
Mensagens de erro claras e seguras 

Comentário: 
Tratamento presente: 

Try/catch no load do localStorage 

Try/catch nas requisições fetch 

Logs no console para debug 

Fallback se localStorage falhar 

Pontuação: 1/1 

Usabilidade e Interface (1 pt) 

Interface intuitiva e responsiva 
Feedback visual claro ao usuário 

Comentário: 
Excelente experiência de uso: 

Modal bem implementado 

Badges coloridos de prioridade 

Legenda explicativa 

Botões intuitivos (Concluir/Reabrir, Editar, Deletar) 

Confirmação antes de deletar 

Busca em tempo real 

Filtros e ordenação acessíveis 

Fecha modal ao clicar fora 

Focus automático no campo título 

Pontuação: 1/1 

Integração (1 pt) 

Comunicação consistente entre front e back 
Endpoints claros e bem documentados 

Comentário: 
Integração bem feita: 

Sincroniza com backend ao criar/editar/deletar 

Funciona offline (usa localStorage como fallback) 

Headers corretos no fetch 

Mode CORS configurado 

Pontuação: 1/1 

Documentação (1 pt) 

README explicativo 
Código bem comentado 

Comentário: 
Comentários organizando seções do código 
Observação: Falta README 
Pontuação: 0.5/1 

Pontuação Total Frontend: 9.5/10 pts 

Observações 
Funcionando perfeitamente: 

Interface intuitiva e bonita 

Todas funcionalidades CRUD 

Filtros e busca 

Persistência local 

Sincronização com backend 
