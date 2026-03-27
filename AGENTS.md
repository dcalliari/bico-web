<!-- BEGIN:nextjs-agent-rules -->
# Agent Guidelines para Bico Vagas

## ⚠️ Next.js 16 - BREAKING CHANGES

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

## 🎯 Arquivo Customization

Use `.instructions.md` na raiz para definir comportamento customizado do agent.

<!-- END:nextjs-agent-rules -->

---

## 📋 Diretrizes para Trabalhar Neste Projeto

### ✅ Sempre Faça

1. **Type Safety First**
   - Use TypeScript em tudo
   - Defina interfaces e tipos explícitos
   - Evite `any` e `unknown` sem motivo

2. **Componentes Pequenos**
   - Máximo 200 linhas por arquivo
   - Uma responsabilidade por componente
   - Funções reutilizáveis em hooks

3. **Estrutura Organizada**
   - `components/ui/` → Componentes base (shadcn/ui)
   - `components/features/` → Componentes de domínio
   - `components/layout/` → Layout estrutural
   - `hooks/` → Lógica reutilizável com use* prefix
   - `lib/` → Utilitários, constantes, tipos
   - `services/api/` → Chamadas à API/dados

4. **Sem Magic Strings**
   - Tudo em `lib/constants/`
   - Categorias, status, mensagens centralizadas
   - Facilita manutenção e mudanças futuras

5. **Props Bem Definidas**
   ```tsx
   interface MyComponentProps {
     title: string;
     onAction: () => void;
   }
   export function MyComponent({ title, onAction }: MyComponentProps) {
     return <div>{title}</div>;
   }
   ```

### ❌ Nunca Faça

1. **Props Genéricas**
   ```tsx
   // ❌ NÃO
   <Component data={job} onClick={handle} props={...anything} />
   
   // ✅ SIM
   <JobCard job={job} onApply={handle} />
   ```

2. **Hardcoded Values**
   ```tsx
   // ❌ NÃO
   if (status === 'open') { }
   
   // ✅ SIM
   if (status === JOB_STATUS.OPEN) { }
   ```

3. **Componentes Gigantes**
   - Quebre em componentes menores
   - Use hooks para lógica complexa

4. **Lógica Business em UI**
   - Mova para hooks ou services
   - Componentes devem ser puros/apresentacionais

## 🏗️ Estrutura do Projeto

```
bico-web/
├── app/              # Next.js App Router
├── components/       # Componentes React
│   ├── ui/          # Base (shadcn/ui)
│   ├── features/    # Dom específico (JobCard, etc)
│   └── layout/      # Layout (Header, etc)
├── hooks/           # React Hooks customizados
├── lib/             # Lógica e utilitários
│   ├── constants/   # Constantes (JOB_CATEGORIES, etc)
│   ├── design/      # Design tokens
│   ├── utils/       # Funções auxiliares
│   └── data/        # Mock data
├── services/        # Camada de API/dados
├── types/           # Tipos TypeScript
└── public/          # Assets estáticos
```

## 🚀 Workflow para Novos Componentes

1. **Crie em `components/features/` ou `components/layout/`**
2. **Defina interface clara de props**
3. **Se houver lógica reutilizável → crie hook em `hooks/`**
4. **Use constantes em `lib/constants/`**
5. **Defina tipos em `types/`**
6. **Documente com JSDoc se complexo**

## 📦 Stack de Tecnologias

- Next.js 16.2.1 (App Router)
- React 19.2.4
- TypeScript 5+
- Tailwind CSS 4
- shadcn/ui
- Radix UI (acessibilidade)

## ✅ Checklist Antes de Finalizar Código

- [ ] TypeScript sem erros
- [ ] Props com tipos definidos
- [ ] Componentes < 200 linhas
- [ ] Sem magic strings
- [ ] Constantes centralizadas
- [ ] Sem console.log em produção
- [ ] Documentação em componentes complexos

## 🔗 Referências

- Veja `CLAUDE.md` para context adicional
- Consulte `package.json` para dependências
- Siga padrões do `app/page.tsx` como exemplo
