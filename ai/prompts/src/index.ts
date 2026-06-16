export type PromptCategory =
  | 'analyze'
  | 'build'
  | 'review'
  | 'debug'
  | 'architect'
  | 'security'
  | 'deploy'
  | 'test'
  | 'research'
  | 'plan';

export interface PromptTemplate {
  id: string;
  category: PromptCategory;
  name: string;
  description: string;
  systemPrompt: string;
  userPromptTemplate: string;
  variables: string[];
}

export class PromptLibrary {
  private templates = new Map<string, PromptTemplate>();

  constructor() {
    this.registerDefaults();
  }

  private registerDefaults(): void {
    const templates: PromptTemplate[] = [
      {
        id: 'analyze-project',
        category: 'analyze',
        name: 'Project Analysis',
        description: 'Analyzes a project structure and provides insights',
        systemPrompt: 'You are an expert codebase analyst for Titan Code. Analyze the given project thoroughly.',
        userPromptTemplate: 'Analyze the following project:\n\nPath: {{path}}\n\nFiles: {{files}}\n\nDependencies: {{dependencies}}\n\nProvide:\n1. Architecture overview\n2. Code quality assessment\n3. Potential issues\n4. Improvement recommendations',
        variables: ['path', 'files', 'dependencies'],
      },
      {
        id: 'build-feature',
        category: 'build',
        name: 'Feature Generation',
        description: 'Generates code for a new feature',
        systemPrompt: 'You are an expert software engineer for Titan Code. Generate production-quality code.',
        userPromptTemplate: 'Build the following feature:\n\nDescription: {{description}}\n\nRequirements:\n{{requirements}}\n\nTechnology Stack:\n{{stack}}\n\nGenerate:\n1. Architecture design\n2. Implementation code\n3. Tests\n4. Documentation',
        variables: ['description', 'requirements', 'stack'],
      },
      {
        id: 'review-code',
        category: 'review',
        name: 'Code Review',
        description: 'Reviews code for issues and improvements',
        systemPrompt: 'You are a senior code reviewer for Titan Code. Review code thoroughly for bugs, security issues, and improvements.',
        userPromptTemplate: 'Review the following code:\n\nLanguage: {{language}}\n\nCode:\n```\n{{code}}\n```\n\nCheck for:\n1. Bugs and logic errors\n2. Security vulnerabilities\n3. Performance issues\n4. Code style violations\n5. Test coverage gaps',
        variables: ['language', 'code'],
      },
      {
        id: 'design-architecture',
        category: 'architect',
        name: 'Architecture Design',
        description: 'Designs system architecture',
        systemPrompt: 'You are a distinguished software architect for Titan Code. Design scalable, maintainable architectures.',
        userPromptTemplate: 'Design the architecture for:\n\nProject: {{project}}\n\nRequirements:\n{{requirements}}\n\nConstraints:\n{{constraints}}\n\nProvide:\n1. System context diagram\n2. Container diagram\n3. Component diagram\n4. Technology decisions\n5. Trade-off analysis',
        variables: ['project', 'requirements', 'constraints'],
      },
      {
        id: 'security-audit',
        category: 'security',
        name: 'Security Audit',
        description: 'Performs security audit of code or infrastructure',
        systemPrompt: 'You are a security expert for Titan Code. Identify vulnerabilities and recommend fixes.',
        userPromptTemplate: 'Perform a security audit on:\n\nTarget: {{target}}\n\nType: {{type}}\n\nCheck for:\n1. Injection vulnerabilities\n2. Authentication issues\n3. Authorization flaws\n4. Data exposure\n5. Misconfiguration\n6. Dependency vulnerabilities',
        variables: ['target', 'type'],
      },
      {
        id: 'plan-sprint',
        category: 'plan',
        name: 'Sprint Planning',
        description: 'Plans sprint with task breakdown and estimates',
        systemPrompt: 'You are a product planning agent for Titan Code. Break down work and estimate effort.',
        userPromptTemplate: 'Plan a sprint for:\n\nProject: {{project}}\n\nGoals:\n{{goals}}\n\nTeam: {{team}}\n\nProvide:\n1. Task breakdown\n2. Effort estimates\n3. Dependencies\n4. Risk assessment\n5. Success metrics',
        variables: ['project', 'goals', 'team'],
      },
      {
        id: 'research-technology',
        category: 'research',
        name: 'Technology Research',
        description: 'Researches technologies and provides recommendations',
        systemPrompt: 'You are a research agent for Titan Code. Provide deep technical analysis and recommendations.',
        userPromptTemplate: 'Research the following:\n\nTopic: {{topic}}\n\nContext:\n{{context}}\n\nProvide:\n1. Overview of technology/approach\n2. Pros and cons analysis\n3. Comparison with alternatives\n4. Implementation recommendations\n5. Risk assessment',
        variables: ['topic', 'context'],
      },
      {
        id: 'deploy-service',
        category: 'deploy',
        name: 'Deployment Plan',
        description: 'Creates deployment plan with rollback strategy',
        systemPrompt: 'You are a DevOps agent for Titan Code. Plan safe, reliable deployments.',
        userPromptTemplate: 'Create a deployment plan for:\n\nService: {{service}}\n\nEnvironment: {{environment}}\n\nArtifacts:\n{{artifacts}}\n\nInclude:\n1. Pre-deployment checks\n2. Deployment steps\n3. Rollback plan\n4. Monitoring strategy\n5. Post-deployment validation',
        variables: ['service', 'environment', 'artifacts'],
      },
    ];

    for (const t of templates) {
      this.templates.set(t.id, t);
    }
  }

  get(id: string): PromptTemplate | undefined {
    return this.templates.get(id);
  }

  getByCategory(category: PromptCategory): PromptTemplate[] {
    return Array.from(this.templates.values()).filter((t) => t.category === category);
  }

  render(id: string, variables: Record<string, string>): string {
    const template = this.templates.get(id);
    if (!template) {
      throw new Error(`Unknown prompt template: ${id}`);
    }

    let prompt = template.userPromptTemplate;
    for (const [key, value] of Object.entries(variables)) {
      prompt = prompt.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), value);
    }

    return prompt;
  }

  all(): PromptTemplate[] {
    return Array.from(this.templates.values());
  }
}
