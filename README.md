# Relay Guide

A comprehensive tutorial series for learning Relay (GraphQL client) with Next.js App Router and MDX.

## About

This project provides an interactive learning experience for Relay, Facebook's GraphQL client framework. Each tutorial is written in MDX format, combining documentation with code examples to help you master Relay concepts.

## Features

- ✨ **Next.js 15+ with App Router**: Modern React with server components
- 🔄 **Relay Integration**: Full Relay setup with TypeScript support
- 📝 **MDX Tutorials**: Interactive documentation with code examples
- 🎨 **Tailwind CSS**: Beautiful, responsive styling
- 📚 **Progressive Learning**: Tutorials that build on each other
- 🔧 **TypeScript**: Full type safety throughout

## Tutorials

1. **Getting Started with Relay** - Learn the basics and set up your first project
2. **Understanding Fragments** - Master fragment composition and data masking
3. **Queries and Data Fetching** - Fetch data from your GraphQL server
4. **Mutations and Updates** - Handle data modifications with optimistic updates
5. **Pagination Patterns** - Efficiently handle large datasets

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Basic knowledge of React and TypeScript
- Understanding of GraphQL fundamentals

### Installation

1. Clone the repository:
```bash
git clone https://github.com/AndrewIngram/relay-guide.git
cd relay-guide
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Development

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run relay` - Compile Relay queries
- `npm run relay:watch` - Watch mode for Relay compiler

### Project Structure

```
relay-guide/
├── app/                    # Next.js app directory
│   ├── tutorials/         # Tutorial pages (MDX)
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── schema.graphql         # Example GraphQL schema
├── relay.config.json      # Relay compiler configuration
├── next.config.mjs        # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── mdx-components.tsx     # MDX component customization
```

## Relay Configuration

This project includes a sample GraphQL schema and Relay configuration. The Relay compiler is configured to:

- Generate TypeScript types from GraphQL operations
- Output artifacts to `__generated__` directory
- Work seamlessly with Next.js App Router

## MDX Components

Custom MDX components are configured in `mdx-components.tsx` to provide:

- Styled headings and paragraphs
- Syntax-highlighted code blocks
- Formatted lists and links
- Custom blockquotes

## Contributing

Contributions are welcome! Feel free to:

- Report bugs or issues
- Suggest new tutorials or topics
- Improve existing content
- Add code examples

## Resources

- [Relay Documentation](https://relay.dev)
- [Next.js Documentation](https://nextjs.org/docs)
- [GraphQL Specification](https://graphql.org)
- [MDX Documentation](https://mdxjs.com)

## License

MIT License - feel free to use this project for learning and teaching Relay!
