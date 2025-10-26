# Upload Widget Server

A high-performance image upload server built with Fastify and TypeScript, featuring Cloudflare R2 storage integration, OpenTelemetry observability, and HashiCorp Vault for secret management.

## 🚀 Features

- **Fast Image Uploads**: Built on Fastify for optimal performance
- **Cloudflare R2 Storage**: Secure and scalable object storage integration
- **File Size Validation**: Maximum 4MB file size enforcement
- **CORS Support**: Cross-origin requests enabled
- **Health Check Endpoint**: Monitor service availability
- **OpenTelemetry Integration**: Full observability with traces, metrics, and logs
- **Secret Management**: HashiCorp Vault integration for secure credential handling
- **Docker Support**: Production-ready containerization with multi-stage builds
- **PostgreSQL Database**: Persistent data storage
- **Structured Logging**: Pino logger with pretty printing for development

## 📋 Prerequisites

- Node.js 20.18 or higher
- pnpm package manager
- Docker and Docker Compose (for containerized deployment)
- Cloudflare R2 account with bucket credentials
- HashiCorp Vault instance (for secret management)
- PostgreSQL database (managed via Docker Compose)

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ftr-upload-widget-server
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env` file in the root directory:
```env
# Cloudflare R2 Configuration
CLOUDFLARE_ACCESS_KEY_ID=your_access_key_id
CLOUDFLARE_SECRET_ACCESS_KEY=your_secret_access_key
CLOUDFLARE_BUCKET=your_bucket_name
CLOUDFLARE_ACCOUNT_ID=your_account_id
CLOUDFLARE_PUBLIC_URL=https://your-public-url.r2.dev

# Grafana Cloud (Optional)
GRAFANA_API_TOKEN=your_grafana_token

# OpenTelemetry Configuration (Optional)
OTEL_EXPORTER_OTLP_PROTOCOL=http/protobuf
OTEL_EXPORTER_OTLP_ENDPOINT=your_otel_endpoint
OTEL_EXPORTER_OTLP_HEADERS=Authorization=Bearer your_token
OTEL_TRACES_EXPORTER=otlp
OTEL_METRICS_EXPORTER=otlp
OTEL_LOGS_EXPORTER=otlp
OTEL_NODE_RESOURCE_DETECTORS=env,host,os
OTEL_RESOURCE_ATTRIBUTES=service.name=upload-widget-server
NODE_OPTIONS=--require @opentelemetry/auto-instrumentations-node/register
```

## 🚀 Usage

### Development Mode

Run the server with hot reload:
```bash
pnpm dev
```

The server will start on `http://localhost:3333`

### Production Build

Build the application:
```bash
pnpm build
```

Start the production server:
```bash
pnpm start
```

### Docker Deployment

Build and start all services:
```bash
docker-compose up --build
```

Stop services:
```bash
docker-compose down
```

## 📡 API Endpoints

### Upload Image

**Endpoint**: `POST /uploads`

**Description**: Upload an image file to Cloudflare R2 storage.

**Request**:
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: File field with image data
- Max file size: 4MB

**Response**:
```json
{
  "url": "https://your-public-url.r2.dev/filename.jpg"
}
```

**Error Responses**:
- `400 Bad Request`: Invalid file or file size exceeds 4MB
- `500 Internal Server Error`: Upload failed

**Example using cURL**:
```bash
curl -X POST http://localhost:3333/uploads \
  -F "file=@/path/to/your/image.jpg"
```

**Example using JavaScript**:
```javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);

const response = await fetch('http://localhost:3333/uploads', {
  method: 'POST',
  body: formData
});

const { url } = await response.json();
console.log('Uploaded file URL:', url);
```

### Health Check

**Endpoint**: `GET /health`

**Description**: Check if the service is running.

**Response**:
```json
{
  "status": "ok"
}
```

## 🏗️ Project Structure

```
.
├── src/
│   ├── server.ts                    # Main server entry point
│   ├── env.ts                       # Environment variable validation
│   ├── functions/
│   │   └── upload-image-to-storage.ts  # Upload business logic
│   ├── infra/
│   │   ├── logger.ts                # Pino logger configuration
│   │   └── secret.ts                # Vault integration
│   ├── routes/
│   │   ├── health-check.ts          # Health check route
│   │   └── upload-image.ts          # Upload route
│   └── storage/
│       ├── storage.ts               # Storage interface
│       └── providers/
│           └── r2-storage.ts        # Cloudflare R2 implementation
├── docker-compose.yaml              # Docker services configuration
├── Dockerfile                       # Multi-stage production build
├── package.json                     # Project dependencies
├── tsconfig.json                    # TypeScript configuration
└── README.md                        # This file
```

## 🔧 Technologies

- **[Fastify](https://fastify.dev/)**: Fast and low overhead web framework
- **[TypeScript](https://www.typescriptlang.org/)**: Type-safe JavaScript
- **[AWS SDK](https://aws.amazon.com/sdk-for-javascript/)**: S3-compatible storage client
- **[@fastify/multipart](https://github.com/fastify/fastify-multipart)**: Multipart form data handling
- **[@fastify/cors](https://github.com/fastify/fastify-cors)**: CORS support
- **[Zod](https://zod.dev/)**: Schema validation
- **[Pino](https://getpino.io/)**: High-performance logging
- **[OpenTelemetry](https://opentelemetry.io/)**: Observability and monitoring
- **[HashiCorp Vault](https://www.vaultproject.io/)**: Secret management
- **[PostgreSQL](https://www.postgresql.org/)**: Relational database
- **[Docker](https://www.docker.com/)**: Containerization
- **[pnpm](https://pnpm.io/)**: Fast, disk space efficient package manager

## 🔒 Security

- File size limits enforced (4MB maximum)
- Environment variables validated with Zod schemas
- Secrets managed through HashiCorp Vault
- Multi-stage Docker builds with minimal attack surface
- Non-root user execution in production containers
- Chainguard base image for enhanced security

## 📊 Observability

The server includes OpenTelemetry auto-instrumentation for:
- **Traces**: Request/response tracking
- **Metrics**: Performance and resource usage
- **Logs**: Structured application logs

Integration with Grafana Cloud is supported out of the box.

## 🐳 Docker Configuration

The project uses a multi-stage Dockerfile for optimal image size and security:

1. **Base**: Node.js 20.18 with pnpm
2. **Dependencies**: Install all dependencies
3. **Build**: Compile TypeScript and prune dev dependencies
4. **Production**: Minimal Chainguard Node.js image

Services include:
- **app**: Main application server
- **db**: PostgreSQL database

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

ISC

## 👤 Author

TechDev360

## 🐛 Known Issues

- None currently

## 📚 Additional Resources

- [Cloudflare R2 Documentation](https://developers.cloudflare.com/r2/)
- [Fastify Documentation](https://fastify.dev/docs/latest/)
- [OpenTelemetry JavaScript](https://opentelemetry.io/docs/languages/js/)
- [HashiCorp Vault](https://developer.hashicorp.com/vault/docs)
