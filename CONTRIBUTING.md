# Contributing to KrishiRaksha Frontend

Thank you for your interest in contributing to KrishiRaksha! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/KrishiRaksha-Frontend.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Install dependencies: `npm install`
5. Make your changes
6. Run tests: `npm test`
7. Run linting: `npm run lint` (if available)
8. Commit your changes (see Commit Guidelines below)
9. Push to your fork: `git push origin feature/your-feature-name`
10. Open a Pull Request

## Development Setup

### Prerequisites

- Node.js 18+ and npm/yarn
- Git

### Setup Steps

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate test coverage
npm run test:coverage

# Run Storybook
npm run storybook

# Build for production
npm run build
```

## Branch Naming Conventions

- `feature/feature-name` - New features
- `bugfix/bug-description` - Bug fixes
- `hotfix/critical-issue` - Critical production fixes
- `refactor/refactor-description` - Code refactoring
- `docs/documentation-update` - Documentation changes
- `test/test-description` - Adding or updating tests

## Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```
feat(auth): add login with demo credentials

fix(navigation): correct active tab highlighting

docs(readme): update installation instructions

test(api): add tests for offline sync
```

## Code Style

### JavaScript/React

- Use functional components with hooks
- Use ES6+ features
- Follow existing code patterns
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### CSS/Styling

- Use Tailwind CSS utility classes
- Follow the cream-green color scheme
- Ensure mobile-first responsive design
- Maintain accessibility standards (WCAG 2.1 AA)

### File Naming

- Components: `PascalCase.jsx` (e.g., `BottomTabBar.jsx`)
- Utilities: `camelCase.js` (e.g., `validation.js`)
- Tests: `ComponentName.test.jsx`
- Stories: `ComponentName.stories.jsx`

## Pull Request Process

1. **Update Documentation**: Update README.md and any relevant docs if your PR changes functionality
2. **Add Tests**: Add tests for new features or bug fixes
3. **Update API Contract**: If you change API interactions, update `/docs/openapi.json`
4. **Run Tests**: Ensure all tests pass (`npm test`)
5. **Check Coverage**: Ensure test coverage doesn't decrease significantly
6. **Describe Changes**: Write a clear PR description explaining:
   - What changes you made
   - Why you made them
   - How to test the changes
   - Screenshots (for UI changes)

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How to test the changes

## Screenshots (if applicable)
Add screenshots here
```

## Testing Requirements

- Write unit tests for new components and utilities
- Write integration tests for complex flows
- Test offline scenarios when applicable
- Test role-based navigation and permissions
- Ensure test coverage stays above 70%

## API Contract Compliance

When making API-related changes:

1. Update `/docs/openapi.json` with any API contract changes
2. Update `/mocks/` JSON files with example responses
3. Update API service documentation in `/src/services/apiService.js`
4. Notify backend team if response shapes change
5. Never change entity key names without backend agreement

## Accessibility

- Add `aria-label` attributes to interactive elements
- Ensure keyboard navigation works
- Test with screen readers
- Maintain color contrast ratios (WCAG AA)
- Test with high contrast mode
- Ensure touch targets are at least 48x48px

## Internationalization

- All user-facing text must use `react-i18next`
- Add translations for all supported languages
- Test with different languages
- Ensure RTL support if needed

## Performance

- Lazy load routes when possible
- Optimize images
- Minimize bundle size
- Test on mobile devices
- Monitor Lighthouse scores

## Review Process

1. PRs require at least one approval before merging
2. All CI checks must pass
3. Maintainers may request changes
4. Address feedback promptly

## Questions?

If you have questions, please:
- Open an issue for bugs or feature requests
- Check existing issues and PRs first
- Ask in discussions or comments

Thank you for contributing to KrishiRaksha! 🌱

