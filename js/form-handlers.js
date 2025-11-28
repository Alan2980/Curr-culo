
 
 
/**
 * Módulo para lidar com a lógica do formulário:
 * - Adicionar e remover campos dinâmicos (Educação, Experiência, Cursos).
 * - Abrir e fechar o Modal de Síntese.
 * - Gerar Síntese de Qualificações.
 * - Incluir lógica para atualização da visualização em tempo real.
 */
const FormHandlers = (function() {
   
    // --- Funções Auxiliares de Gerenciamento do DOM (já existentes) ---
 
    function createEducationItemHTML() {
        return `
            <div class="education-item">
                <div class="form-row">
                    <div class="form-group">
                        <label>Nível de escolaridade</label>
                        <select class="education-level" required>
                            <option value="">Selecione</option>
                            <option value="Ensino Fundamental">Ensino Fundamental</option>
                            <option value="Ensino Médio">Ensino Médio</option>
                            <option value="Ensino Técnico">Ensino Técnico</option>
                            <option value="Graduação">Graduação</option>
                            <option value="Pós-graduação">Pós-graduação</option>
                            <option value="Mestrado">Mestrado</option>
                            <option value="Doutorado">Doutorado</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Curso/Área</label>
                        <input type="text" class="education-course">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Instituição</label>
                        <input type="text" class="institution" required>
                    </div>
                    <div class="form-group">
                        <label>Status</label>
                        <select class="education-status" required>
                            <option value="">Selecione</option>
                            <option value="Concluído">Concluído</option>
                            <option value="Cursando">Cursando</option>
                            <option value="Interrompido">Interrompido</option>
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Ano de conclusão/previsão</label>
                        <input type="number" class="education-year" min="1950" max="2050" required>
                    </div>
                    <div class="form-group">
                        <label>Turno</label>
                        <select class="education-shift">
                            <option value="">Selecione</option>
                            <option value="Matutino">Matutino</option>
                            <option value="Vespertino">Vespertino</option>
                            <option value="Noturno">Noturno</option>
                            <option value="Integral">Integral</option>
                            <option value="EAD">EAD</option>
                        </select>
                    </div>
                </div>
                <button type="button" class="remove-btn">Remover</button>
            </div>
        `;
    }
 
    function createExperienceItemHTML() {
        return `
            <div class="experience-item">
                <div class="form-row">
                    <div class="form-group">
                        <label>Cargo</label>
                        <input type="text" class="position" required>
                    </div>
                    <div class="form-group">
                        <label>Empresa</label>
                        <input type="text" class="company" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>Período</label>
                    <input type="text" class="job-period" placeholder="ex: Jan 2020 - Atual" required>
                </div>
                <div class="form-group">
                    <label>Descrição das atividades (mínimo duas linhas)</label>
                    <textarea class="job-description" rows="3" required></textarea>
                </div>
                <button type="button" class="remove-btn">Remover</button>
            </div>
        `;
    }
 
    function createCourseItemHTML() {
        return `
            <div class="course-item">
                <div class="form-row">
                    <div class="form-group">
                        <label>Curso</label>
                        <input type="text" class="course-name" required>
                    </div>
                    <div class="form-group">
                        <label>Instituição</label>
                        <input type="text" class="course-institution" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Carga horária</label>
                        <input type="text" class="course-hours" placeholder="Ex: 40h">
                    </div>
                    <div class="form-group">
                        <label>Ano</label>
                        <input type="number" class="course-year" min="1950" max="2050">
                    </div>
                </div>
                <button type="button" class="remove-btn">Remover</button>
            </div>
        `;
    }
 
    // --- Lógica do Modal de Síntese ---
 
    function setupSynthesisModal() {
        const modal = document.getElementById('synthesisModal');
        const btn = document.getElementById('generateSynthesis');
        const span = document.getElementsByClassName('close')[0];
        const textarea = document.getElementById('qualificationSummary');
 
        // Abre o modal
        btn.onclick = function() {
            modal.style.display = 'block';
        }
 
        // Fecha o modal ao clicar no 'x'
        span.onclick = function() {
            modal.style.display = 'none';
        }
 
        // Fecha o modal ao clicar fora dele
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        }
 
        // Usa os exemplos prontos
        document.querySelectorAll('.use-example').forEach(button => {
            button.onclick = function() {
                const exampleNumber = this.getAttribute('data-example');
                let text = '';
                if (exampleNumber === '1') {
                    text = 'Estudante do curso Técnico em Recursos Humanos pelo Senac, com experiência em atividades administrativas e atendimento ao público. Possui domínio básico de informática e se destaca pela comunicação, organização e facilidade em aprender novas tarefas. Demonstra responsabilidade e bom relacionamento interpessoal.';
                } else if (exampleNumber === '2') {
                    text = 'Estudante do curso Técnico em Administração, com conhecimentos básicos em informática e rotinas administrativas. É comunicativo, proativo e comprometido, demonstrando interesse em desenvolver novas habilidades e contribuir para o crescimento da equipe e da organização.';
                }
               
                textarea.value = text;
                modal.style.display = 'none';
                // Atualiza a visualização após usar o modelo
                if (typeof ResumeGenerator !== 'undefined' && ResumeGenerator.generateResume) {
                    ResumeGenerator.generateResume();
                }
            }
        });
       
        // Gera Síntese Personalizada (Apenas um placeholder de lógica, para UX)
        document.getElementById('generateCustomSynthesis').onclick = function() {
            const selectedSkills = [];
            document.querySelectorAll('.modal-hard-skill:checked, .modal-soft-skill:checked').forEach(checkbox => {
                selectedSkills.push(checkbox.value);
            });
           
            if (selectedSkills.length > 0) {
                const summary = `Profissional com formação em ${document.querySelector('.education-course') ? document.querySelector('.education-course').value : 'formação não especificada'}, com experiência relevante na área. Possui fortes habilidades em ${selectedSkills.slice(0, 3).join(', ')}. Destaca-se por ser ${selectedSkills.slice(3).join(', ')}. Busca aplicar seus conhecimentos para alcançar os objetivos da empresa.`;
                textarea.value = summary;
            } else {
                alert('Selecione pelo menos uma habilidade para gerar a síntese personalizada.');
            }
            modal.style.display = 'none';
             if (typeof ResumeGenerator !== 'undefined' && ResumeGenerator.generateResume) {
                ResumeGenerator.generateResume();
            }
        };
    }
 
    // --- Lógica Principal (Gerenciamento de Eventos e Submissão) ---
 
    /**
     * Adiciona listeners para os botões dinâmicos e para a submissão do formulário.
     */
    function initializeFormHandlers() {
        const form = document.getElementById('resumeForm');
       
        // 1. Submissão do Formulário (Gerar Currículo)
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // A função generateResume() é definida no outro módulo JS
            if (typeof ResumeGenerator !== 'undefined' && ResumeGenerator.generateResume) {
                ResumeGenerator.generateResume();
            }
        });
 
        // 2. Adicionar/Remover Formação
        document.getElementById('addEducation').addEventListener('click', function() {
            document.getElementById('education-container').insertAdjacentHTML('beforeend', createEducationItemHTML());
        });
        document.getElementById('education-container').addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-btn')) {
                e.target.closest('.education-item').remove();
            }
        });
 
        // 3. Adicionar/Remover Experiência
        document.getElementById('addExperience').addEventListener('click', function() {
            document.getElementById('experience-container').insertAdjacentHTML('beforeend', createExperienceItemHTML());
        });
        document.getElementById('experience-container').addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-btn')) {
                e.target.closest('.experience-item').remove();
            }
        });
       
        // 4. Adicionar/Remover Cursos
        document.getElementById('addCourse').addEventListener('click', function() {
            document.getElementById('courses-container').insertAdjacentHTML('beforeend', createCourseItemHTML());
        });
        document.getElementById('courses-container').addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-btn')) {
                e.target.closest('.course-item').remove();
            }
        });
 
        // 5. Setup do Modal de Síntese
        setupSynthesisModal();
    }
   
    // --- NOVO CÓDIGO PARA ATUALIZAÇÃO EM TEMPO REAL ---
 
    /**
     * Adiciona listeners 'input' a todos os campos do formulário para gerar o currículo
     * em tempo real (on-the-fly) a cada alteração.
     */
    function initializeRealTimeUpdates() {
        if (typeof ResumeGenerator === 'undefined' || !ResumeGenerator.generateResume) {
             console.error('ResumeGenerator não está definido. Verifique a ordem dos scripts.');
             return;
        }
 
        const updatePreview = ResumeGenerator.generateResume;
       
        // 1. Listeners para Campos Estáticos e Checkboxes
        const formElements = document.querySelectorAll(
            '#resumeForm input, #resumeForm textarea, #resumeForm select'
        );
       
        formElements.forEach(element => {
            // 'input' é ideal para input, textarea e selects
            element.addEventListener('input', updatePreview);
        });
       
        // 2. Listeners para os botões dinâmicos de 'adicionar' e 'remover'
       
        // Função para reagir a adições/remoções e atualizar o preview
        const handleDynamicChange = function(e) {
            // Verifica se o alvo é um botão de remoção OU um botão de adição
            if (e.target.classList.contains('remove-btn') || e.target.id.startsWith('add')) {
                // Pequeno delay para garantir que o DOM seja completamente alterado
                setTimeout(updatePreview, 50);
            }
        };
 
        document.getElementById('education-container').addEventListener('click', handleDynamicChange);
        document.getElementById('experience-container').addEventListener('click', handleDynamicChange);
        document.getElementById('courses-container').addEventListener('click', handleDynamicChange);
    }
 
 
    // --- API pública ---
    return {
        initializeFormHandlers,
        initializeRealTimeUpdates // <--- Exporta a nova função
    };
})();
 