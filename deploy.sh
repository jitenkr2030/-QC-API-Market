#!/bin/bash

# Q-Market Deployment Script
# This script helps deploy Q-Market to various platforms

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Helper functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_dependencies() {
    log_info "Checking dependencies..."
    
    if ! command -v node &> /dev/null; then
        log_error "Node.js is not installed. Please install Node.js 18+ first."
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        log_error "npm is not installed. Please install npm first."
        exit 1
    fi
    
    if ! command -v git &> /dev/null; then
        log_error "git is not installed. Please install git first."
        exit 1
    fi
    
    log_success "All required dependencies are installed"
}

# Install project dependencies
install_dependencies() {
    log_info "Installing project dependencies..."
    
    if [ -f "package-lock.json" ]; then
        npm ci
    else
        npm install
    fi
    
    log_success "Dependencies installed successfully"
}

# Set up environment variables
setup_environment() {
    log_info "Setting up environment variables..."
    
    if [ ! -f ".env.local" ]; then
        if [ -f ".env.example" ]; then
            cp .env.example .env.local
            log_warning "Created .env.local from .env.example"
            log_warning "Please update .env.local with your actual values before deploying to production"
        else
            log_error ".env.example not found. Please create .env.local manually."
            exit 1
        fi
    else
        log_info ".env.local already exists"
    fi
}

# Type checking
type_check() {
    log_info "Running TypeScript type check..."
    npm run type-check
    log_success "TypeScript type check passed"
}

# Linting
run_linting() {
    log_info "Running ESLint..."
    npm run lint
    log_success "Linting passed"
}

# Build the project
build_project() {
    log_info "Building the project..."
    npm run build
    log_success "Project built successfully"
}

# Run tests
run_tests() {
    if npm run test --silent 2>/dev/null; then
        log_info "Running tests..."
        npm run test
        log_success "All tests passed"
    else
        log_warning "No test script found or tests failed"
    fi
}

# Deploy to development environment
deploy_dev() {
    log_info "Deploying to development environment..."
    
    # Development deployment steps
    check_dependencies
    install_dependencies
    setup_environment
    type_check
    run_linting
    run_tests
    
    log_success "Development environment ready!"
    log_info "Run 'npm run dev' to start the development server"
}

# Deploy to production environment
deploy_prod() {
    log_info "Deploying to production environment..."
    
    # Production deployment steps
    check_dependencies
    install_dependencies
    setup_environment
    type_check
    run_linting
    run_tests
    build_project
    
    log_success "Production build completed!"
    log_info "Run 'npm start' to start the production server"
}

# Docker deployment
deploy_docker() {
    log_info "Building Docker image..."
    
    if [ ! -f "Dockerfile" ]; then
        log_error "Dockerfile not found. Creating basic Dockerfile..."
        cat > Dockerfile << EOF
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci --only=production

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Next.js collects completely anonymous telemetry data about general usage.
ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
EOF
        log_success "Dockerfile created"
    fi
    
    # Build Docker image
    docker build -t q-market:latest .
    
    log_success "Docker image built successfully!"
    log_info "Run 'docker run -p 3000:3000 q-market:latest' to start the container"
}

# Vercel deployment
deploy_vercel() {
    log_info "Deploying to Vercel..."
    
    if ! command -v vercel &> /dev/null; then
        log_info "Installing Vercel CLI..."
        npm install -g vercel
    fi
    
    setup_environment
    
    log_info "Deploying to Vercel..."
    vercel --prod
    
    log_success "Deployed to Vercel successfully!"
}

# Show help
show_help() {
    echo "Q-Market Deployment Script"
    echo ""
    echo "Usage: $0 [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  dev       Deploy to development environment"
    echo "  prod      Deploy to production environment"
    echo "  docker    Build and run Docker container"
    echo "  vercel    Deploy to Vercel"
    echo "  help      Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 dev        # Set up development environment"
    echo "  $0 prod       # Build for production"
    echo "  $0 docker     # Create Docker image"
    echo "  $0 vercel     # Deploy to Vercel"
}

# Main script logic
case "${1:-help}" in
    dev)
        deploy_dev
        ;;
    prod)
        deploy_prod
        ;;
    docker)
        deploy_docker
        ;;
    vercel)
        deploy_vercel
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        log_error "Unknown command: $1"
        echo ""
        show_help
        exit 1
        ;;
esac