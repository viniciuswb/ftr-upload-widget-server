import { fastify } from 'fastify'
import { fastifyCors } from '@fastify/cors'
import { uploadImageRoute } from './routes/upload-image'
import { fastifyMultipart } from '@fastify/multipart'
import { healthCheckRoute } from './routes/health-check'
import vault from './infra/secret'
import { log } from './infra/logger'

const server = fastify()

server.register(fastifyCors, {
  origin: '*',
})

server.register(fastifyMultipart)
server.register(uploadImageRoute)
server.register(healthCheckRoute)

server.listen({ port: 3333, host: '0.0.0.0' }).then(async () => {
  const values = await vault.read('/secret/data/widget-server')
  console.log(values.data.data)

  log.info('HTTP server running!')
})