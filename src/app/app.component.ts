import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SITE_CONFIG } from './site.config';

type ProjectCategory = 'Todos' | 'Web' | 'Mobile' | 'Sistemas';
interface Project {
  id: number; name: string; client: string; category: Exclude<ProjectCategory, 'Todos'>;
  type: string; description: string; challenge: string; solution: string;
  features: string[]; technologies: string[]; visual: string; initials: string; image?: string;
}

@Component({
  selector: 'rr-root', standalone: true, imports: [CommonModule, ReactiveFormsModule],
  template: `
  <header class="site-header" [class.scrolled]="scrolled">
    <div class="container nav-wrap">
      <a class="brand" href="#inicio" aria-label="RRSystens - início" (click)="closeMenu()">
        <span class="brand-mark">RR<span>.</span></span><span class="brand-name">RRSYSTENS<small>TECNOLOGIA & DESENVOLVIMENTO</small></span>
      </a>
      <button class="menu-toggle" type="button" (click)="menuOpen = !menuOpen" [attr.aria-expanded]="menuOpen" aria-label="Abrir menu"><span></span><span></span><span></span></button>
      <nav class="main-nav" [class.open]="menuOpen" aria-label="Navegação principal">
        <a href="#sobre" (click)="closeMenu()">A empresa</a><a href="#servicos" (click)="closeMenu()">Serviços</a><a href="#portfolio" (click)="closeMenu()">Projetos</a><a href="#processo" (click)="closeMenu()">Processo</a>
        <a class="nav-cta" href="#contato" (click)="closeMenu()">Vamos conversar <span>↗</span></a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero section" id="inicio">
      <div class="hero-grid"></div><div class="hero-glow"></div>
      <div class="container hero-layout">
        <div class="hero-copy reveal">
          <div class="eyebrow"><span class="pulse-dot"></span> TECNOLOGIA FEITA PARA EVOLUIR</div>
          <h1>Ideias fortes.<br><span class="gradient-text">Soluções digitais</span><br>inteligentes.</h1>
          <p class="hero-lead">Desenvolvemos sites, aplicativos e sistemas sob medida para transformar desafios em oportunidades de negócio.</p>
          <div class="hero-actions"><a class="button button-primary" href="#portfolio">Explore nossos projetos <span>↗</span></a><a class="button button-ghost" href="#contato">Conte sua ideia <span>→</span></a></div>
          <div class="hero-proof"><div class="proof-avatars"><span>W</span><span>M</span><span>S</span></div><p><strong>Da ideia à implantação.</strong><br><small>Desenvolvimento próximo e personalizado.</small></p></div>
        </div>
        <div class="hero-art reveal" aria-label="Ilustração abstrata de tecnologia e interfaces digitais">
          <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit orbit-three"></div>
          <div class="floating-tag tag-top"><i class="tag-icon">⌘</i><span>Desenvolvimento<br><b>personalizado</b></span></div>
          <div class="device-screen">
            <div class="screen-top"><div class="screen-dots"><i></i><i></i><i></i></div><span>rrsystens.dev</span><b>•••</b></div>
            <div class="screen-content"><div class="screen-label">DIGITAL EXPERIENCE / 01</div><div class="screen-title">Build what<br><em>comes next.</em></div><div class="screen-line"></div><div class="screen-bottom"><span>WEB · MOBILE · SYSTEMS</span><b>RR<span>.</span></b></div></div>
          </div>
          <div class="floating-tag tag-bottom"><span class="tag-check">✓</span><span>Experiência<br><b>em múltiplos segmentos</b></span></div>
          <div class="art-cross cross-a">+</div><div class="art-cross cross-b">+</div><div class="art-caption">DESIGN / ENGINEERING / IMPACT</div>
        </div>
      </div>
      <div class="container hero-bottom"><span>SCROLL PARA EXPLORAR</span><div class="scroll-line"></div><span>01 — 06</span></div>
    </section>

    <section class="trust-strip"><div class="container trust-inner"><span class="trust-label">SOLUÇÕES PARA DIFERENTES NEGÓCIOS</span><div class="trust-items"><span>EDUCAÇÃO</span><i></i><span>SAÚDE</span><i></i><span>FITNESS</span><i></i><span>GESTÃO</span><i></i><span>EMPRESAS</span></div></div></section>

    <section class="section about-section" id="sobre"><div class="container about-grid">
      <div class="section-kicker"><span>01 / SOBRE A RRSYSTENS</span><div class="kicker-line"></div></div>
      <div class="about-content"><h2>Mais do que desenvolver tecnologia, <span class="muted-heading">criamos ferramentas para o seu negócio avançar.</span></h2><div class="about-bottom"><p>A RRSystens é uma empresa de desenvolvimento de soluções digitais. Unimos visão de negócio, engenharia de software e experiência do usuário para criar produtos úteis, funcionais e preparados para crescer.</p><a class="text-link" href="#contato">Conheça nosso trabalho <span>↗</span></a></div></div>
    </div><div class="container value-cards"><article class="value-card"><span class="value-number">01</span><div class="value-icon">⌘</div><h3>Feito sob medida</h3><p>Cada projeto parte de uma necessidade real e recebe uma solução alinhada aos objetivos do negócio.</p></article><article class="value-card"><span class="value-number">02</span><div class="value-icon">◇</div><h3>Visão integrada</h3><p>Do site ao sistema de gestão, pensamos na experiência completa de quem utiliza a solução.</p></article><article class="value-card"><span class="value-number">03</span><div class="value-icon">↗</div><h3>Evolução contínua</h3><p>Construímos bases digitais que podem receber melhorias, novas funcionalidades e integrações.</p></article></div></section>

    <section class="section services-section" id="servicos"><div class="container"><div class="section-heading"><div><div class="section-kicker"><span>02 / O QUE FAZEMOS</span><div class="kicker-line"></div></div><h2>Tecnologia para<br><span class="muted-heading">cada etapa do seu negócio.</span></h2></div><p>Do primeiro contato com seu cliente à gestão das operações internas, desenvolvemos soluções que conectam pessoas, processos e resultados.</p></div>
      <div class="services-grid"><article class="service-card"><div class="service-top"><span>01</span><span class="service-symbol">↗</span></div><div class="service-icon">▤</div><h3>Desenvolvimento Web</h3><p>Sites institucionais, landing pages, portais e lojas virtuais com foco em performance, presença digital e conversão.</p><div class="service-tags"><span>Sites</span><span>E-commerce</span><span>Landing pages</span></div></article>
      <article class="service-card"><div class="service-top"><span>02</span><span class="service-symbol">↗</span></div><div class="service-icon">▯</div><h3>Aplicativos Mobile</h3><p>Aplicativos para Android e iOS, com interfaces intuitivas e recursos conectados às necessidades dos usuários.</p><div class="service-tags"><span>Android</span><span>iOS</span><span>Flutter</span></div></article>
      <article class="service-card"><div class="service-top"><span>03</span><span class="service-symbol">↗</span></div><div class="service-icon">▦</div><h3>Sistemas Empresariais</h3><p>Plataformas de gestão, controle operacional, agendamento e automação de rotinas administrativas.</p><div class="service-tags"><span>Gestão</span><span>Dashboards</span><span>Automação</span></div></article>
      <article class="service-card"><div class="service-top"><span>04</span><span class="service-symbol">↗</span></div><div class="service-icon">⌘</div><h3>APIs e Integrações</h3><p>Desenvolvimento de back-end, APIs REST e integração entre aplicações para manter seus processos conectados.</p><div class="service-tags"><span>Java</span><span>REST</span><span>Integrações</span></div></article></div>
    </div></section>

    <section class="section portfolio-section" id="portfolio"><div class="container"><div class="section-heading portfolio-heading"><div><div class="section-kicker"><span>03 / PORTFÓLIO</span><div class="kicker-line"></div></div><h2>Projetos que tiram<br><span class="muted-heading">ideias do papel.</span></h2></div><p>Uma seleção de soluções desenvolvidas para diferentes contextos e necessidades. Cada projeto representa um desafio transformado em produto digital.</p></div>
      <div class="portfolio-toolbar"><span>PROJETOS SELECIONADOS <b>06</b></span><div class="filters"><button *ngFor="let filter of filters" type="button" [class.active]="activeFilter === filter" (click)="activeFilter = filter">{{filter}}</button></div></div>
      <div class="projects-grid"><article class="project-card" *ngFor="let project of filteredProjects; let i = index" (click)="openProject(project)" tabindex="0" (keydown.enter)="openProject(project)">
        <div class="project-visual" [ngClass]="project.visual">
          <img *ngIf="project.image; else projectMockup" class="project-image" [src]="project.image" [alt]="project.name" loading="lazy" />
          <ng-template #projectMockup>
            <div class="visual-noise"></div>
            <div class="visual-window"><div class="window-bar"><span></span><span></span><span></span><small>{{project.client}}</small></div><div class="window-body"><div class="mock-sidebar"><b>{{project.initials}}</b><i></i><i></i><i></i><i></i></div><div class="mock-main"><div class="mock-overline">{{project.type}}</div><div class="mock-heading"></div><div class="mock-subheading"></div><div class="mock-stats"><i></i><i></i><i></i></div><div class="mock-chart"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div></div></div></div>
          </ng-template>
          <span class="visual-index">0{{project.id}}</span><span class="project-open">↗</span>
        </div>
        <div class="project-info"><div><span class="project-category">{{project.category}} / {{project.type}}</span><h3>{{project.name}}</h3></div><span class="project-arrow">↗</span></div><p>{{project.description}}</p>
      </article></div>
      <div class="portfolio-note"><span class="note-star">✳</span><p>Quer ver uma solução para o seu negócio?<br><strong>O próximo projeto pode ser o seu.</strong></p><a class="text-link" href="#contato">Vamos conversar <span>↗</span></a></div>
    </div></section>

    <section class="section stack-section"><div class="container stack-layout"><div><div class="section-kicker"><span>04 / TECNOLOGIAS</span><div class="kicker-line"></div></div><h2>As ferramentas certas.<br><span class="muted-heading">A solução ideal.</span></h2><p class="stack-description">Utilizamos tecnologias modernas e consolidadas para desenvolver aplicações confiáveis, escaláveis e de fácil manutenção.</p></div><div class="stack-panel"><span class="stack-label">NOSSO ECOSSISTEMA</span><div class="stack-list"><div><b>NG</b><span>Angular</span><small>WEB FRONT-END</small></div><div><b>JV</b><span>Java</span><small>BACK-END</small></div><div><b>FL</b><span>Flutter</span><small>MOBILE</small></div><div><b>DB</b><span>SQL</span><small>DATA</small></div><div><b>API</b><span>REST APIs</span><small>INTEGRAÇÃO</small></div><div><b>GH</b><span>Git</span><small>VERSIONAMENTO</small></div></div></div></div></section>

    <section class="section process-section" id="processo"><div class="container"><div class="section-heading"><div><div class="section-kicker"><span>05 / COMO TRABALHAMOS</span><div class="kicker-line"></div></div><h2>Um processo claro.<br><span class="muted-heading">Do início ao próximo nível.</span></h2></div><p>Organização e transparência em cada etapa para que você saiba o que está sendo construído e por quê.</p></div><div class="process-list"><article><span class="process-number">01</span><div><h3>Imersão e estratégia</h3><p>Entendemos seu negócio, os usuários e o problema que a solução precisa resolver.</p></div><span class="process-symbol">⌕</span></article><article><span class="process-number">02</span><div><h3>Planejamento e prototipação</h3><p>Definimos escopo, funcionalidades e estrutura da experiência antes de desenvolver.</p></div><span class="process-symbol">◇</span></article><article><span class="process-number">03</span><div><h3>Desenvolvimento e validação</h3><p>Construímos, testamos e refinamos a solução com atenção à qualidade técnica.</p></div><span class="process-symbol">⌘</span></article><article><span class="process-number">04</span><div><h3>Implantação e evolução</h3><p>Preparamos a entrega e podemos seguir com suporte, manutenção e melhorias.</p></div><span class="process-symbol">↗</span></article></div></div></section>

    <section class="contact-section section" id="contato"><div class="contact-glow"></div><div class="container contact-layout"><div class="contact-copy"><div class="section-kicker"><span>06 / FALE COM A GENTE</span><div class="kicker-line"></div></div><h2>Tem um projeto<br>em mente? <span class="gradient-text">Vamos construir.</span></h2><p>Conte um pouco sobre o que você precisa. Vamos entender seu desafio e conversar sobre os próximos passos.</p><div class="contact-direct"><span class="direct-icon">↗</span><div><small>ATENDIMENTO</small><strong>{{site.location}}</strong></div></div><div class="contact-direct"><span class="direct-icon">✉</span><div><small>E-MAIL</small><strong>{{emailLabel}}</strong></div></div></div>
      <form class="contact-form" [formGroup]="contactForm" (ngSubmit)="submitContact()"><div class="form-heading"><span>INICIE UMA CONVERSA</span><small>* Campos obrigatórios</small></div><label>Seu nome *<input type="text" formControlName="name" placeholder="Como podemos chamar você?"></label><label>E-mail para contato *<input type="email" formControlName="email" placeholder="voce@empresa.com"></label><label>O que você precisa? *<select formControlName="service"><option value="" disabled>Selecione o tipo de projeto</option><option>Site ou landing page</option><option>Aplicativo mobile</option><option>Sistema empresarial</option><option>API ou integração</option><option>Outro projeto</option></select></label><label>Conte um pouco sobre seu projeto<textarea rows="4" formControlName="message" placeholder="Qual desafio você quer resolver?"></textarea></label><button class="button button-primary submit-button" type="submit" [disabled]="contactForm.invalid">Enviar solicitação <span>↗</span></button><p class="form-feedback" *ngIf="formFeedback" role="status">{{formFeedback}}</p><small class="privacy-note">Ao enviar, seus dados serão utilizados apenas para retorno sobre esta solicitação.</small></form>
    </div></section>
  </main>

  <footer class="site-footer"><div class="container"><div class="footer-top"><a class="brand" href="#inicio"><span class="brand-mark">RR<span>.</span></span><span class="brand-name">RRSYSTENS<small>TECNOLOGIA & DESENVOLVIMENTO</small></span></a><p>Transformamos ideias em<br>soluções digitais.</p><a class="back-top" href="#inicio">VOLTAR AO TOPO ↑</a></div><div class="footer-bottom"><span>© {{currentYear}} RRSystens. Todos os direitos reservados.</span><span>FEITO COM <b>◆</b> E TECNOLOGIA.</span></div></div></footer>

  <a class="whatsapp-float" *ngIf="whatsappConfigured" [href]="whatsappUrl" target="_blank" rel="noopener" aria-label="Conversar pelo WhatsApp">✆</a>

  <div class="modal-backdrop" *ngIf="selectedProject" (click)="closeProject()" role="presentation"><section class="project-modal" (click)="$event.stopPropagation()" role="dialog" aria-modal="true" [attr.aria-label]="selectedProject.name"><button class="modal-close" type="button" (click)="closeProject()" aria-label="Fechar">×</button><div class="modal-visual" [ngClass]="selectedProject.visual">
    <img *ngIf="selectedProject.image; else modalMockup" [src]="selectedProject.image" [alt]="selectedProject.name" class="modal-project-image" />
    <ng-template #modalMockup><span>{{selectedProject.initials}}</span></ng-template>
    <small>{{selectedProject.client}} / CASE {{selectedProject.id}}</small>
  </div><div class="modal-content"><span class="project-category">{{selectedProject.category}} / {{selectedProject.type}}</span><h2>{{selectedProject.name}}</h2><p class="modal-description">{{selectedProject.description}}</p><div class="case-columns"><div><h3>O desafio</h3><p>{{selectedProject.challenge}}</p></div><div><h3>A solução</h3><p>{{selectedProject.solution}}</p></div></div><h3 class="features-title">Funcionalidades e entregas</h3><div class="feature-list"><span *ngFor="let feature of selectedProject.features">✓ {{feature}}</span></div><div class="tech-list"><span *ngFor="let tech of selectedProject.technologies">{{tech}}</span></div><a class="button button-primary" href="#contato" (click)="closeProject()">Quero um projeto assim <span>↗</span></a></div></section></div>
  `,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly site = SITE_CONFIG;
  readonly filters: ProjectCategory[] = ['Todos', 'Web', 'Mobile', 'Sistemas'];
  activeFilter: ProjectCategory = 'Todos';
  menuOpen = false;
  scrolled = false;
  selectedProject: Project | null = null;
  formFeedback = '';
  currentYear = new Date().getFullYear();
  contactForm;

  readonly projects: Project[] = [
    { id: 1, name: 'Power Shape — Website', client: 'POWER SHAPE', category: 'Web', type: 'Site institucional', description: 'Presença digital para uma marca do segmento fitness, com foco em apresentar a academia e atrair novas matrículas.', challenge: 'Comunicar a proposta da academia de forma visual, direta e alinhada à energia da marca.', solution: 'Landing page institucional com hierarquia de conteúdo, chamadas para matrícula e experiência adaptada a dispositivos móveis.', features: ['Apresentação institucional', 'Divulgação de unidades', 'Chamadas para matrícula', 'Layout responsivo'], technologies: ['Angular', 'TypeScript', 'SCSS'], visual: 'visual-fitness', initials: 'PS', image: '/images/projects/power-shape.png' },
    { id: 2, name: 'Power Shape — Aplicativo', client: 'POWER SHAPE', category: 'Mobile', type: 'Aplicativo mobile', description: 'Aplicativo mobile que amplia a presença digital da academia e aproxima a marca da rotina dos alunos.', challenge: 'Levar a experiência da marca para o ambiente mobile com uma navegação simples e acessível.', solution: 'Aplicativo multiplataforma com interface pensada para uso em smartphones.', features: ['Experiência mobile', 'Interface intuitiva', 'Estrutura multiplataforma', 'Identidade visual da academia'], technologies: ['Flutter', 'Dart', 'Mobile'], visual: 'visual-app', initials: 'PS', image: '/images/projects/power-fitness.png' },
    { id: 3, name: 'Instituto de Ensino Confiança', client: 'INSTITUTO CONFIANÇA', category: 'Web', type: 'Site institucional', description: 'Plataforma de apresentação de uma instituição de ensino, seus cursos e modalidades de matrícula.', challenge: 'Organizar as informações educacionais e facilitar o contato de pessoas interessadas em estudar.', solution: 'Site institucional com comunicação orientada à apresentação dos cursos e captação de matrículas.', features: ['Apresentação da instituição', 'Divulgação de cursos', 'Modalidades presencial e online', 'Canais de matrícula'], technologies: ['Angular', 'TypeScript', 'SCSS'], visual: 'visual-education', initials: 'IC', image: '/images/projects/instituto-confianca.png' },
    { id: 4, name: 'Cooperline — Controle de impressões', client: 'COOPERLINE', category: 'Sistemas', type: 'Sistema interno', description: 'Sistema interno para registro e acompanhamento de impressões no ambiente corporativo.', challenge: 'Centralizar os registros de impressão e oferecer uma forma organizada de acompanhar as operações.', solution: 'Aplicação interna para registrar informações e apoiar o controle das impressões realizadas.', features: ['Registro de impressões', 'Consulta de registros', 'Organização de informações', 'Uso interno corporativo'], technologies: ['Angular', 'Java', 'SQL'], visual: 'visual-corporate', initials: 'CL' },
    { id: 5, name: 'Performance Saúde e Bem-Estar', client: 'PERFORMANCE SAÚDE', category: 'Sistemas', type: 'Agendamento', description: 'Sistema para organizar o agendamento de consultas e atendimentos em saúde e bem-estar.', challenge: 'Facilitar a organização dos horários e o fluxo de agendamentos dos atendimentos.', solution: 'Plataforma digital para apoiar o processo de agendamento e a organização da agenda.', features: ['Agendamento de consultas', 'Organização de horários', 'Fluxo de atendimento', 'Interface para operação'], technologies: ['Angular', 'Java', 'REST API'], visual: 'visual-health', initials: 'PH', image: '/images/projects/performance.png' },
    { id: 6, name: 'Gestão de Construtora', client: 'GESTÃO DE OBRAS', category: 'Sistemas', type: 'Gestão empresarial', description: 'Sistema de apoio à gestão de clientes, obras, etapas, fornecedores e informações financeiras.', challenge: 'Reunir informações de obras e rotinas de gestão em um ambiente centralizado.', solution: 'Sistema administrativo com módulos para acompanhar clientes, projetos, custos e andamento das obras.', features: ['Cadastro de clientes e obras', 'Acompanhamento de etapas', 'Gestão de fornecedores', 'Controle financeiro', 'Relatórios gerenciais'], technologies: ['Angular', 'Java', 'SQL'], visual: 'visual-construction', initials: 'GO' }
  ];

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({ name: ['', Validators.required], email: ['', [Validators.required, Validators.email]], service: ['', Validators.required], message: [''] });
  }

  get filteredProjects(): Project[] { return this.activeFilter === 'Todos' ? this.projects : this.projects.filter(p => p.category === this.activeFilter); }
  get whatsappConfigured(): boolean { return /^\d{10,15}$/.test(this.site.whatsapp); }
  get whatsappUrl(): string { return `https://wa.me/${this.site.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de conversar sobre um projeto com a RRSystens.')}`; }
  get emailLabel(): string { return this.site.email.includes('SEU_EMAIL') ? 'Configure seu e-mail comercial' : this.site.email; }

  @HostListener('window:scroll') onScroll(): void { this.scrolled = window.scrollY > 24; }
  @HostListener('document:keydown.escape') onEscape(): void { this.closeProject(); }
  closeMenu(): void { this.menuOpen = false; }
  openProject(project: Project): void { this.selectedProject = project; document.body.classList.add('modal-open'); }
  closeProject(): void { this.selectedProject = null; document.body.classList.remove('modal-open'); }

  submitContact(): void {
    if (this.contactForm.invalid) { this.contactForm.markAllAsTouched(); return; }
    const value = this.contactForm.getRawValue();
    const subject = encodeURIComponent(`Contato pelo site RRSystens — ${value.service}`);
    const body = encodeURIComponent(`Nome: ${value.name}\nE-mail: ${value.email}\nServiço: ${value.service}\n\nProjeto:\n${value.message || 'Não informado'}`);
    if (this.site.email.includes('SEU_EMAIL')) {
      this.formFeedback = 'Formulário validado. Configure o e-mail em src/app/site.config.ts para habilitar o envio.';
      return;
    }
    window.location.href = `mailto:${this.site.email}?subject=${subject}&body=${body}`;
    this.formFeedback = 'Seu aplicativo de e-mail foi acionado para concluir o envio.';
  }
}
