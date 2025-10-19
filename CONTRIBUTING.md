# Contributing Guide

Thank you for your interest in contributing to the Blog Platform! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and encourage diverse contributions
- Focus on constructive feedback
- Follow the project's coding standards

## Getting Started

1. **Fork the repository**
2. **Clone your fork:**
   ```bash
   git clone https://github.com/your-username/blog-platform.git
   cd blog-platform
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Create a branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

1. **Make your changes**
2. **Test your changes:**
   ```bash
   npm test
   npm run lint
   ```
3. **Commit your changes:**
   ```bash
   git commit -m "feat: add your feature description"
   ```
4. **Push to your fork:**
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Create a Pull Request**

## Commit Message Format

We follow the Conventional Commits specification:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Examples:
```
feat: add user profile page
fix: resolve login redirect issue
docs: update installation instructions
```

## Coding Standards

### TypeScript

- Use TypeScript for all new files
- Define proper types and interfaces
- Avoid using `any` type
- Use strict mode

### React

- Use functional components with hooks
- Follow React best practices
- Use proper prop types
- Implement error boundaries where appropriate

### Styling

- Use Tailwind CSS utility classes
- Follow mobile-first approach
- Maintain consistent spacing and sizing
- Use design tokens from tailwind.config.js

### File Organization

```
src/
├── api/              # API client functions
├── components/       # React components
│   ├── [feature]/   # Feature-specific components
│   └── ui/          # Reusable UI components
├── hooks/           # Custom React hooks
├── pages/           # Page components
├── stores/          # State management
├── types/           # TypeScript types
└── utils/           # Utility functions
```

### Naming Conventions

- **Components**: PascalCase (e.g., `ArticleCard.tsx`)
- **Hooks**: camelCase with 'use' prefix (e.g., `useArticles.ts`)
- **Utilities**: camelCase (e.g., `formatDate.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)
- **Types/Interfaces**: PascalCase (e.g., `Article`, `User`)

## Testing

### Writing Tests

- Write tests for new features
- Update tests when modifying existing code
- Aim for high test coverage
- Test user interactions, not implementation details

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Structure

```typescript
describe('ComponentName', () => {
  it('should render correctly', () => {
    // Test implementation
  })

  it('should handle user interaction', async () => {
    // Test implementation
  })
})
```

## Pull Request Guidelines

### Before Submitting

- [ ] Tests pass (`npm test`)
- [ ] Linting passes (`npm run lint`)
- [ ] Code is properly formatted
- [ ] Documentation is updated
- [ ] Commit messages follow convention
- [ ] No console.log statements
- [ ] No commented-out code

### PR Description

Include:
1. **What**: Description of changes
2. **Why**: Reason for changes
3. **How**: Implementation approach
4. **Testing**: How to test the changes
5. **Screenshots**: For UI changes

Example:
```markdown
## What
Add user profile editing feature

## Why
Users need to be able to update their profile information

## How
- Created ProfileEdit component
- Added API endpoint integration
- Implemented form validation

## Testing
1. Navigate to profile page
2. Click "Edit Profile"
3. Update information
4. Verify changes are saved

## Screenshots
[Include screenshots]
```

### Review Process

1. Automated tests will run
2. Maintainers will review your code
3. Address any feedback
4. Once approved, your PR will be merged

## Component Development

### Creating a New Component

1. **Create component file:**
   ```typescript
   // src/components/ui/NewComponent.tsx
   interface NewComponentProps {
     // Define props
   }

   export const NewComponent = ({ ...props }: NewComponentProps) => {
     return (
       // Component JSX
     )
   }
   ```

2. **Create test file:**
   ```typescript
   // src/components/ui/__tests__/NewComponent.test.tsx
   import { render, screen } from '@testing-library/react'
   import { NewComponent } from '../NewComponent'

   describe('NewComponent', () => {
     it('should render correctly', () => {
       // Test implementation
     })
   })
   ```

3. **Export from index (if applicable):**
   ```typescript
   export { NewComponent } from './NewComponent'
   ```

## API Integration

When adding new API endpoints:

1. **Define types in `src/types/index.ts`:**
   ```typescript
   export interface NewType {
     // Define type
   }
   ```

2. **Create API functions in `src/api/`:**
   ```typescript
   export const newApi = {
     getItems: async (): Promise<NewType[]> => {
       const { data } = await api.get<NewType[]>('/endpoint')
       return data
     },
   }
   ```

3. **Create custom hook in `src/hooks/`:**
   ```typescript
   export const useItems = () => {
     return useQuery({
       queryKey: ['items'],
       queryFn: newApi.getItems,
     })
   }
   ```

## Common Tasks

### Adding a New Page

1. Create page component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add navigation link in `src/components/layout/Header.tsx`
4. Write tests

### Adding a New Feature

1. Plan the feature (create issue if needed)
2. Create necessary components
3. Implement API integration
4. Add tests
5. Update documentation
6. Submit PR

### Fixing a Bug

1. Reproduce the bug
2. Write a failing test
3. Fix the bug
4. Verify test passes
5. Submit PR

## Documentation

- Update README.md for major changes
- Add JSDoc comments for complex functions
- Update DEPLOYMENT.md for deployment changes
- Keep CONTRIBUTING.md current

## Getting Help

- **Questions**: Open a discussion on GitHub
- **Bugs**: Create an issue with reproduction steps
- **Features**: Open an issue to discuss before implementing
- **Chat**: Join our Discord/Slack (if available)

## Release Process

1. Version bump in package.json
2. Update CHANGELOG.md
3. Create release tag
4. Deploy to production

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing! 🎉
