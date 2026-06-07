const environments = {
  development: {
    baseUrl: 'https://ejemplo.com:8080/api',
    username: 'dev_user',
    password: 'dev_password',
  },
  staging: {
    baseUrl: 'https://staging.ejemplo.com:8080/api',
    username: 'staging_user',
    password: 'staging_password', 
  }
};

const getConfig = () => {
  const env = __ENV.ENVIRONMENT || 'development';
  return environments[env];
};

module.exports = {
  getConfig
}