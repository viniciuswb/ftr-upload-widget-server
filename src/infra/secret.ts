import Vault from 'node-vault'

const options: Vault.VaultOptions = {
  apiVersion: process.env.VAULT_API_VERSION || 'v1',
  endpoint: process.env.VAULT_ENDPOINT || 'http://localhost:8200',
  token: process.env.VAULT_TOKEN
}

export default Vault(options)