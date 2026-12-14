(function registerDeveloperMode(global) {
'use strict';
const PLUGIN_ID='modo-desenvolvedor', PLUGIN_VERSION='1.0.0', STORAGE_KEY='anotado-dev-mode-draft-v1';
const mountedInstances=new WeakMap();
function mount(container) {
 if(!container||typeof container.appendChild!=='function') throw new TypeError('O Modo Desenvolvedor precisa de um elemento HTML como contêiner.');
 const old=mountedInstances.get(container); if(old) old();
 const panel=document.createElement('section'); panel.className='anotado-dev-mode';
 panel.innerHTML=\`
 <style>
 .anotado-dev-mode{width:100%;max-width:760px;margin:0 auto;color:#191c1e;font:13px/1.5 Inter,system-ui,sans-serif}.anotado-dev-mode *{box-sizing:border-box}
 .anotado-dev-mode .adm-shell{display:grid;gap:12px}.anotado-dev-mode .adm-heading{display:flex;align-items:center;justify-content:space-between}
 .anotado-dev-mode h2{margin:0;font-size:17px;font-weight:750}.anotado-dev-mode .adm-version,.anotado-dev-mode .adm-foot{color:#777f8b;font-size:10px}
 .anotado-dev-mode .adm-warning{padding:10px 12px;border:1px solid #e7c98c;border-radius:9px;background:#fff9e9;color:#684b13;font-size:11px}
 .anotado-dev-mode .adm-label{display:flex;justify-content:space-between;color:#555e6b;font-size:11px;font-weight:700}
 .anotado-dev-mode textarea{width:100%;min-height:245px;resize:vertical;padding:13px;border:1px solid #343b49;border-radius:10px;background:#111827;color:#e5e7eb;font:12px/1.65 'Fira Code',monospace;tab-size:4}
 .anotado-dev-mode .adm-actions{display:flex;flex-wrap:wrap;gap:8px}.anotado-dev-mode button{min-height:35px;padding:0 13px;border:1px solid #d5d9df;border-radius:8px;background:#fff;color:#202631;font:700 11px Inter,system-ui,sans-serif;cursor:pointer}
 .anotado-dev-mode .adm-run{background:#141b2b;color:#fff;border-color:#141b2b}.anotado-dev-mode .adm-output{min-height:82px;max-height:190px;overflow:auto;padding:11px;border:1px solid #d9dde3;border-radius:9px;background:#f7f8fa;color:#303744;font:11px/1.55 'Fira Code',monospace;white-space:pre-wrap;overflow-wrap:anywhere}
 .anotado-dev-mode .adm-output:empty:before{content:'O resultado da execução aparecerá aqui.';color:#8a919c;font-family:Inter,system-ui,sans-serif}
 .anotado-dev-mode .adm-line{padding:2px 0;border-bottom:1px solid #e9ebef}.anotado-dev-mode .adm-error{color:#b42318}.anotado-dev-mode .adm-success{color:#167044}
 </style>
 <div class="adm-shell">
 <header class="adm-heading"><h2>Modo Desenvolvedor</h2><span class="adm-version">v1.0.0</span></header>
 <div class="adm-warning"><strong>Atenção:</strong> o código roda na página real do ANOTADO, com acesso ao DOM e às variáveis globais disponíveis. Pode alterar dados, quebrar a página ou acessar informações disponíveis nela. Execute somente código próprio ou revisado. Não há isolamento nem botão capaz de desfazer alterações feitas pelo código.</div>
 <label class="adm-label" for="adm-editor"><span>JAVASCRIPT</span><span data-role="count">0 linhas</span></label>
 <textarea id="adm-editor" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Editor de código JavaScript"></textarea>
 <div class="adm-actions"><button class="adm-run" type="button" data-action="run">▶ Executar código</button><button type="button" data-action="save">Salvar rascunho</button><button type="button" data-action="clear">Limpar saída</button><button type="button" data-action="reset">Código de exemplo</button></div>
 <div class="adm-label"><span>CONSOLE</span><span data-role="status">Pronto</span></div>
 <div class="adm-output" data-role="output" role="log" aria-live="polite"></div>
 <p class="adm-foot">O rascunho fica salvo somente neste navegador. Recarregar a página não reverte mudanças já persistidas pelo código.</p>
 </div>\`;
 container.appendChild(panel);
 const editor=panel.querySelector('#adm-editor'), output=panel.querySelector('[data-role="output"]'), status=panel.querySelector('[data-role="status"]'), count=panel.querySelector('[data-role="count"]');
 const example=['// Exemplo: crie um elemento temporário na página.','const aviso = document.createElement("div");','aviso.textContent = "Olá! Meu primeiro teste no ANOTADO.";','aviso.style.cssText = "position:fixed;bottom:20px;right:20px;z-index:99999;padding:14px 18px;background:#141b2b;color:white;border-radius:10px;font:13px sans-serif;";','document.body.appendChild(aviso);','','// Depois, remova o elemento: aviso.remove();'].join('\n');
 try{editor.value=global.localStorage.getItem(STORAGE_KEY)||example}catch(_){editor.value=example}
 function updateCount(){count.textContent=editor.value.split('\n').length+' linhas'}
 function writeOutput(message,kind){const line=document.createElement('div');line.className='adm-line'+(kind?' adm-'+kind:'');line.textContent=message;output.appendChild(line);output.scrollTop=output.scrollHeight}
 function runCode(){
  if(!editor.value.trim()){status.textContent='Editor vazio';writeOutput('Escreva algum JavaScript antes de executar.','error');return}
  status.textContent='Executando…';writeOutput('— Nova execução —');
  try{const execute=new global.Function('"use strict";\n'+editor.value);const result=execute();if(result!==undefined)writeOutput('Retorno: '+String(result));status.textContent='Concluído';writeOutput('Código executado sem erro aparente.','success')}
  catch(error){status.textContent='Erro';writeOutput((error&&error.name?error.name+': ':'')+(error&&error.message?error.message:String(error)),'error');if(error&&error.stack)writeOutput(error.stack,'error')}
 }
 function handleClick(event){const button=event.target.closest('button[data-action]');if(!button||!panel.contains(button))return;switch(button.dataset.action){
 case'run':runCode();break;
 case'save':try{global.localStorage.setItem(STORAGE_KEY,editor.value);status.textContent='Rascunho salvo';writeOutput('Rascunho salvo neste navegador.','success')}catch(error){status.textContent='Falha ao salvar';writeOutput(error.message||String(error),'error')}break;
 case'clear':output.replaceChildren();status.textContent='Saída limpa';break;
 case'reset':editor.value=example;updateCount();status.textContent='Exemplo restaurado';break;
 }}
 function handleKeydown(event){if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();runCode()}if(event.key==='Tab'){event.preventDefault();editor.setRangeText('    ',editor.selectionStart,editor.selectionEnd,'end')}}
 panel.addEventListener('click',handleClick);editor.addEventListener('input',updateCount);editor.addEventListener('keydown',handleKeydown);updateCount();
 let disposed=false;function unmount(){if(disposed)return;disposed=true;panel.removeEventListener('click',handleClick);editor.removeEventListener('input',updateCount);editor.removeEventListener('keydown',handleKeydown);panel.remove();mountedInstances.delete(container)}
 mountedInstances.set(container,unmount);return{unmount};
}
global.ANOTADO_PLUGINS=global.ANOTADO_PLUGINS||{};
global.ANOTADO_PLUGINS[PLUGIN_ID]={id:PLUGIN_ID,version:PLUGIN_VERSION,mount:mount};
})(window);
